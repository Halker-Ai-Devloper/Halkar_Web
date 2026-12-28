import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith('/')) return !val.startsWith('//');
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'URL must use https://, http://, or a relative path starting with /' }
  );

export const adminSetupSchema = z.object({
  email: z.string().trim().email('Enter a valid admin email address.').max(160),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long.')
    .max(128),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').max(160),
  password: z.string().min(1, 'Password is required.').max(128),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  subject: z.string().trim().min(3, 'Subject is required.').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(3000),
});

export const communityApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  roleInterest: z.string().trim().min(2, 'Select or enter your area of interest.').max(120),
  experienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  portfolioUrl: safeUrlSchema.optional().default(''),
  motivation: z
    .string()
    .trim()
    .min(10, 'Tell us briefly why you want to join (min 10 characters).')
    .max(2000),
});

export const projectSchema = z.object({
  name: z.string().trim().min(2, 'Project name is required.').max(140),
  category: z.enum([
    'AI & Machine Learning',
    'Web Development',
    'Mobile Applications',
    'UI/UX Design',
  ]),
  status: z.enum(['Completed', 'Ongoing']),
  summary: z.string().trim().min(10).max(400),
  description: z.string().trim().min(10).max(4000),
  impactMetric: z.string().trim().max(240).optional().default(''),
  technologies: z.array(z.string().trim().min(1).max(40)).max(15),
  imageUrl: safeUrlSchema.optional().default(''),
  liveDemoUrl: safeUrlSchema.optional().default(''),
  githubUrl: safeUrlSchema.optional().default(''),
  featured: z.boolean().optional().default(false),
});

export const serviceSchema = z.object({
  number: z.string().trim().min(1).max(10),
  title: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(10).max(400),
  fullDescription: z.string().trim().min(10).max(2500),
  icon: z.string().trim().min(1).max(60),
  deliverables: z.array(z.string().trim().min(1).max(100)).max(12),
  featured: z.boolean().optional().default(false),
  order: z.number().int().min(1).max(999).optional().default(1),
});

export const teamMemberSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(120),
  department: z.enum([
    'Founder & Leadership',
    'Software Developers',
    'AI Engineers',
    'UI/UX Designers',
    'Researchers',
    'Technical Team',
  ]),
  bio: z.string().trim().min(10).max(1000),
  skills: z.array(z.string().trim().min(1).max(40)).max(12),
  imageUrl: safeUrlSchema.optional().default(''),
  linkedinUrl: safeUrlSchema.optional().default(''),
  githubUrl: safeUrlSchema.optional().default(''),
  featured: z.boolean().optional().default(false),
  order: z.number().int().min(1).max(999).optional().default(1),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(4).max(180),
  category: z.enum([
    'Artificial Intelligence',
    'Software Development',
    'Technology News',
    'Innovation',
    'Programming Tutorials',
    'Organization Updates',
  ]),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(20000),
  authorName: z.string().trim().min(2).max(120),
  authorRole: z.string().trim().min(2).max(120),
  readTimeMinutes: z.number().int().min(1).max(60).optional().default(5),
  imageUrl: safeUrlSchema.optional().default(''),
  published: z.boolean().optional().default(true),
});

export const settingsSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slogan: z.string().trim().min(2).max(180),
  brandMessage: z.string().trim().min(10).max(500),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(5).max(50),
  location: z.string().trim().min(2).max(160),
  officeHours: z.string().trim().max(160).optional().default(''),
  mission: z.string().trim().min(10).max(1000),
  vision: z.string().trim().min(10).max(1000),
  heroHeadline: z.string().trim().min(5).max(200),
  heroDescription: z.string().trim().min(10).max(500),
  socialLinks: z.object({
    github: safeUrlSchema,
    linkedin: safeUrlSchema,
    twitter: safeUrlSchema,
    youtube: safeUrlSchema,
    facebook: safeUrlSchema,
    instagram: safeUrlSchema,
  }),
});

export const messageStatusSchema = z.object({
  status: z.enum(['New', 'Reviewed', 'Resolved']),
});

export const applicationStatusSchema = z.object({
  status: z.enum(['Pending', 'Approved', 'Archived']),
});
