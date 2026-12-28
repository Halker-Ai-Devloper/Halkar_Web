import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Pencil,
  Plus,
  Settings,
  Sun,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext.tsx';
import { useSite } from '../../contexts/SiteContext.tsx';
import { useTheme } from '../../contexts/ThemeContext.tsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.ts';
import { apiRequest, ApiError } from '../../lib/api.ts';
import { cn, formatDate } from '../../lib/utils.ts';
import { BrandLogo } from '../../components/BrandLogo.tsx';
import { ImageUploadField } from '../../components/ImageUploadField.tsx';
import { AdminAuthScreen } from './AdminAuthScreen.tsx';
import { AdminOverview } from './AdminOverview.tsx';
import { AdminCrudModal } from './AdminCrudModal.tsx';
import type {
  BlogCategory,
  BlogPost,
  CommunityApplication,
  ContactMessage,
  DashboardStats,
  OrganizationSettings,
  Project,
  ProjectCategory,
  ServiceItem,
  TeamDepartment,
  TeamMember,
} from '../../types/index.ts';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'services'
  | 'team'
  | 'blog'
  | 'messages'
  | 'applications'
  | 'settings';

interface DashboardPayload {
  stats: DashboardStats;
  settings: OrganizationSettings;
  services: ServiceItem[];
  projects: Project[];
  team: TeamMember[];
  posts: BlogPost[];
  messages: ContactMessage[];
  applications: CommunityApplication[];
}

const NAV_ITEMS: { id: AdminTab; label: string; Icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'services', label: 'Services', Icon: Briefcase },
  { id: 'messages', label: 'Messages', Icon: Mail },
  { id: 'applications', label: 'Applications', Icon: UserPlus },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

const ICON_CHOICES = [
  'BrainCircuit',
  'Globe',
  'Smartphone',
  'PenTool',
  'Code2',
  'ShieldCheck',
  'Layers',
  'FlaskConical',
  'Workflow',
  'GraduationCap',
];

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25';

const LABEL_CLASS = 'block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1';

export function AdminDashboardPage() {
  const { token, user, loading: authLoading, logout } = useAuth();
  const { refreshSiteData } = useSite();
  const { theme, toggleTheme } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = (searchParams.get('tab') as AdminTab) || 'overview';
  const [activeTab, setActiveTab] = useState<AdminTab>(
    NAV_ITEMS.some((n) => n.id === initialTab) ? initialTab : 'overview'
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [payload, setPayload] = useState<DashboardPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Modal states
  const [projectModal, setProjectModal] = useState<{ editing?: Project } | null>(null);
  const [serviceModal, setServiceModal] = useState<{ editing?: ServiceItem } | null>(null);
  const [teamModal, setTeamModal] = useState<{ editing?: TeamMember } | null>(null);
  const [postModal, setPostModal] = useState<{ editing?: BlogPost } | null>(null);

  // Form states
  const [projectForm, setProjectForm] = useState({
    name: '',
    category: 'AI & Machine Learning' as ProjectCategory,
    status: 'Completed' as 'Completed' | 'Ongoing',
    summary: '',
    description: '',
    impactMetric: '',
    technologies: '',
    imageUrl: '',
    liveDemoUrl: '',
    githubUrl: '',
    featured: false,
  });

  const [serviceForm, setServiceForm] = useState({
    number: '11',
    title: '',
    shortDescription: '',
    fullDescription: '',
    icon: 'Code2',
    deliverables: '',
    featured: false,
    order: 11,
  });

  const [teamForm, setTeamForm] = useState({
    fullName: '',
    role: '',
    department: 'Software Developers' as TeamDepartment,
    bio: '',
    skills: '',
    imageUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    featured: false,
    order: 1,
  });

  const [postForm, setPostForm] = useState({
    title: '',
    category: 'Artificial Intelligence' as BlogCategory,
    excerpt: '',
    content: '',
    authorName: '',
    authorRole: '',
    readTimeMinutes: 5,
    imageUrl: '',
    published: true,
  });

  const [settingsForm, setSettingsForm] = useState<OrganizationSettings | null>(null);

  useDocumentMeta('Admin Dashboard', 'Manage HALKAR AI DEVELOPERS projects, team, services, blog, messages, and settings.');

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoadingData(true);
    try {
      const data = await apiRequest<DashboardPayload>('/api/admin/dashboard', { token });
      setPayload(data);
      setSettingsForm(data.settings);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Unable to load dashboard data.',
      });
    } finally {
      setLoadingData(false);
    }
  }, [token]);

  useEffect(() => {
    if (token && user) {
      void loadDashboard();
    }
  }, [token, user, loadDashboard]);

  const showSuccess = (text: string) => {
    setFeedback({ type: 'success', text });
    window.setTimeout(() => setFeedback((cur) => (cur?.text === text ? null : cur)), 4000);
  };

  const showError = (err: unknown) => {
    setFeedback({
      type: 'error',
      text: err instanceof ApiError ? err.message : 'Action failed. Please try again.',
    });
  };

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    setSearchParams({ tab });
  };

  const syncAll = async (msg: string) => {
    await Promise.all([loadDashboard(), refreshSiteData()]);
    showSuccess(msg);
  };

  // --- Project handlers ---
  const openProjectModal = (editing?: Project) => {
    if (editing) {
      setProjectForm({
        name: editing.name,
        category: editing.category,
        status: editing.status,
        summary: editing.summary,
        description: editing.description,
        impactMetric: editing.impactMetric,
        technologies: editing.technologies.join(', '),
        imageUrl: editing.imageUrl,
        liveDemoUrl: editing.liveDemoUrl,
        githubUrl: editing.githubUrl,
        featured: editing.featured,
      });
    } else {
      setProjectForm({
        name: '',
        category: 'AI & Machine Learning',
        status: 'Ongoing',
        summary: '',
        description: '',
        impactMetric: '',
        technologies: '',
        imageUrl: '/images/project-ai-analytics.jpg',
        liveDemoUrl: '',
        githubUrl: '',
        featured: false,
      });
    }
    setProjectModal({ editing });
  };

  const saveProject = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        ...projectForm,
        technologies: projectForm.technologies
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (projectModal?.editing) {
        await apiRequest(`/api/admin/projects/${projectModal.editing.id}`, {
          method: 'PUT',
          token,
          body,
        });
      } else {
        await apiRequest('/api/admin/projects', { method: 'POST', token, body });
      }
      setProjectModal(null);
      await syncAll(projectModal?.editing ? 'Project updated.' : 'Project created.');
    } catch (err) {
      showError(err);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      await apiRequest(`/api/admin/projects/${id}`, { method: 'DELETE', token });
      await syncAll('Project deleted.');
    } catch (err) {
      showError(err);
    }
  };

  // --- Service handlers ---
  const openServiceModal = (editing?: ServiceItem) => {
    if (editing) {
      setServiceForm({
        number: editing.number,
        title: editing.title,
        shortDescription: editing.shortDescription,
        fullDescription: editing.fullDescription,
        icon: editing.icon,
        deliverables: editing.deliverables.join(', '),
        featured: editing.featured,
        order: editing.order,
      });
    } else {
      const nextNum = (payload?.services.length || 0) + 1;
      setServiceForm({
        number: String(nextNum).padStart(2, '0'),
        title: '',
        shortDescription: '',
        fullDescription: '',
        icon: 'Code2',
        deliverables: '',
        featured: false,
        order: nextNum,
      });
    }
    setServiceModal({ editing });
  };

  const saveService = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        ...serviceForm,
        order: Number(serviceForm.order) || 1,
        deliverables: serviceForm.deliverables
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (serviceModal?.editing) {
        await apiRequest(`/api/admin/services/${serviceModal.editing.id}`, {
          method: 'PUT',
          token,
          body,
        });
      } else {
        await apiRequest('/api/admin/services', { method: 'POST', token, body });
      }
      setServiceModal(null);
      await syncAll(serviceModal?.editing ? 'Service updated.' : 'Service added.');
    } catch (err) {
      showError(err);
    }
  };

  const deleteService = async (id: string) => {
    try {
      await apiRequest(`/api/admin/services/${id}`, { method: 'DELETE', token });
      await syncAll('Service deleted.');
    } catch (err) {
      showError(err);
    }
  };

  // --- Team handlers ---
  const openTeamModal = (editing?: TeamMember) => {
    if (editing) {
      setTeamForm({
        fullName: editing.fullName,
        role: editing.role,
        department: editing.department,
        bio: editing.bio,
        skills: editing.skills.join(', '),
        imageUrl: editing.imageUrl,
        linkedinUrl: editing.linkedinUrl,
        githubUrl: editing.githubUrl,
        featured: editing.featured,
        order: editing.order,
      });
    } else {
      setTeamForm({
        fullName: '',
        role: '',
        department: 'Software Developers',
        bio: '',
        skills: '',
        imageUrl: '',
        linkedinUrl: '',
        githubUrl: '',
        featured: false,
        order: (payload?.team.length || 0) + 1,
      });
    }
    setTeamModal({ editing });
  };

  const saveTeamMember = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        ...teamForm,
        order: Number(teamForm.order) || 1,
        skills: teamForm.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (teamModal?.editing) {
        await apiRequest(`/api/admin/team/${teamModal.editing.id}`, {
          method: 'PUT',
          token,
          body,
        });
      } else {
        await apiRequest('/api/admin/team', { method: 'POST', token, body });
      }
      setTeamModal(null);
      await syncAll(teamModal?.editing ? 'Team member updated.' : 'Team member added.');
    } catch (err) {
      showError(err);
    }
  };

  const deleteTeamMember = async (id: string) => {
    try {
      await apiRequest(`/api/admin/team/${id}`, { method: 'DELETE', token });
      await syncAll('Team member removed.');
    } catch (err) {
      showError(err);
    }
  };

  // --- Blog handlers ---
  const openPostModal = (editing?: BlogPost) => {
    if (editing) {
      setPostForm({
        title: editing.title,
        category: editing.category,
        excerpt: editing.excerpt,
        content: editing.content,
        authorName: editing.authorName,
        authorRole: editing.authorRole,
        readTimeMinutes: editing.readTimeMinutes,
        imageUrl: editing.imageUrl,
        published: editing.published,
      });
    } else {
      setPostForm({
        title: '',
        category: 'Artificial Intelligence',
        excerpt: '',
        content: '',
        authorName: user?.email || 'Halkar Editorial Team',
        authorRole: 'Administrator',
        readTimeMinutes: 5,
        imageUrl: '/images/hero-ai-workspace.jpg',
        published: true,
      });
    }
    setPostModal({ editing });
  };

  const savePost = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const body = {
        ...postForm,
        readTimeMinutes: Number(postForm.readTimeMinutes) || 5,
      };
      if (postModal?.editing) {
        await apiRequest(`/api/admin/posts/${postModal.editing.id}`, {
          method: 'PUT',
          token,
          body,
        });
      } else {
        await apiRequest('/api/admin/posts', { method: 'POST', token, body });
      }
      setPostModal(null);
      await syncAll(postModal?.editing ? 'Article updated.' : 'Article published.');
    } catch (err) {
      showError(err);
    }
  };

  const deletePost = async (id: string) => {
    try {
      await apiRequest(`/api/admin/posts/${id}`, { method: 'DELETE', token });
      await syncAll('Article deleted.');
    } catch (err) {
      showError(err);
    }
  };

  // --- Messages & Applications ---
  const updateMessageStatus = async (id: string, status: ContactMessage['status']) => {
    try {
      await apiRequest(`/api/admin/messages/${id}`, { method: 'PATCH', token, body: { status } });
      await syncAll('Message status updated.');
    } catch (err) {
      showError(err);
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      await apiRequest(`/api/admin/messages/${id}`, { method: 'DELETE', token });
      await syncAll('Message deleted.');
    } catch (err) {
      showError(err);
    }
  };

  const updateApplicationStatus = async (id: string, status: CommunityApplication['status']) => {
    try {
      await apiRequest(`/api/admin/applications/${id}`, { method: 'PATCH', token, body: { status } });
      await syncAll('Application status updated.');
    } catch (err) {
      showError(err);
    }
  };

  const deleteApplication = async (id: string) => {
    try {
      await apiRequest(`/api/admin/applications/${id}`, { method: 'DELETE', token });
      await syncAll('Application deleted.');
    } catch (err) {
      showError(err);
    }
  };

  // --- Settings ---
  const saveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    try {
      await apiRequest('/api/admin/settings', {
        method: 'PUT',
        token,
        body: settingsForm,
      });
      await syncAll('Organization settings saved.');
    } catch (err) {
      showError(err);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#0A0C0A]">
        <p className="text-sm text-slate-500 dark:text-slate-400">Checking session…</p>
      </div>
    );
  }

  if (!user || !token) {
    return <AdminAuthScreen />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0A0C0A] text-slate-900 dark:text-slate-100">
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] transition-transform duration-200 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200 dark:border-white/10">
          <Link to="/" className="whitespace-nowrap">
            <BrandLogo compact size="md" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-slate-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3 overflow-y-auto" aria-label="Admin sections">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => selectTab(id)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                activeTab === id
                  ? 'bg-[#4DFF14] text-[#070C05] font-semibold shadow-[0_0_20px_-6px_rgba(77,255,20,0.65)]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-200 dark:border-white/10 p-4 space-y-3">
          <div className="text-xs">
            <p className="font-semibold text-slate-900 dark:text-white truncate">{user.email}</p>
            <p className="text-slate-500 dark:text-slate-400">{user.role}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void logout()}
              className="btn-secondary flex-1 px-3 py-2 text-xs"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden rounded-lg border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-slate-300"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white capitalize">
              Admin / {NAV_ITEMS.find((i) => i.id === activeTab)?.label}
            </h1>
          </div>
          <Link
            to="/"
            className="btn-secondary px-3.5 py-2 text-xs shrink-0"
          >
            View Live Site
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {feedback && (
            <div
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={cn(
                'mb-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm',
                feedback.type === 'error'
                  ? 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              )}
            >
              <span>{feedback.text}</span>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {loadingData && !payload ? (
            <div className="h-64 flex items-center justify-center">
              <p className="text-sm text-slate-500">Loading dashboard…</p>
            </div>
          ) : payload ? (
            <>
              {activeTab === 'overview' && <AdminOverview stats={payload.stats} />}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Add, edit, or remove portfolio projects shown on the public website.
                    </p>
                    <button
                      type="button"
                      onClick={() => openProjectModal()}
                      className="btn-primary px-4 py-2 shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add Project
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500">
                          <th className="p-4 font-medium">Project</th>
                          <th className="p-4 font-medium">Category</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                        {payload.projects.map((p) => (
                          <tr key={p.id}>
                            <td className="p-4 font-medium text-slate-900 dark:text-white">{p.name}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{p.category}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{p.status}</td>
                            <td className="p-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openProjectModal(p)}
                                aria-label={`Edit ${p.name}`}
                                className="inline-flex p-2 text-slate-500 hover:text-[#1D7E00] cursor-pointer"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deleteProject(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="inline-flex p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Services Tab */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Manage the organization services displayed on the Home and Services pages.
                    </p>
                    <button
                      type="button"
                      onClick={() => openServiceModal()}
                      className="btn-primary px-4 py-2 shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add Service
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500">
                          <th className="p-4 font-medium">No.</th>
                          <th className="p-4 font-medium">Title</th>
                          <th className="p-4 font-medium">Featured</th>
                          <th className="p-4 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                        {payload.services.map((s) => (
                          <tr key={s.id}>
                            <td className="p-4 font-mono text-xs text-slate-400 tabular-nums">{s.number}</td>
                            <td className="p-4 font-medium text-slate-900 dark:text-white">{s.title}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400">{s.featured ? 'Yes' : 'No'}</td>
                            <td className="p-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openServiceModal(s)}
                                aria-label={`Edit ${s.title}`}
                                className="inline-flex p-2 text-slate-500 hover:text-[#1D7E00] cursor-pointer"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deleteService(s.id)}
                                aria-label={`Delete ${s.title}`}
                                className="inline-flex p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Team Tab */}
              {activeTab === 'team' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Edit leadership, engineers, designers, researchers, and technical staff profiles.
                    </p>
                    <button
                      type="button"
                      onClick={() => openTeamModal()}
                      className="btn-primary px-4 py-2 shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add Member
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500">
                          <th className="p-4 font-medium">Name</th>
                          <th className="p-4 font-medium">Role</th>
                          <th className="p-4 font-medium">Department</th>
                          <th className="p-4 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                        {payload.team.map((m) => (
                          <tr key={m.id}>
                            <td className="p-4 font-medium text-slate-900 dark:text-white">{m.fullName}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400">{m.role}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{m.department}</td>
                            <td className="p-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openTeamModal(m)}
                                aria-label={`Edit ${m.fullName}`}
                                className="inline-flex p-2 text-slate-500 hover:text-[#1D7E00] cursor-pointer"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deleteTeamMember(m.id)}
                                aria-label={`Delete ${m.fullName}`}
                                className="inline-flex p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Blog Tab */}
              {activeTab === 'blog' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Publish, edit, or save draft articles for Blog & News.
                    </p>
                    <button
                      type="button"
                      onClick={() => openPostModal()}
                      className="btn-primary px-4 py-2 shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      New Article
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500">
                          <th className="p-4 font-medium">Title</th>
                          <th className="p-4 font-medium">Category</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 font-medium">Date</th>
                          <th className="p-4 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                        {payload.posts.map((post) => (
                          <tr key={post.id}>
                            <td className="p-4 font-medium text-slate-900 dark:text-white max-w-xs truncate">
                              {post.title}
                            </td>
                            <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{post.category}</td>
                            <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                              {post.published ? 'Published' : 'Draft'}
                            </td>
                            <td className="p-4 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                              {formatDate(post.publishedAt)}
                            </td>
                            <td className="p-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openPostModal(post)}
                                aria-label={`Edit ${post.title}`}
                                className="inline-flex p-2 text-slate-500 hover:text-[#1D7E00] cursor-pointer"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deletePost(post.id)}
                                aria-label={`Delete ${post.title}`}
                                className="inline-flex p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Messages Tab */}
              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Contact form submissions sent from the public website.
                  </p>
                  {payload.messages.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-10 text-center text-sm text-slate-500">
                      No contact messages received yet.
                    </div>
                  ) : (
                    payload.messages.map((msg) => (
                      <article
                        key={msg.id}
                        className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              <span>{msg.fullName}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span>{msg.email}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span className="tabular-nums">{formatDate(msg.createdAt)}</span>
                            </p>
                            <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                              {msg.subject}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              aria-label={`Update status for ${msg.fullName}`}
                              value={msg.status}
                              onChange={(e) =>
                                void updateMessageStatus(
                                  msg.id,
                                  e.target.value as ContactMessage['status']
                                )
                              }
                              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                            >
                              <option value="New">New</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => void deleteMessage(msg.id)}
                              aria-label={`Delete message from ${msg.fullName}`}
                              className="p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {msg.message}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}

              {/* Community Applications Tab */}
              {activeTab === 'applications' && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Review incoming community membership applications.
                  </p>
                  {payload.applications.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-10 text-center text-sm text-slate-500">
                      No community applications yet.
                    </div>
                  ) : (
                    payload.applications.map((app) => (
                      <article
                        key={app.id}
                        className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              <span>{app.roleInterest}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span>{app.experienceLevel}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span className="tabular-nums">{formatDate(app.createdAt)}</span>
                            </p>
                            <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                              {app.fullName} ({app.email})
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              aria-label={`Update application status for ${app.fullName}`}
                              value={app.status}
                              onChange={(e) =>
                                void updateApplicationStatus(
                                  app.id,
                                  e.target.value as CommunityApplication['status']
                                )
                              }
                              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Approved">Approved</option>
                              <option value="Archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => void deleteApplication(app.id)}
                              aria-label={`Delete application from ${app.fullName}`}
                              className="p-2 text-slate-500 hover:text-red-500 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {app.motivation}
                        </p>
                        {app.portfolioUrl && (
                          <p className="mt-2 text-xs text-[#1D7E00] dark:text-[#5BFF24] break-all">
                            Portfolio: {app.portfolioUrl}
                          </p>
                        )}
                      </article>
                    ))
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && settingsForm && (
                <form
                  onSubmit={saveSettings}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6 sm:p-8 space-y-6"
                >
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Organization Information & Social Links
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Changes update live across the Home, About, Contact, and Footer sections.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={LABEL_CLASS}>Organization Name</label>
                      <input
                        className={INPUT_CLASS}
                        value={settingsForm.name}
                        onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Main Slogan</label>
                      <input
                        className={INPUT_CLASS}
                        value={settingsForm.slogan}
                        onChange={(e) => setSettingsForm({ ...settingsForm, slogan: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Contact Email</label>
                      <input
                        type="email"
                        className={INPUT_CLASS}
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Phone Number</label>
                      <input
                        className={INPUT_CLASS}
                        value={settingsForm.phone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Location</label>
                      <input
                        className={INPUT_CLASS}
                        value={settingsForm.location}
                        onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Office Hours</label>
                      <input
                        className={INPUT_CLASS}
                        value={settingsForm.officeHours}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, officeHours: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Hero Headline</label>
                    <input
                      className={INPUT_CLASS}
                      value={settingsForm.heroHeadline}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Hero Description</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={settingsForm.heroDescription}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, heroDescription: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Brand Message</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={settingsForm.brandMessage}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, brandMessage: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={LABEL_CLASS}>Mission Statement</label>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={settingsForm.mission}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, mission: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Vision Statement</label>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={settingsForm.vision}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, vision: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
                      Social Media Links
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(
                        ['github', 'linkedin', 'twitter', 'youtube', 'facebook', 'instagram'] as const
                      ).map((key) => (
                        <div key={key}>
                          <label className={`${LABEL_CLASS} capitalize`}>{key}</label>
                          <input
                            type="url"
                            className={INPUT_CLASS}
                            value={settingsForm.socialLinks[key]}
                            onChange={(e) =>
                              setSettingsForm({
                                ...settingsForm,
                                socialLinks: {
                                  ...settingsForm.socialLinks,
                                  [key]: e.target.value,
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary px-6 py-2.5"
                  >
                    Save Organization Settings
                  </button>
                </form>
              )}
            </>
          ) : null}
        </main>
      </div>

      {/* Project Modal */}
      {projectModal && (
        <AdminCrudModal
          title={projectModal.editing ? 'Edit Project' : 'Add Project'}
          onClose={() => setProjectModal(null)}
        >
          <form onSubmit={saveProject} className="space-y-4">
            <div>
              <label className={LABEL_CLASS}>Project Name</label>
              <input
                required
                className={INPUT_CLASS}
                value={projectForm.name}
                onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Category</label>
                <select
                  className={INPUT_CLASS}
                  value={projectForm.category}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, category: e.target.value as ProjectCategory })
                  }
                >
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Applications">Mobile Applications</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLASS}>Status</label>
                <select
                  className={INPUT_CLASS}
                  value={projectForm.status}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      status: e.target.value as 'Completed' | 'Ongoing',
                    })
                  }
                >
                  <option value="Completed">Completed</option>
                  <option value="Ongoing">Ongoing</option>
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL_CLASS}>Short Summary</label>
              <input
                required
                className={INPUT_CLASS}
                value={projectForm.summary}
                onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Full Description</label>
              <textarea
                required
                rows={3}
                className={INPUT_CLASS}
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Impact Metric (optional)</label>
              <input
                className={INPUT_CLASS}
                value={projectForm.impactMetric}
                onChange={(e) => setProjectForm({ ...projectForm, impactMetric: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Technologies (comma-separated)</label>
              <input
                required
                className={INPUT_CLASS}
                placeholder="React, TypeScript, PostgreSQL"
                value={projectForm.technologies}
                onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
              />
            </div>
            <ImageUploadField
              label="Project Image"
              value={projectForm.imageUrl}
              onChange={(url) => setProjectForm({ ...projectForm, imageUrl: url })}
              token={token}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Live Demo URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={projectForm.liveDemoUrl}
                  onChange={(e) => setProjectForm({ ...projectForm, liveDemoUrl: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>GitHub URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={projectForm.githubUrl}
                  onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={projectForm.featured}
                onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
              />
              Feature on Home page
            </label>
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setProjectModal(null)}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-5 py-2"
              >
                Save Project
              </button>
            </div>
          </form>
        </AdminCrudModal>
      )}

      {/* Service Modal */}
      {serviceModal && (
        <AdminCrudModal
          title={serviceModal.editing ? 'Edit Service' : 'Add Service'}
          onClose={() => setServiceModal(null)}
        >
          <form onSubmit={saveService} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={LABEL_CLASS}>Display Number</label>
                <input
                  required
                  className={INPUT_CLASS}
                  value={serviceForm.number}
                  onChange={(e) => setServiceForm({ ...serviceForm, number: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Icon</label>
                <select
                  className={INPUT_CLASS}
                  value={serviceForm.icon}
                  onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                >
                  {ICON_CHOICES.map((ic) => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLASS}>Order</label>
                <input
                  type="number"
                  min={1}
                  className={INPUT_CLASS}
                  value={serviceForm.order}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, order: Number(e.target.value) })
                  }
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLASS}>Title</label>
              <input
                required
                className={INPUT_CLASS}
                value={serviceForm.title}
                onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Short Description</label>
              <textarea
                required
                rows={2}
                className={INPUT_CLASS}
                value={serviceForm.shortDescription}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, shortDescription: e.target.value })
                }
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Full Description</label>
              <textarea
                required
                rows={3}
                className={INPUT_CLASS}
                value={serviceForm.fullDescription}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, fullDescription: e.target.value })
                }
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Deliverables (comma-separated)</label>
              <input
                className={INPUT_CLASS}
                value={serviceForm.deliverables}
                onChange={(e) => setServiceForm({ ...serviceForm, deliverables: e.target.value })}
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={serviceForm.featured}
                onChange={(e) => setServiceForm({ ...serviceForm, featured: e.target.checked })}
              />
              Feature on Home page
            </label>
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setServiceModal(null)}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-5 py-2"
              >
                Save Service
              </button>
            </div>
          </form>
        </AdminCrudModal>
      )}

      {/* Team Modal */}
      {teamModal && (
        <AdminCrudModal
          title={teamModal.editing ? 'Edit Team Member' : 'Add Team Member'}
          onClose={() => setTeamModal(null)}
        >
          <form onSubmit={saveTeamMember} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Full Name</label>
                <input
                  required
                  className={INPUT_CLASS}
                  value={teamForm.fullName}
                  onChange={(e) => setTeamForm({ ...teamForm, fullName: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Professional Role</label>
                <input
                  required
                  className={INPUT_CLASS}
                  value={teamForm.role}
                  onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Department</label>
                <select
                  className={INPUT_CLASS}
                  value={teamForm.department}
                  onChange={(e) =>
                    setTeamForm({ ...teamForm, department: e.target.value as TeamDepartment })
                  }
                >
                  <option value="Founder & Leadership">Founder & Leadership</option>
                  <option value="Software Developers">Software Developers</option>
                  <option value="AI Engineers">AI Engineers</option>
                  <option value="UI/UX Designers">UI/UX Designers</option>
                  <option value="Researchers">Researchers</option>
                  <option value="Technical Team">Technical Team</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLASS}>Display Order</label>
                <input
                  type="number"
                  min={1}
                  className={INPUT_CLASS}
                  value={teamForm.order}
                  onChange={(e) => setTeamForm({ ...teamForm, order: Number(e.target.value) })}
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLASS}>Short Biography</label>
              <textarea
                required
                rows={3}
                className={INPUT_CLASS}
                value={teamForm.bio}
                onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Skills (comma-separated)</label>
              <input
                className={INPUT_CLASS}
                value={teamForm.skills}
                onChange={(e) => setTeamForm({ ...teamForm, skills: e.target.value })}
              />
            </div>
            <ImageUploadField
              label="Profile Picture (optional)"
              value={teamForm.imageUrl}
              onChange={(url) => setTeamForm({ ...teamForm, imageUrl: url })}
              token={token}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>LinkedIn URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={teamForm.linkedinUrl}
                  onChange={(e) => setTeamForm({ ...teamForm, linkedinUrl: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>GitHub URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={teamForm.githubUrl}
                  onChange={(e) => setTeamForm({ ...teamForm, githubUrl: e.target.value })}
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={teamForm.featured}
                onChange={(e) => setTeamForm({ ...teamForm, featured: e.target.checked })}
              />
              Feature on Home page
            </label>
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setTeamModal(null)}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-5 py-2"
              >
                Save Member
              </button>
            </div>
          </form>
        </AdminCrudModal>
      )}

      {/* Blog Modal */}
      {postModal && (
        <AdminCrudModal
          title={postModal.editing ? 'Edit Article' : 'New Article'}
          onClose={() => setPostModal(null)}
        >
          <form onSubmit={savePost} className="space-y-4">
            <div>
              <label className={LABEL_CLASS}>Article Title</label>
              <input
                required
                className={INPUT_CLASS}
                value={postForm.title}
                onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Category</label>
                <select
                  className={INPUT_CLASS}
                  value={postForm.category}
                  onChange={(e) =>
                    setPostForm({ ...postForm, category: e.target.value as BlogCategory })
                  }
                >
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Technology News">Technology News</option>
                  <option value="Innovation">Innovation</option>
                  <option value="Programming Tutorials">Programming Tutorials</option>
                  <option value="Organization Updates">Organization Updates</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLASS}>Read Time (minutes)</label>
                <input
                  type="number"
                  min={1}
                  className={INPUT_CLASS}
                  value={postForm.readTimeMinutes}
                  onChange={(e) =>
                    setPostForm({ ...postForm, readTimeMinutes: Number(e.target.value) })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Author Name</label>
                <input
                  required
                  className={INPUT_CLASS}
                  value={postForm.authorName}
                  onChange={(e) => setPostForm({ ...postForm, authorName: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Author Role</label>
                <input
                  required
                  className={INPUT_CLASS}
                  value={postForm.authorRole}
                  onChange={(e) => setPostForm({ ...postForm, authorRole: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLASS}>Excerpt</label>
              <textarea
                required
                rows={2}
                className={INPUT_CLASS}
                value={postForm.excerpt}
                onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Content (separate paragraphs with blank lines)</label>
              <textarea
                required
                rows={7}
                className={INPUT_CLASS}
                value={postForm.content}
                onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
              />
            </div>
            <ImageUploadField
              label="Cover Image"
              value={postForm.imageUrl}
              onChange={(url) => setPostForm({ ...postForm, imageUrl: url })}
              token={token}
            />
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={postForm.published}
                onChange={(e) => setPostForm({ ...postForm, published: e.target.checked })}
              />
              Published on public Blog
            </label>
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setPostModal(null)}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-5 py-2"
              >
                Save Article
              </button>
            </div>
          </form>
        </AdminCrudModal>
      )}
    </div>
  );
}
