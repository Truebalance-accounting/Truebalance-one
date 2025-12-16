export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Storing icon name as string for dynamic rendering
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  author: string;
  published: boolean;
}

export interface SeoSettings {
  title: string;
  description: string;
  keywords: string;
}

export interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  tagline: string;
  introText: string;
  social: {
    facebook: string;
    linkedin: string;
    twitter: string;
  };
}

export interface SiteData {
  companyInfo: CompanyInfo;
  services: ServiceItem[];
  team: TeamMember[];
  blog: BlogPost[];
  seo: Record<string, SeoSettings>; // Keyed by page route (e.g., 'home', 'about')
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface SiteContextType {
  data: SiteData;
  updateCompanyInfo: (info: Partial<CompanyInfo>) => void;
  updateTestimonial: (data: Partial<SiteData['testimonial']>) => void;
  updateSeo: (page: string, settings: SeoSettings) => void;
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
}
