import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response, type NextFunction } from 'express';
import helmet from 'helmet';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import {
  authenticateAdmin,
  claimInitialAdmin,
  createSession,
  getSessionFromRequest,
  isEnvManaged,
  isSetupRequired,
  requireAdmin,
  revokeSessionFromRequest,
  type AuthenticatedRequest,
} from './server/auth.ts';
import { createSlug, getStore, logActivity, persistStore, UPLOADS_DIR } from './server/store.ts';
import {
  adminLoginSchema,
  adminSetupSchema,
  applicationStatusSchema,
  blogPostSchema,
  communityApplicationSchema,
  contactSchema,
  messageStatusSchema,
  projectSchema,
  serviceSchema,
  settingsSchema,
  teamMemberSchema,
} from './server/validation.ts';
import type { DashboardStats } from './src/types/index.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProd = process.env.NODE_ENV === 'production';

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = ALLOWED_IMAGE_TYPES[file.mimetype] || '.bin';
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_TYPES[file.mimetype]) {
      cb(new Error('Only JPEG, PNG, WebP, and GIF images are allowed.'));
      return;
    }
    cb(null, true);
  },
});

function formatZodError(err: { flatten: () => { fieldErrors: Record<string, string[] | undefined> } }) {
  const fields = err.flatten().fieldErrors;
  const firstMessage = Object.values(fields).flat().find(Boolean) || 'Invalid input.';
  return { error: firstMessage, fields };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer(): Promise<void> {
  // Ensure initial store file exists
  getStore();

  const app = express();
  app.set('trust proxy', 1);
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  // Serve uploaded images safely with path confinement
  app.get('/api/uploads/:filename', (req: Request, res: Response) => {
    const rawName = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9-]+\.(jpg|png|webp|gif)$/.test(rawName)) {
      res.status(400).json({ error: 'Invalid filename.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, rawName);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    if (!fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    res.sendFile(resolved);
  });

  // Dynamic SEO endpoints
  app.get('/robots.txt', (req: Request, res: Response) => {
    const host = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${host}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const host = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const staticRoutes = ['', '/about', '/services', '/projects', '/community', '/contact'];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${staticRoutes
      .map((route) => `  <url><loc>${escapeXml(host + route)}</loc></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Public site data endpoint
  app.get('/api/public/site', (_req: Request, res: Response) => {
    const store = getStore();
    res.json({
      settings: store.settings,
      services: [...store.services].sort((a, b) => a.order - b.order),
      projects: store.projects,
      team: [...store.team].sort((a, b) => a.order - b.order),
      posts: store.posts.filter((p) => p.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
      events: store.events,
    });
  });

  app.get('/api/public/posts/:slug', (req: Request, res: Response) => {
    const store = getStore();
    const post = store.posts.find((p) => p.published && p.slug === req.params.slug);
    if (!post) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    res.json(post);
  });

  // Public Contact Form
  app.post('/api/contact', (req: Request, res: Response) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const entry = {
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      ...parsed.data,
      status: 'New' as const,
      createdAt: new Date().toISOString(),
    };
    store.messages.unshift(entry);
    logActivity(
      store,
      'Received',
      'Contact Message',
      `${entry.fullName} — ${entry.subject}`,
      'Contact Form'
    );
    persistStore(store);
    res.status(201).json({ id: entry.id, message: 'Thank you. Your message has been received.' });
  });

  // Public Community Application Form
  app.post('/api/community/apply', (req: Request, res: Response) => {
    const parsed = communityApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const entry = {
      id: `app-${crypto.randomUUID().slice(0, 8)}`,
      ...parsed.data,
      portfolioUrl: parsed.data.portfolioUrl || '',
      status: 'Pending' as const,
      createdAt: new Date().toISOString(),
    };
    store.applications.unshift(entry);
    logActivity(
      store,
      'Received',
      'Community Application',
      `${entry.fullName} — ${entry.roleInterest}`,
      'Community Form'
    );
    persistStore(store);
    res.status(201).json({
      id: entry.id,
      message: 'Your community application has been submitted for review.',
    });
  });

  // Admin Authentication
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const user = getSessionFromRequest(req);
    res.json({
      setupRequired: isSetupRequired(),
      envManaged: isEnvManaged(),
      authenticated: Boolean(user),
      user,
    });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const parsed = adminSetupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    try {
      const user = claimInitialAdmin(parsed.data.email, parsed.data.password);
      const token = createSession(user);
      const store = getStore();
      logActivity(store, 'Configured', 'Admin Account', user.email, user.email);
      persistStore(store);
      res.status(201).json({ token, user });
    } catch (err) {
      res.status(409).json({
        error: err instanceof Error ? err.message : 'Admin setup unavailable.',
      });
    }
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    if (isSetupRequired()) {
      res.status(409).json({ error: 'Complete first-run admin setup before signing in.' });
      return;
    }
    const user = authenticateAdmin(parsed.data.email, parsed.data.password);
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    const token = createSession(user);
    res.json({ token, user });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    revokeSessionFromRequest(req);
    res.json({ ok: true });
  });

  // Protected Admin Overview & Stats
  app.get('/api/admin/dashboard', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const projectCatCounts: Record<string, number> = {};
    for (const p of store.projects) {
      projectCatCounts[p.category] = (projectCatCounts[p.category] || 0) + 1;
    }
    const postCatCounts: Record<string, number> = {};
    for (const p of store.posts) {
      postCatCounts[p.category] = (postCatCounts[p.category] || 0) + 1;
    }

    const stats: DashboardStats = {
      totalProjects: store.projects.length,
      completedProjects: store.projects.filter((p) => p.status === 'Completed').length,
      ongoingProjects: store.projects.filter((p) => p.status === 'Ongoing').length,
      totalServices: store.services.length,
      totalTeamMembers: store.team.length,
      publishedPosts: store.posts.filter((p) => p.published).length,
      unreadMessages: store.messages.filter((m) => m.status === 'New').length,
      totalMessages: store.messages.length,
      pendingApplications: store.applications.filter((a) => a.status === 'Pending').length,
      totalApplications: store.applications.length,
      projectsByCategory: Object.entries(projectCatCounts).map(([category, count]) => ({
        category,
        count,
      })),
      postsByCategory: Object.entries(postCatCounts).map(([category, count]) => ({
        category,
        count,
      })),
      recentActivities: store.activities.slice(0, 12),
    };

    res.json({
      stats,
      settings: store.settings,
      services: [...store.services].sort((a, b) => a.order - b.order),
      projects: store.projects,
      team: [...store.team].sort((a, b) => a.order - b.order),
      posts: [...store.posts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
      messages: store.messages,
      applications: store.applications,
      events: store.events,
    });
  });

  // Protected Image Upload
  app.post(
    '/api/admin/upload',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      upload.single('image')(req, res, (err: unknown) => {
        if (err) {
          res.status(400).json({
            error: err instanceof Error ? err.message : 'Image upload failed.',
          });
          return;
        }
        next();
      });
    },
    (req: AuthenticatedRequest, res: Response) => {
      if (!req.file) {
        res.status(400).json({ error: 'Please select an image file to upload.' });
        return;
      }
      const store = getStore();
      logActivity(
        store,
        'Uploaded',
        'Media Image',
        req.file.originalname,
        req.adminUser?.email || 'Admin'
      );
      persistStore(store);
      res.status(201).json({
        url: `/api/uploads/${req.file.filename}`,
        filename: req.file.filename,
      });
    }
  );

  // Admin Projects CRUD
  app.post('/api/admin/projects', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = projectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const now = new Date().toISOString();
    const project = {
      id: `prj-${crypto.randomUUID().slice(0, 8)}`,
      slug: createSlug(parsed.data.name),
      ...parsed.data,
      imageUrl: parsed.data.imageUrl || '/images/project-ai-analytics.jpg',
      createdAt: now,
      updatedAt: now,
    };
    store.projects.unshift(project);
    logActivity(store, 'Created', 'Project', project.name, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.status(201).json(project);
  });

  app.put('/api/admin/projects/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = projectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const idx = store.projects.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    const updated = {
      ...store.projects[idx],
      ...parsed.data,
      slug: createSlug(parsed.data.name),
      updatedAt: new Date().toISOString(),
    };
    store.projects[idx] = updated;
    logActivity(store, 'Updated', 'Project', updated.name, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json(updated);
  });

  app.delete('/api/admin/projects/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const idx = store.projects.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    const [removed] = store.projects.splice(idx, 1);
    logActivity(store, 'Deleted', 'Project', removed.name, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json({ ok: true });
  });

  // Admin Services CRUD
  app.post('/api/admin/services', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = serviceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const service = {
      id: `srv-${crypto.randomUUID().slice(0, 8)}`,
      ...parsed.data,
    };
    store.services.push(service);
    logActivity(store, 'Created', 'Service', service.title, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.status(201).json(service);
  });

  app.put('/api/admin/services/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = serviceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const idx = store.services.findIndex((s) => s.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    const updated = { ...store.services[idx], ...parsed.data };
    store.services[idx] = updated;
    logActivity(store, 'Updated', 'Service', updated.title, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json(updated);
  });

  app.delete('/api/admin/services/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const idx = store.services.findIndex((s) => s.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    const [removed] = store.services.splice(idx, 1);
    logActivity(store, 'Deleted', 'Service', removed.title, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json({ ok: true });
  });

  // Admin Team CRUD
  app.post('/api/admin/team', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = teamMemberSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const member = {
      id: `tm-${crypto.randomUUID().slice(0, 8)}`,
      ...parsed.data,
    };
    store.team.push(member);
    logActivity(store, 'Added', 'Team Member', member.fullName, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.status(201).json(member);
  });

  app.put('/api/admin/team/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = teamMemberSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const idx = store.team.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }
    const updated = { ...store.team[idx], ...parsed.data };
    store.team[idx] = updated;
    logActivity(store, 'Updated', 'Team Member', updated.fullName, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json(updated);
  });

  app.delete('/api/admin/team/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const idx = store.team.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }
    const [removed] = store.team.splice(idx, 1);
    logActivity(store, 'Removed', 'Team Member', removed.fullName, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json({ ok: true });
  });

  // Admin Blog CRUD
  app.post('/api/admin/posts', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const now = new Date().toISOString();
    const baseSlug = createSlug(parsed.data.title);
    const slugExists = store.posts.some((p) => p.slug === baseSlug);
    const post = {
      id: `post-${crypto.randomUUID().slice(0, 8)}`,
      slug: slugExists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug,
      ...parsed.data,
      imageUrl: parsed.data.imageUrl || '/images/hero-ai-workspace.jpg',
      publishedAt: now,
      updatedAt: now,
    };
    store.posts.unshift(post);
    logActivity(
      store,
      post.published ? 'Published' : 'Saved Draft',
      'Blog Post',
      post.title,
      req.adminUser?.email || 'Admin'
    );
    persistStore(store);
    res.status(201).json(post);
  });

  app.put('/api/admin/posts/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const idx = store.posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    const updated = {
      ...store.posts[idx],
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };
    store.posts[idx] = updated;
    logActivity(store, 'Updated', 'Blog Post', updated.title, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json(updated);
  });

  app.delete('/api/admin/posts/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const idx = store.posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    const [removed] = store.posts.splice(idx, 1);
    logActivity(store, 'Deleted', 'Blog Post', removed.title, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json({ ok: true });
  });

  // Admin Messages management
  app.patch('/api/admin/messages/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = messageStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    const msg = store.messages.find((m) => m.id === req.params.id);
    if (!msg) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    msg.status = parsed.data.status;
    logActivity(
      store,
      `Marked ${msg.status}`,
      'Contact Message',
      msg.fullName,
      req.adminUser?.email || 'Admin'
    );
    persistStore(store);
    res.json(msg);
  });

  app.delete('/api/admin/messages/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const store = getStore();
    const idx = store.messages.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    const [removed] = store.messages.splice(idx, 1);
    logActivity(store, 'Deleted', 'Contact Message', removed.fullName, req.adminUser?.email || 'Admin');
    persistStore(store);
    res.json({ ok: true });
  });

  // Admin Community Applications management
  app.patch(
    '/api/admin/applications/:id',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const parsed = applicationStatusSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json(formatZodError(parsed.error));
        return;
      }
      const store = getStore();
      const entry = store.applications.find((a) => a.id === req.params.id);
      if (!entry) {
        res.status(404).json({ error: 'Application not found.' });
        return;
      }
      entry.status = parsed.data.status;
      logActivity(
        store,
        `Marked ${entry.status}`,
        'Community Application',
        entry.fullName,
        req.adminUser?.email || 'Admin'
      );
      persistStore(store);
      res.json(entry);
    }
  );

  app.delete(
    '/api/admin/applications/:id',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const store = getStore();
      const idx = store.applications.findIndex((a) => a.id === req.params.id);
      if (idx === -1) {
        res.status(404).json({ error: 'Application not found.' });
        return;
      }
      const [removed] = store.applications.splice(idx, 1);
      logActivity(
        store,
        'Deleted',
        'Community Application',
        removed.fullName,
        req.adminUser?.email || 'Admin'
      );
      persistStore(store);
      res.json({ ok: true });
    }
  );

  // Admin Organization Settings
  app.put('/api/admin/settings', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const parsed = settingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(formatZodError(parsed.error));
      return;
    }
    const store = getStore();
    store.settings = parsed.data;
    logActivity(
      store,
      'Updated',
      'Organization Settings',
      parsed.data.name,
      req.adminUser?.email || 'Admin'
    );
    persistStore(store);
    res.json(store.settings);
  });

  // Frontend middleware (Vite in dev, static dist/client in prod)
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const clientDist = path.resolve(process.cwd(), 'dist', 'client');
    app.use(express.static(clientDist));
    app.get(/.*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  // Safe error handler
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  });

  app.listen(PORT, HOST, () => {
    console.log(`HALKAR AI DEVELOPERS server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
