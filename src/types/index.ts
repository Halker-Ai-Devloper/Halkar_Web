export type ProjectCategory =
  | 'AI & Machine Learning'
  | 'Web Development'
  | 'Mobile Applications'
  | 'UI/UX Design';

export interface Project {
  id: string;
  name: string;
  slug: string;
  category: ProjectCategory;
  status: 'Completed' | 'Ongoing';
  summary: string;
  description: string;
  impactMetric: string;
  technologies: string[];
  imageUrl: string;
  liveDemoUrl: string;
  githubUrl: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  deliverables: string[];
  featured: boolean;
  order: number;
}

export type TeamDepartment =
  | 'Founder & Leadership'
  | 'Software Developers'
  | 'AI Engineers'
  | 'UI/UX Designers'
  | 'Researchers'
  | 'Technical Team';

export interface TeamMember {
  id: string;
  fullName: string;
  role: string;
  department: TeamDepartment;
  bio: string;
  skills: string[];
  imageUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  featured: boolean;
  order: number;
}

export type BlogCategory =
  | 'Artificial Intelligence'
  | 'Software Development'
  | 'Technology News'
  | 'Innovation'
  | 'Programming Tutorials'
  | 'Organization Updates';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  imageUrl: string;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  type: 'Workshop' | 'Hackathon' | 'Training Program' | 'Community Meetup';
  date: string;
  location: string;
  description: string;
  registrationOpen: boolean;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: 'New' | 'Reviewed' | 'Resolved';
  createdAt: string;
}

export interface CommunityApplication {
  id: string;
  fullName: string;
  email: string;
  roleInterest: string;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  portfolioUrl: string;
  motivation: string;
  status: 'Pending' | 'Approved' | 'Archived';
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  entityType: string;
  entityName: string;
  actor: string;
  timestamp: string;
}

export interface OrganizationSettings {
  name: string;
  slogan: string;
  brandMessage: string;
  email: string;
  phone: string;
  location: string;
  officeHours: string;
  mission: string;
  vision: string;
  heroHeadline: string;
  heroDescription: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    youtube: string;
    facebook: string;
    instagram: string;
  };
}

export interface PublicSiteData {
  settings: OrganizationSettings;
  services: ServiceItem[];
  projects: Project[];
  team: TeamMember[];
  posts: BlogPost[];
  events: CommunityEvent[];
}

export interface AdminUser {
  email: string;
  role: 'SUPER_ADMIN' | 'EDITOR';
  claimedAt: string;
}

export interface AdminAuthState {
  setupRequired: boolean;
  envManaged: boolean;
  authenticated: boolean;
  user: AdminUser | null;
}

export interface DashboardStats {
  totalProjects: number;
  completedProjects: number;
  ongoingProjects: number;
  totalServices: number;
  totalTeamMembers: number;
  publishedPosts: number;
  unreadMessages: number;
  totalMessages: number;
  pendingApplications: number;
  totalApplications: number;
  projectsByCategory: { category: string; count: number }[];
  postsByCategory: { category: string; count: number }[];
  recentActivities: ActivityLog[];
}
