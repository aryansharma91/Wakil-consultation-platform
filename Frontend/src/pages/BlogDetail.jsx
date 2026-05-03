import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBlogById } from '../api/blogService';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const PLACEHOLDER =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCcjBmWKUsOPevPGrRsLRZwJV0PBJ5_J7rOFsiX4oAthQGSp5wQavc0jV67rMeOVDEyDjIXlrj02Mjj0fya5sdoYj0kz8CiM1nUDXcX87tJitDyWKtMH1zCQWXvIkZGkBrFB3_bi5m5TaQ2RZWfRuhs1ZrOKSHOvbwxv64HilclmNxOZoN1HZ6drOzdsEPneazczydN9kb_pzpGpqk0yh1uBO-SlfjEE2mFY6dfz4iUCF9PHbuvLfNtIn1_8mjwPGTSWNGi2U64NP8';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchBlog = async () => {
      try {
        const { data } = await getBlogById(id);
        setBlog(data);
      } catch (err) {
        setError(err.response?.data?.msg || 'Blog not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  return (
    <>

{/* TopAppBar */}

<main className="pt-24 pb-20">

{/* ── Loading state ── */}
{loading && (
  <div className="flex justify-center items-center h-96">
    <span className="material-symbols-outlined animate-spin text-5xl text-tertiary">progress_activity</span>
  </div>
)}

{/* ── Error state ── */}
{!loading && error && (
  <div className="flex flex-col items-center justify-center h-96 gap-6 text-on-surface-variant">
    <span className="material-symbols-outlined text-6xl text-error">error</span>
    <p className="text-xl font-medium">{error}</p>
    <button
      onClick={() => navigate('/blogs')}
      className="px-6 py-3 bg-primary text-on-primary rounded-lg font-bold text-sm hover:bg-primary-container transition-colors"
    >
      ← Back to Insights
    </button>
  </div>
)}

{/* ── Blog content ── */}
{!loading && !error && blog && (
<>
{/* Hero Section */}
<div className="max-w-7xl mx-auto px-8 mb-16">
<div className="relative w-full h-[530px] overflow-hidden rounded-xl mb-12">
<img className="w-full h-full object-cover" alt={blog.title} src={blog.coverImage || PLACEHOLDER} />
<div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
<div className="absolute bottom-12 left-12 right-12">
<div className="flex items-center gap-3 mb-6">
<span className="px-3 py-1 bg-tertiary text-on-primary text-[0.6875rem] uppercase tracking-widest font-bold rounded-md">
  {blog.category || 'Legal Analysis'}
</span>
<span className="text-white/80 font-label text-sm tracking-wide">
  {Math.max(1, Math.ceil((blog.content || '').split(/\s+/).length / 200))} Minute Read
</span>
</div>
<h1 className="font-headline text-5xl md:text-7xl text-white font-extrabold tracking-tight leading-[1.1]">
  {blog.title}
</h1>
</div>
</div>

{/* Author Metadata + Body */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
<div className="lg:col-span-3">
<div className="sticky top-32 space-y-8">
<div className="flex flex-col gap-4 p-6 bg-surface-container-low rounded-xl">
<div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container flex items-center justify-center">
  <span className="material-symbols-outlined text-3xl text-on-surface-variant">person</span>
</div>
<div>
<h4 className="font-headline font-bold text-xl text-on-surface">{blog.author?.name || 'Wakil Editorial'}</h4>
<p className="font-label text-xs uppercase tracking-wider text-secondary">{blog.author?.email || ''}</p>
</div>
<div className="pt-4 border-t border-outline-variant/20">
<p className="font-label text-xs text-secondary/70">PUBLISHED</p>
<p className="text-sm font-medium">{formatDate(blog.createdAt)}</p>
</div>
<div className="flex gap-4 pt-2">
<span className="material-symbols-outlined text-secondary cursor-pointer hover:text-primary transition-colors" data-icon="share">share</span>
<span className="material-symbols-outlined text-secondary cursor-pointer hover:text-primary transition-colors" data-icon="bookmark">bookmark</span>
<span className="material-symbols-outlined text-secondary cursor-pointer hover:text-primary transition-colors" data-icon="print">print</span>
</div>
</div>
</div>
</div>

{/* Main Content Body */}
<div className="lg:col-span-8 editorial-content">
<p className="font-headline text-2xl italic text-[#0B1F3A] mb-12 leading-relaxed">
  {blog.summary || blog.content?.slice(0, 320)}
</p>
<div className="prose prose-lg max-w-none text-on-surface leading-relaxed space-y-6">
  {blog.content?.split('\n').filter(Boolean).map((para, i) => (
    <p key={i}>{para}</p>
  ))}
</div>
</div>
</div>
</div>
</>
)}

</main>

{/* Footer */}
<footer className="w-full py-12 mt-20 bg-[#f0f3ff] dark:bg-[#0b1f3a]">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-12 max-w-7xl mx-auto">
<div className="space-y-4">
<span className="font-['Newsreader'] text-xl font-bold text-[#0B1F3A] dark:text-white">The Jurist Editorial</span>
<p className="font-['Inter'] text-sm text-slate-500 dark:text-slate-400">Defining the standard of legal intelligence and editorial excellence since 1994.</p>
</div>
<div className="flex flex-col gap-3">
<h5 className="font-['Inter'] text-sm uppercase tracking-widest font-bold text-[#0B1F3A]">Resources</h5>
<a className="text-slate-500 dark:text-slate-400 text-sm hover:text-[#0B1F3A] underline decoration-1" href="#">Insights</a>
<a className="text-slate-500 dark:text-slate-400 text-sm hover:text-[#0B1F3A] underline decoration-1" href="#">Case Studies</a>
</div>
<div className="flex flex-col gap-3">
<h5 className="font-['Inter'] text-sm uppercase tracking-widest font-bold text-[#0B1F3A]">Legal</h5>
<a className="text-slate-500 dark:text-slate-400 text-sm hover:text-[#0B1F3A] underline decoration-1" href="#">Privacy Policy</a>
<a className="text-slate-500 dark:text-slate-400 text-sm hover:text-[#0B1F3A] underline decoration-1" href="#">Expertise</a>
</div>
<div className="flex flex-col gap-4">
<h5 className="font-['Inter'] text-sm uppercase tracking-widest font-bold text-[#0B1F3A]">Subscribe</h5>
<div className="flex">
<input className="w-full bg-white dark:bg-slate-800 border-none px-4 py-2 text-sm rounded-l-md focus:ring-1 focus:ring-tertiary" placeholder="Email address" type="email"/>
<button className="bg-primary text-white px-4 py-2 text-sm font-bold rounded-r-md">Join</button>
</div>
</div>
</div>
<div className="max-w-7xl mx-auto px-12 mt-12 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
<p className="font-['Inter'] text-xs uppercase tracking-widest text-slate-500">© 2024 The Digital Jurist. All Rights Reserved.</p>
<div className="flex gap-6">
<span className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer" data-icon="facebook">social_leaderboard</span>
<span className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer" data-icon="brand_family">brand_family</span>
</div>
</div>
</footer>

    </>
  );
};

export default BlogDetail;
