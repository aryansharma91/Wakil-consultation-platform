import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBlogs } from '../api/blogService';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const readTime = (content = '') => {
  const words = content.split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} Min Read`;
};

// Fallback placeholder image
const PLACEHOLDER =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDXKWPPivpOM6xRdrqjSI7MhBpVS6gTqaDlJ9dmnPdXdxLjb0ClCqXe80xTljGgvCUgY-omy5ykfwFwypE5ZYllfOQrlGoILM84BquHu8teuwCz1V2CWA0yyVm4Cn6miygmwnlTwpYVdXJUTbSoD380Xi5cNo8l0DvAF2yKa9QztPCn6goNuBrT7KYxBWJpWTvqkQCDMP5E25cwCSAtAwj0GLgIqDZUmG89XXowUm3r-qazVrS_-Uqexvo_jpVjtEyV_ajpydfRilw';

// ─── Component ────────────────────────────────────────────────────────────────

const BlogList = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await getBlogs();
        setBlogs(data);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to load blogs.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleBlogClick = (id) => navigate(`/blog/${id}`);

  // ── Featured blog = first item, rest go in the grid
  const [featured, ...rest] = blogs;

  return (
    <>

{/* TopAppBar */}

<main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
{/* Section Header */}
<div className="mb-16">
<span className="font-label text-tertiary font-semibold tracking-[0.2em] text-xs uppercase mb-4 block">Archive &amp; Publications</span>
<h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tight text-primary leading-none">Insights &amp; Analysis</h1>
</div>

{/* ── Loading / Error states ── */}
{loading && (
  <div className="flex justify-center items-center h-48">
    <span className="material-symbols-outlined animate-spin text-4xl text-tertiary">progress_activity</span>
  </div>
)}

{!loading && error && (
  <div className="flex justify-center items-center h-48 text-error font-medium">{error}</div>
)}

{/* ── Empty state ── */}
{!loading && !error && blogs.length === 0 && (
  <div className="flex flex-col items-center justify-center h-48 gap-4 text-on-surface-variant">
    <span className="material-symbols-outlined text-5xl">article</span>
    <p className="text-lg font-medium">No articles published yet.</p>
  </div>
)}

{/* ── Hero Featured Article ── */}
{!loading && !error && featured && (
<section className="mb-24">
<div
  className="relative group cursor-pointer overflow-hidden rounded-xl bg-surface-container-lowest"
  onClick={() => handleBlogClick(featured._id)}
>
<div className="editorial-grid items-center">
<div className="aspect-[4/3] md:aspect-[16/9] overflow-hidden">
<img
  alt={featured.title}
  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
  src={featured.coverImage || PLACEHOLDER}
/>
</div>
<div className="p-8 md:p-12 lg:pr-16">
<span className="inline-block px-3 py-1 bg-tertiary-container/20 text-on-tertiary-fixed-variant text-[10px] font-bold tracking-widest uppercase rounded-sm mb-6">
  {featured.category || 'Legal Insight'}
</span>
<h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
  {featured.title}
</h2>
<p className="text-on-surface-variant text-lg mb-8 leading-relaxed font-light line-clamp-3">
  {featured.content}
</p>
<div className="flex items-center gap-4 text-on-surface-variant font-label text-xs tracking-wider uppercase">
  <span>By {featured.author?.name || 'Wakil Editorial'}</span>
  <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
  <span>{formatDate(featured.createdAt)}</span>
</div>
</div>
</div>
</div>
</section>
)}

{/* ── Blog Feed Grid ── */}
{!loading && !error && blogs.length > 0 && (
<div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
{/* Main Content List */}
<div className="lg:col-span-8 space-y-20">
{rest.map((blog) => (
  <article key={blog._id} className="group cursor-pointer" onClick={() => handleBlogClick(blog._id)}>
  <div className="flex flex-col md:flex-row gap-8">
  <div className="w-full md:w-2/5 aspect-[3/2] overflow-hidden rounded-lg">
  <img
    alt={blog.title}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    src={blog.coverImage || PLACEHOLDER}
  />
  </div>
  <div className="w-full md:w-3/5">
  <div className="flex items-center gap-3 mb-4">
    <span className="text-tertiary font-bold text-[10px] tracking-widest uppercase">
      {blog.category || 'Legal'}
    </span>
    <span className="text-outline-variant text-[10px] tracking-widest uppercase">
      {readTime(blog.content)}
    </span>
  </div>
  <h3 className="font-headline text-3xl font-bold text-primary mb-4 leading-snug group-hover:text-tertiary transition-colors">
    {blog.title}
  </h3>
  <p className="text-on-surface-variant text-sm mb-6 leading-relaxed line-clamp-3">
    {blog.content}
  </p>
  <div className="text-on-surface-variant font-label text-[10px] tracking-wider uppercase">
    {formatDate(blog.createdAt)}
  </div>
  </div>
  </div>
  </article>
))}
</div>

{/* Sidebar */}
<aside className="lg:col-span-4 space-y-12">
<div className="bg-surface-container-low p-8 rounded-lg">
<h4 className="font-headline text-xl font-bold text-primary mb-6 border-b border-outline-variant/30 pb-4">Browse by Practice</h4>
<nav className="space-y-4">
<a className="flex items-center justify-between group" href="#">
<span className="text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors">Corporate Strategy</span>
<span className="material-symbols-outlined text-sm text-outline">arrow_forward</span>
</a>
<a className="flex items-center justify-between group" href="#">
<span className="text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors">Global Litigation</span>
<span className="material-symbols-outlined text-sm text-outline">arrow_forward</span>
</a>
<a className="flex items-center justify-between group" href="#">
<span className="text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors">Private Equity</span>
<span className="material-symbols-outlined text-sm text-outline">arrow_forward</span>
</a>
<a className="flex items-center justify-between group" href="#">
<span className="text-sm font-medium text-on-surface-variant group-hover:text-primary transition-colors">Intellectual Property</span>
<span className="material-symbols-outlined text-sm text-outline">arrow_forward</span>
</a>
</nav>
</div>
<div className="p-8 border-l-2 border-tertiary-fixed">
<h4 className="font-label text-xs font-bold tracking-widest uppercase text-tertiary mb-4">Newsletter</h4>
<p className="font-headline text-lg italic text-primary mb-6">Receive our weekly legal briefing directly to your inbox.</p>
<div className="space-y-4">
<input className="w-full bg-surface-container-lowest border-none rounded-md px-4 py-3 text-sm focus:ring-1 focus:ring-primary shadow-sm" placeholder="Email Address" type="email"/>
<button className="w-full py-3 bg-primary text-on-primary text-[10px] font-bold tracking-widest uppercase rounded-md hover:bg-primary-container transition-colors">Subscribe</button>
</div>
</div>
<div className="bg-primary-container p-8 rounded-lg text-white">
<span className="material-symbols-outlined text-tertiary mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
<h4 className="font-headline text-2xl font-bold mb-4">Consultation</h4>
<p className="text-primary-fixed/70 text-sm mb-6 leading-relaxed">Seek professional guidance on complex regulatory frameworks from our senior council members.</p>
<a className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-tertiary-fixed hover:text-white transition-colors" href="#">
  Book a Briefing
  <span className="material-symbols-outlined text-sm">north_east</span>
</a>
</div>
</aside>
</div>
)}

</main>
{/* Footer */}
<footer className="bg-[#f0f3ff] dark:bg-[#0b1f3a] w-full py-12 mt-20 tonal-shift-no-border">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-12 max-w-7xl mx-auto">
<div className="space-y-6">
<span className="font-['Newsreader'] text-xl font-bold text-[#0B1F3A] dark:text-white">The Jurist Editorial</span>
<p className="font-['Inter'] text-sm text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-widest">Leading global litigation and corporate strategy for the digital age.</p>
</div>
<div>
<h5 className="font-['Inter'] text-sm uppercase tracking-widest text-[#0B1F3A] dark:text-slate-300 font-bold mb-6">Expertise</h5>
<ul className="space-y-3">
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Corporate Law</a></li>
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Asset Protection</a></li>
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Tech Policy</a></li>
</ul>
</div>
<div>
<h5 className="font-['Inter'] text-sm uppercase tracking-widest text-[#0B1F3A] dark:text-slate-300 font-bold mb-6">Connect</h5>
<ul className="space-y-3">
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">LinkedIn</a></li>
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Twitter / X</a></li>
<li><a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Legal Brief</a></li>
</ul>
</div>
<div>
<h5 className="font-['Inter'] text-sm uppercase tracking-widest text-[#0B1F3A] dark:text-slate-300 font-bold mb-6">Legal</h5>
<p className="font-['Inter'] text-sm text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-widest mb-4">© 2024 The Digital Jurist. All Rights Reserved.</p>
<a className="font-['Inter'] text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white underline decoration-1 opacity-80 hover:opacity-100 transition-opacity" href="#">Privacy Policy</a>
</div>
</div>
</footer>

    </>
  );
};

export default BlogList;
