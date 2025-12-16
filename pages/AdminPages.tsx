import React, { useState } from 'react';
import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { useSite } from '../context';
import { 
  LayoutDashboard, FileEdit, Settings, LogOut, Save, Plus, Trash2, Edit2, Globe, FileText
} from 'lucide-react';
import { BlogPost, SeoSettings } from '../types';

// --- ADMIN LAYOUT ---
export const AdminLayout: React.FC = () => {
  const { isAdmin, logout } = useSite();
  const navigate = useNavigate();

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold tracking-tight">TB Admin</h2>
          <p className="text-xs text-slate-400 mt-1">Content Management System</p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink to="/admin" end className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/admin/content" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <FileEdit size={20} /> Site Content
          </NavLink>
          <NavLink to="/admin/blog" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <FileText size={20} /> Blog Manager
          </NavLink>
          <NavLink to="/admin/seo" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <Globe size={20} /> SEO Tools
          </NavLink>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:text-red-300 hover:bg-slate-800 rounded-lg transition-colors">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

// --- DASHBOARD OVERVIEW ---
export const DashboardHome: React.FC = () => {
  const { data } = useSite();
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h3 className="text-sm font-medium text-slate-500 uppercase">Total Services</h3>
           <p className="text-3xl font-bold text-brand-700 mt-2">{data.services.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h3 className="text-sm font-medium text-slate-500 uppercase">Blog Posts</h3>
           <p className="text-3xl font-bold text-brand-700 mt-2">{data.blog.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h3 className="text-sm font-medium text-slate-500 uppercase">Team Members</h3>
           <p className="text-3xl font-bold text-brand-700 mt-2">{data.team.length}</p>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NavLink to="/admin/content" className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 border border-slate-200 transition text-slate-700 font-medium">Edit Homepage Text</NavLink>
          <NavLink to="/admin/blog" className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 border border-slate-200 transition text-slate-700 font-medium">Write New Blog Post</NavLink>
        </div>
      </div>
    </div>
  );
};

// --- CONTENT EDITOR ---
export const ContentEditor: React.FC = () => {
  const { data, updateCompanyInfo, updateTestimonial } = useSite();
  const [formState, setFormState] = useState(data.companyInfo);
  const [testimonialState, setTestimonialState] = useState(data.testimonial);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyInfo(formState);
    updateTestimonial(testimonialState);
    alert('Content updated successfully!');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Site Content Editor</h1>
        <button onClick={handleSave} className="flex items-center gap-2 bg-brand-700 text-white px-4 py-2 rounded-lg hover:bg-brand-800 transition shadow-sm">
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div className="space-y-8">
        {/* General Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b">General Information</h2>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
              <input type="text" value={formState.name} onChange={e => setFormState({...formState, name: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tagline (Hero)</label>
              <input type="text" value={formState.tagline} onChange={e => setFormState({...formState, tagline: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Intro Text</label>
              <textarea rows={3} value={formState.introText} onChange={e => setFormState({...formState, introText: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b">Contact Details</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
               <input type="text" value={formState.email} onChange={e => setFormState({...formState, email: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
               <input type="text" value={formState.phone} onChange={e => setFormState({...formState, phone: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
             </div>
             <div className="md:col-span-2">
               <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
               <input type="text" value={formState.address} onChange={e => setFormState({...formState, address: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
             </div>
           </div>
        </div>

        {/* Testimonial */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b">Featured Testimonial</h2>
           <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Quote</label>
               <textarea rows={3} value={testimonialState.quote} onChange={e => setTestimonialState({...testimonialState, quote: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Author</label>
                   <input type="text" value={testimonialState.author} onChange={e => setTestimonialState({...testimonialState, author: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                   <input type="text" value={testimonialState.role} onChange={e => setTestimonialState({...testimonialState, role: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                </div>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
};

// --- BLOG MANAGER ---
export const BlogManager: React.FC = () => {
  const { data, addBlogPost, updateBlogPost, deleteBlogPost } = useSite();
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({});

  const handleEdit = (post: BlogPost) => {
    setCurrentPost(post);
    setIsEditing(true);
  };

  const handleCreate = () => {
    setCurrentPost({
      title: '', summary: '', content: '', author: 'Admin', published: true, date: new Date().toISOString().split('T')[0]
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!currentPost.title) return alert('Title is required');
    
    if (currentPost.id) {
       updateBlogPost(currentPost as BlogPost);
    } else {
       addBlogPost({ ...currentPost, id: Date.now().toString() } as BlogPost);
    }
    setIsEditing(false);
    setCurrentPost({});
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deleteBlogPost(id);
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">{currentPost.id ? 'Edit Post' : 'New Post'}</h2>
          <button onClick={() => setIsEditing(false)} className="text-slate-500 hover:text-slate-700">Cancel</button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input type="text" value={currentPost.title || ''} onChange={e => setCurrentPost({...currentPost, title: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Summary (displayed on list)</label>
            <textarea rows={2} value={currentPost.summary || ''} onChange={e => setCurrentPost({...currentPost, summary: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
          </div>
           <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Content</label>
            <textarea rows={10} value={currentPost.content || ''} onChange={e => setCurrentPost({...currentPost, content: e.target.value})} className="w-full px-3 py-2 border rounded-md font-mono text-sm" placeholder="Write your post content here..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Author</label>
               <input type="text" value={currentPost.author || ''} onChange={e => setCurrentPost({...currentPost, author: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
               <input type="date" value={currentPost.date || ''} onChange={e => setCurrentPost({...currentPost, date: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="published" checked={currentPost.published} onChange={e => setCurrentPost({...currentPost, published: e.target.checked})} />
            <label htmlFor="published" className="text-sm text-slate-700">Published</label>
          </div>
          <div className="pt-4">
            <button onClick={handleSave} className="bg-brand-700 text-white px-6 py-2 rounded-md hover:bg-brand-800 transition">Save Post</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Blog Manager</h1>
        <button onClick={handleCreate} className="flex items-center gap-2 bg-brand-700 text-white px-4 py-2 rounded-lg hover:bg-brand-800 transition shadow-sm">
          <Plus size={18} /> New Post
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
         <table className="w-full text-left">
           <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
             <tr>
               <th className="px-6 py-4">Title</th>
               <th className="px-6 py-4">Date</th>
               <th className="px-6 py-4">Status</th>
               <th className="px-6 py-4 text-right">Actions</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-100">
             {data.blog.map(post => (
               <tr key={post.id} className="hover:bg-slate-50 transition">
                 <td className="px-6 py-4 font-medium text-slate-800">{post.title}</td>
                 <td className="px-6 py-4 text-slate-500 text-sm">{post.date}</td>
                 <td className="px-6 py-4">
                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                     {post.published ? 'Published' : 'Draft'}
                   </span>
                 </td>
                 <td className="px-6 py-4 text-right space-x-2">
                   <button onClick={() => handleEdit(post)} className="text-blue-600 hover:text-blue-800 p-1"><Edit2 size={18} /></button>
                   <button onClick={() => handleDelete(post.id)} className="text-red-500 hover:text-red-700 p-1"><Trash2 size={18} /></button>
                 </td>
               </tr>
             ))}
             {data.blog.length === 0 && (
               <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No posts found.</td></tr>
             )}
           </tbody>
         </table>
      </div>
    </div>
  );
};

// --- SEO MANAGER ---
export const SeoManager: React.FC = () => {
   const { data, updateSeo } = useSite();
   const pages = Object.keys(data.seo);
   const [activePage, setActivePage] = useState(pages[0]);
   const [settings, setSettings] = useState<SeoSettings>(data.seo[activePage]);

   const handlePageChange = (page: string) => {
     setActivePage(page);
     setSettings(data.seo[page]);
   };

   const handleSave = () => {
     updateSeo(activePage, settings);
     alert(`SEO settings for ${activePage} updated.`);
   };

   return (
     <div>
       <h1 className="text-3xl font-bold text-slate-800 mb-8">SEO Settings</h1>
       <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 h-fit">
           <h3 className="font-bold text-slate-700 mb-3 px-2">Select Page</h3>
           <ul className="space-y-1">
             {pages.map(page => (
               <li key={page}>
                 <button 
                  onClick={() => handlePageChange(page)}
                  className={`w-full text-left px-4 py-2 rounded-md capitalize ${activePage === page ? 'bg-brand-50 text-brand-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                 >
                   {page}
                 </button>
               </li>
             ))}
           </ul>
         </div>
         
         <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 capitalize border-b pb-2">Editing: {activePage}</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
                <div className="relative">
                  <input type="text" value={settings.title} onChange={e => setSettings({...settings, title: e.target.value})} className="w-full px-3 py-2 border rounded-md pr-16" />
                  <span className={`absolute right-3 top-2 text-xs ${settings.title.length > 60 ? 'text-red-500' : 'text-slate-400'}`}>{settings.title.length}/60</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Recommended length: 50-60 characters.</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Meta Description</label>
                <div className="relative">
                   <textarea rows={3} value={settings.description} onChange={e => setSettings({...settings, description: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                   <span className={`absolute right-3 bottom-3 text-xs ${settings.description.length > 160 ? 'text-red-500' : 'text-slate-400'}`}>{settings.description.length}/160</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Recommended length: 150-160 characters.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Keywords</label>
                <input type="text" value={settings.keywords} onChange={e => setSettings({...settings, keywords: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                <p className="text-xs text-slate-400 mt-1">Comma separated list.</p>
              </div>

              <div className="pt-4">
                <button onClick={handleSave} className="bg-brand-700 text-white px-6 py-2 rounded-md hover:bg-brand-800 transition">Save Settings</button>
              </div>
            </div>
         </div>
       </div>
     </div>
   );
};
