import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SiteData, SiteContextType, BlogPost, CompanyInfo, SeoSettings } from './types';

const INITIAL_DATA: SiteData = {
  companyInfo: {
    name: "True Balance Accounting Services",
    phone: "(555) 123-4567",
    email: "support@truebalance.com",
    address: "123 Financial District Blvd, Suite 400, Metro City, CA 90210",
    tagline: "Clarity in Your Numbers, Confidence in Your Future",
    introText: "We transform financial chaos into clear, actionable insights. Partner with us to streamline your bookkeeping, optimize your taxes, and grow your business with confidence.",
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    }
  },
  testimonial: {
    quote: "True Balance transformed our messy books into clear financial insights. Their team is proactive, incredibly detail-oriented, and saved us over 30% on our tax bill last year. A vital partner for our business!",
    author: "Alex Chen",
    role: "Founder, Cascade Coffee Roasters"
  },
  services: [
    { id: '1', title: 'Bookkeeping', description: 'Accurate, timely, and compliant bookkeeping services to keep your finances organized.', iconName: 'BookOpen' },
    { id: '2', title: 'Payroll Processing', description: 'Seamless payroll management ensuring your team gets paid on time, every time.', iconName: 'Users' },
    { id: '3', title: 'Tax Filing & Planning', description: 'Strategic tax planning to minimize liability and ensure full compliance with CRA/IRS.', iconName: 'FileText' },
    { id: '4', title: 'Tax Saving Strategies', description: 'Proactive analysis to identify opportunities for significant tax savings.', iconName: 'TrendingUp' },
    { id: '5', title: 'T4/T5 Form Preparation', description: 'Hassle-free preparation and filing of essential year-end tax forms.', iconName: 'FileCheck' },
    { id: '6', title: 'QuickBooks Setup & Support', description: 'Expert setup, migration, and training for QuickBooks Online and Desktop.', iconName: 'Monitor' },
  ],
  team: [
    { id: '1', name: 'Sarah Jenkins, CPA', role: 'Founder & Principal Accountant', bio: 'With over 15 years of experience, Sarah is dedicated to helping small businesses thrive through financial clarity.', image: 'https://picsum.photos/300/300?random=1' },
    { id: '2', name: 'David Ross', role: 'Senior Bookkeeper', bio: 'David specializes in forensic bookkeeping and data migration, ensuring every penny is accounted for.', image: 'https://picsum.photos/300/300?random=2' },
  ],
  blog: [
    { 
      id: '1', 
      title: 'Year-End Tax Checklist for Small Businesses', 
      summary: 'Prepare for tax season with our comprehensive checklist covering receipts, expenses, and deadlines.', 
      content: 'Detailed content regarding tax prep...', 
      date: '2023-11-15', 
      author: 'Sarah Jenkins', 
      published: true 
    },
    { 
      id: '2', 
      title: 'Understanding the Benefits of Cloud Accounting', 
      summary: 'Why moving to the cloud can save you time, improve security, and provide real-time insights.', 
      content: 'Detailed content about cloud accounting...', 
      date: '2023-10-02', 
      author: 'David Ross', 
      published: true 
    },
    { 
      id: '3', 
      title: 'Common Payroll Mistakes to Avoid', 
      summary: 'Ensure your employees are happy and you stay compliant by avoiding these top 5 payroll errors.', 
      content: 'Detailed content about payroll...', 
      date: '2023-09-10', 
      author: 'Sarah Jenkins', 
      published: true 
    },
  ],
  seo: {
    home: { title: 'Home | True Balance Accounting', description: 'Professional accounting for small businesses.', keywords: 'accounting, bookkeeping, tax' },
    about: { title: 'About Us | True Balance Accounting', description: 'Meet our team of expert CPAs.', keywords: 'team, cpa, mission' },
    services: { title: 'Services | True Balance Accounting', description: 'Comprehensive financial services.', keywords: 'payroll, tax, quickbooks' },
    blog: { title: 'Blog | True Balance Accounting', description: 'Financial tips and news.', keywords: 'blog, news, finance' },
    contact: { title: 'Contact | True Balance Accounting', description: 'Get in touch with us.', keywords: 'contact, location, email' },
  }
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load from localStorage if available to simulate persistence, else use INITIAL_DATA
  const [data, setData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('siteData');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem('siteData', JSON.stringify(data));
  }, [data]);

  const updateCompanyInfo = (info: Partial<CompanyInfo>) => {
    setData(prev => ({ ...prev, companyInfo: { ...prev.companyInfo, ...info } }));
  };

  const updateTestimonial = (testimonial: Partial<SiteData['testimonial']>) => {
    setData(prev => ({ ...prev, testimonial: { ...prev.testimonial, ...testimonial } }));
  };

  const updateSeo = (page: string, settings: SeoSettings) => {
    setData(prev => ({
      ...prev,
      seo: { ...prev.seo, [page]: settings }
    }));
  };

  const addBlogPost = (post: BlogPost) => {
    setData(prev => ({ ...prev, blog: [post, ...prev.blog] }));
  };

  const updateBlogPost = (post: BlogPost) => {
    setData(prev => ({
      ...prev,
      blog: prev.blog.map(b => b.id === post.id ? post : b)
    }));
  };

  const deleteBlogPost = (id: string) => {
    setData(prev => ({
      ...prev,
      blog: prev.blog.filter(b => b.id !== id)
    }));
  };

  const login = () => setIsAdmin(true);
  const logout = () => setIsAdmin(false);

  return (
    <SiteContext.Provider value={{
      data,
      updateCompanyInfo,
      updateTestimonial,
      updateSeo,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      isAdmin,
      login,
      logout
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within a SiteProvider");
  return context;
};
