import React, { useEffect } from 'react';
import { useSite } from '../context';
import { 
  ArrowRight, CheckCircle2, TrendingUp, Users, FileText, Monitor, BookOpen, FileCheck, Star, MapPin, Mail, Phone, Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';

const IconMap: Record<string, React.FC<any>> = {
  TrendingUp, Users, FileText, Monitor, BookOpen, FileCheck
};

// --- Helper: Page Title SEO ---
const usePageTitle = (pageKey: string) => {
  const { data } = useSite();
  useEffect(() => {
    document.title = data.seo[pageKey]?.title || data.companyInfo.name;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', data.seo[pageKey]?.description || '');
    }
  }, [data.seo, pageKey, data.companyInfo.name]);
};

// --- HOME PAGE ---
export const Home: React.FC = () => {
  usePageTitle('home');
  const { data } = useSite();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-brand-50 overflow-hidden">
        <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              {data.companyInfo.tagline}
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              {data.companyInfo.introText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-700 hover:bg-brand-900 shadow-lg transition-all">
                Schedule a Consultation
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-all">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 relative">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl">
               <img src="https://picsum.photos/800/600?random=10" alt="Accounting Team" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-brand-900/10 mix-blend-multiply"></div>
             </div>
             {/* Float Card */}
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl hidden lg:block max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                   <div className="p-2 bg-green-100 rounded-full text-green-600"><TrendingUp size={20} /></div>
                   <span className="font-bold text-slate-800">Tax Savings</span>
                </div>
                <p className="text-sm text-slate-500">We helped clients save an average of 20% on tax liabilities last year.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Expert Accounting Services</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Comprehensive financial solutions tailored to the unique needs of your business.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.services.slice(0, 3).map((service) => {
              const Icon = IconMap[service.iconName] || FileText;
              return (
                <div key={service.id} className="p-8 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-700 mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-4">{service.description}</p>
                  <Link to="/services" className="text-brand-700 font-medium hover:text-brand-900 inline-flex items-center gap-1">
                    Learn more <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-brand-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
               <div className="flex text-yellow-400 gap-1">
                 {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={24} />)}
               </div>
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
              "{data.testimonial.quote}"
            </blockquote>
            <cite className="not-italic">
              <div className="font-bold text-lg">{data.testimonial.author}</div>
              <div className="text-brand-200">{data.testimonial.role}</div>
            </cite>
          </div>
        </div>
      </section>

       {/* CTA Strip */}
       <section className="py-16 bg-slate-50">
         <div className="container mx-auto px-4 text-center">
           <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to gain control of your finances?</h2>
           <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-brand-700 text-white font-bold rounded-md hover:bg-brand-800 transition">Contact Us Today</Link>
         </div>
       </section>
    </div>
  );
};

// --- SERVICES PAGE ---
export const Services: React.FC = () => {
  usePageTitle('services');
  const { data } = useSite();

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white shadow-sm py-16">
        <div className="container mx-auto px-4 text-center">
           <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h1>
           <p className="text-lg text-slate-600 max-w-2xl mx-auto">From daily bookkeeping to complex tax strategies, we handle the numbers so you can focus on growth.</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {data.services.map((service) => {
            const Icon = IconMap[service.iconName] || FileText;
            return (
              <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center text-brand-700">
                    <Icon size={28} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  <ul className="mt-4 space-y-2">
                    <li className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle2 size={16} className="text-green-500" />
                      <span>Professional & Accurate</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle2 size={16} className="text-green-500" />
                      <span>Compliance Guaranteed</span>
                    </li>
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// --- ABOUT PAGE ---
export const About: React.FC = () => {
  usePageTitle('about');
  const { data } = useSite();

  return (
    <div className="bg-white">
      {/* Intro */}
      <div className="bg-brand-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
           <h1 className="text-4xl font-bold text-slate-900 mb-6">About True Balance</h1>
           <p className="text-xl text-slate-700 leading-relaxed">
             We are more than just number crunchers. We are strategic partners dedicated to the financial health and longevity of your business. Founded on the principles of integrity, accuracy, and personalized service.
           </p>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
           <div className="p-6">
             <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4"><Star size={32} /></div>
             <h3 className="text-xl font-bold mb-2">Excellence</h3>
             <p className="text-slate-600">We strive for perfection in every report, return, and consultation.</p>
           </div>
           <div className="p-6">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"><Users size={32} /></div>
             <h3 className="text-xl font-bold mb-2">Partnership</h3>
             <p className="text-slate-600">Your success is our success. We work alongside you to reach your goals.</p>
           </div>
           <div className="p-6">
             <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle2 size={32} /></div>
             <h3 className="text-xl font-bold mb-2">Integrity</h3>
             <p className="text-slate-600">Trust is the foundation of our business. We operate with total transparency.</p>
           </div>
        </div>
      </div>

      {/* Team */}
      <div className="bg-slate-50 py-20">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
              {data.team.map(member => (
                <div key={member.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                  <div className="h-64 overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                    <p className="text-brand-600 font-medium mb-3">{member.role}</p>
                    <p className="text-slate-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
         </div>
      </div>
    </div>
  );
};

// --- BLOG PAGE ---
export const BlogList: React.FC = () => {
  usePageTitle('blog');
  const { data } = useSite();
  const publishedPosts = data.blog.filter(post => post.published);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">News & Insights</h1>
          <p className="text-slate-600">Stay updated with the latest financial tips and company news.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedPosts.length > 0 ? publishedPosts.map(post => (
            <article key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
               <div className="h-48 bg-slate-200 w-full relative">
                 <img src={`https://picsum.photos/600/400?random=${post.id}`} alt="Blog Cover" className="w-full h-full object-cover" />
               </div>
               <div className="p-6 flex-grow">
                 <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                   <Calendar size={14} />
                   <span>{post.date}</span>
                 </div>
                 <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug">{post.title}</h2>
                 <p className="text-slate-600 text-sm line-clamp-3 mb-4">{post.summary}</p>
               </div>
               <div className="p-6 pt-0 mt-auto">
                 <Link to={`/blog/${post.id}`} className="text-brand-700 font-medium text-sm hover:underline">Read Full Article &rarr;</Link>
               </div>
            </article>
          )) : (
            <div className="col-span-full text-center text-slate-500 py-20">No blog posts available at the moment.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BlogPostDetail: React.FC = () => {
  // Logic handled in App.tsx via params, but for this file structure we'll make a generic component
  // In a real app we'd use useParams here.
  return <div>Loading...</div>; // Placeholder, Actual implementation in App routing
};


// --- CONTACT PAGE ---
export const Contact: React.FC = () => {
  usePageTitle('contact');
  const { data } = useSite();

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Us</h1>
          <p className="text-slate-600">We're here to help you achieve financial balance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-brand-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Get in Touch</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-700 shadow-sm"><MapPin size={20} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Visit Us</h4>
                    <p className="text-slate-600">{data.companyInfo.address}</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-700 shadow-sm"><Phone size={20} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Call Us</h4>
                    <p className="text-slate-600">{data.companyInfo.phone}</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-700 shadow-sm"><Mail size={20} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email Us</h4>
                    <p className="text-slate-600">{data.companyInfo.email}</p>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Map Placeholder */}
            <div className="h-80 bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center text-slate-400 group cursor-pointer">
               <img src="https://picsum.photos/800/600?grayscale" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity" alt="Map Background" />
               <div className="relative z-10 text-center">
                 <MapPin size={48} className="mx-auto mb-2 text-brand-700" />
                 <p className="font-bold">Map Placeholder</p>
                 <p className="text-xs">Interactive maps would be integrated here</p>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thank you! This is a demo form.'); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition" placeholder="John Doe" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition" placeholder="john@example.com" required />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                 <select id="subject" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition">
                   <option>General Inquiry</option>
                   <option>Bookkeeping Services</option>
                   <option>Tax Planning</option>
                   <option>Payroll</option>
                 </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-700 text-white font-bold py-4 rounded-lg hover:bg-brand-800 transition shadow-md">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
