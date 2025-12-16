import React from 'react';
import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import { SiteProvider, useSite } from './context';
import { PublicLayout } from './components';
import { Home, About, Services, Contact, BlogList } from './pages/PublicPages';
import { Login } from './pages/Login';
import { AdminLayout, DashboardHome, ContentEditor, BlogManager, SeoManager } from './pages/AdminPages';
import { ArrowLeft, Calendar } from 'lucide-react';

// Wrapper for individual blog post detail to use hook logic
const BlogPostWrapper = () => {
  const { id } = useParams<{ id: string }>();
  const { data } = useSite();
  const post = data.blog.find(p => p.id === id);

  if (!post) {
    return <div className="p-20 text-center">Post not found.</div>;
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
         <button onClick={() => window.history.back()} className="flex items-center gap-2 text-slate-500 hover:text-brand-700 mb-8 transition">
            <ArrowLeft size={20} /> Back to Blog
         </button>
         <article className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
            <header className="mb-8 border-b border-slate-100 pb-8">
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                  <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-medium">News</span>
                  <div className="flex items-center gap-1"><Calendar size={14} /> {post.date}</div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">{post.title}</h1>
              <div className="text-slate-500">By <span className="font-medium text-slate-800">{post.author}</span></div>
            </header>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
              {post.content}
            </div>
         </article>
      </div>
    </div>
  );
}

function App() {
  return (
    <SiteProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogPostWrapper />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Auth Route */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="content" element={<ContentEditor />} />
            <Route path="blog" element={<BlogManager />} />
            <Route path="seo" element={<SeoManager />} />
          </Route>
        </Routes>
      </HashRouter>
    </SiteProvider>
  );
}

export default App;
