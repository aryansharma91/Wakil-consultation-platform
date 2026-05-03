import React, { useEffect, useState } from 'react';
import { getBlogs, createBlog, deleteBlog } from '../api/blogService';
import API from '../api/api';

const AdminDashboard = () => {
  // ── Blog management state ──────────────────────────────────────────────────
  const [blogs, setBlogs] = useState([]);
  const [blogLoading, setBlogLoading] = useState(true);
  const [blogError, setBlogError] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishMsg, setPublishMsg] = useState(null);

  // ── Appointments state ────────────────────────────────────────────────────
  const [appointments, setAppointments] = useState([]);
  const [apptLoading, setApptLoading] = useState(true);
  const [apptError, setApptError] = useState(null);

  useEffect(() => {
    fetchBlogs();
    fetchAppointments();
  }, []);

  const fetchBlogs = async () => {
    setBlogLoading(true);
    setBlogError(null);
    try {
      const { data } = await getBlogs();
      setBlogs(data);
    } catch (err) {
      setBlogError(err.response?.data?.msg || 'Failed to load blogs.');
    } finally {
      setBlogLoading(false);
    }
  };

  const fetchAppointments = async () => {
    setApptLoading(true);
    setApptError(null);
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      setApptError(err.response?.data?.msg || 'Failed to load appointments.');
    } finally {
      setApptLoading(false);
    }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    setPublishing(true);
    setPublishMsg(null);
    try {
      await createBlog({ title: newTitle, content: newContent });
      setNewTitle('');
      setNewContent('');
      setPublishMsg({ type: 'success', text: 'Blog published successfully!' });
      fetchBlogs();
    } catch (err) {
      setPublishMsg({ type: 'error', text: err.response?.data?.msg || 'Publish failed. Are you logged in as admin?' });
    } finally {
      setPublishing(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      alert(err.response?.data?.msg || 'Delete failed.');
    }
  };

  return (
    <>

{/* Navigation Drawer */}
<aside className="fixed left-0 top-0 h-full z-40 bg-slate-50 dark:bg-slate-950 h-screen w-72 border-r-0">
<div className="px-8 py-10">
<h1 className="text-[#0B1F3A] dark:text-blue-300 text-2xl font-bold font-['Newsreader'] tracking-tight">Wakil Law</h1>
</div>
<nav className="flex flex-col gap-1 px-4">
<a className="flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 font-medium hover:text-[#0B1F3A] hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200" href="#">
<span className="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
<span className="font-label">Leads</span>
</a>
<a className="flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 font-medium hover:text-[#0B1F3A] hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200" href="#">
<span className="material-symbols-outlined" data-icon="folder_open">folder_open</span>
<span className="font-label">Cases</span>
</a>
<a className="flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 font-medium hover:text-[#0B1F3A] hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200" href="#">
<span className="material-symbols-outlined" data-icon="event">event</span>
<span className="font-label">Appointments</span>
</a>
<a className="flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 font-medium hover:text-[#0B1F3A] hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200" href="#">
<span className="material-symbols-outlined" data-icon="gavel">gavel</span>
<span className="font-label">Lawyers</span>
</a>
<a className="flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 font-medium hover:text-[#0B1F3A] hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200" href="#">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
<span className="font-label">Settings</span>
</a>
</nav>
<div className="absolute bottom-8 left-8 right-8">
<div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10">
<p className="text-label-sm text-on-surface-variant font-medium mb-2">System Status</p>
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
<span className="text-sm font-semibold text-on-surface">Secure Cloud Active</span>
</div>
</div>
</div>
</aside>

{/* Main Content Area */}
<main className="ml-72 min-h-screen">
{/* Top App Bar */}

{/* Content Canvas */}
<div className="p-10 max-w-7xl mx-auto space-y-10">
{/* Stats Bento Grid */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Total Leads */}
<div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-48 group hover:border-tertiary transition-all">
<div className="flex justify-between items-start">
<span className="p-3 bg-primary-container text-on-primary rounded-lg">
<span className="material-symbols-outlined" data-icon="trending_up">trending_up</span>
</span>
<span className="text-emerald-600 font-bold text-sm bg-emerald-50 px-2 py-1 rounded">+12.5%</span>
</div>
<div>
<p className="text-on-surface-variant font-medium text-sm">Total Leads</p>
<h3 className="serif text-4xl font-bold text-primary mt-1">1,284</h3>
</div>
</div>
{/* Active Cases */}
<div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-48 hover:border-tertiary transition-all">
<div className="flex justify-between items-start">
<span className="p-3 bg-secondary-container text-primary rounded-lg">
<span className="material-symbols-outlined" data-icon="gavel">gavel</span>
</span>
<div className="flex gap-1">
<span className="w-2 h-2 rounded-full bg-error" title="High Priority"></span>
<span className="w-2 h-2 rounded-full bg-tertiary" title="Medium Priority"></span>
<span className="w-2 h-2 rounded-full bg-blue-400" title="Low Priority"></span>
</div>
</div>
<div>
<p className="text-on-surface-variant font-medium text-sm">Active Cases</p>
<h3 className="serif text-4xl font-bold text-primary mt-1">342</h3>
</div>
</div>
{/* Pending Appointments */}
<div className="bg-primary p-8 rounded-xl shadow-xl flex flex-col justify-between h-48 relative overflow-hidden">
<div className="absolute inset-0 opacity-10 pointer-events-none" style={{}}></div>
<div className="flex justify-between items-start relative z-10">
<span className="p-3 bg-tertiary text-on-tertiary rounded-lg">
<span className="material-symbols-outlined" data-icon="schedule" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
</span>
<a className="text-tertiary-fixed text-sm font-bold flex items-center gap-1 hover:underline" href="#">
                            View All <span className="material-symbols-outlined text-xs" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<div className="relative z-10">
<p className="text-on-primary-container font-medium text-sm">Pending Appointments</p>
<h3 className="serif text-4xl font-bold text-white mt-1">18</h3>
</div>
</div>
</section>

{/* Main Dashboard Layout */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
{/* Cases Table (Left 2 Columns) */}
<section className="lg:col-span-2 space-y-6">
<div className="flex justify-between items-end">
<div>
<h2 className="serif text-2xl font-bold text-primary">Active Case Portfolio</h2>
<p className="text-on-surface-variant text-sm mt-1">Real-time overview of current legal proceedings</p>
</div>
<button className="bg-surface-container-high px-4 py-2 rounded-lg text-primary font-bold text-sm transition-all hover:scale-105 active:scale-95">
                            Export Report
                        </button>
</div>
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-widest font-bold">
<th className="px-6 py-4">Case ID</th>
<th className="px-6 py-4">Client</th>
<th className="px-6 py-4">Lead Lawyer</th>
<th className="px-6 py-4">Status</th>
<th className="px-6 py-4"></th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/10">
<tr className="hover:bg-surface transition-colors">
<td className="px-6 py-5 font-bold text-primary">#CV-2024-089</td>
<td className="px-6 py-5">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">EH</div>
<span className="font-medium">Elena Harker</span>
</div>
</td>
<td className="px-6 py-5 text-on-surface-variant italic">Jonathan Vane</td>
<td className="px-6 py-5">
<span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-tertiary-container text-on-tertiary-fixed-variant">In Progress</span>
</td>
<td className="px-6 py-5 text-right">
<button className="material-symbols-outlined text-outline hover:text-primary" data-icon="more_vert">more_vert</button>
</td>
</tr>
<tr className="hover:bg-surface transition-colors">
<td className="px-6 py-5 font-bold text-primary">#CR-2023-142</td>
<td className="px-6 py-5">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">MK</div>
<span className="font-medium">Marcus Kane</span>
</div>
</td>
<td className="px-6 py-5 text-on-surface-variant italic">Sarah Jenkins</td>
<td className="px-6 py-5">
<span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-error-container text-on-error-container">Critical</span>
</td>
<td className="px-6 py-5 text-right">
<button className="material-symbols-outlined text-outline hover:text-primary" data-icon="more_vert">more_vert</button>
</td>
</tr>
<tr className="hover:bg-surface transition-colors">
<td className="px-6 py-5 font-bold text-primary">#IP-2024-012</td>
<td className="px-6 py-5">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">NL</div>
<span className="font-medium">Nova Labs LLC</span>
</div>
</td>
<td className="px-6 py-5 text-on-surface-variant italic">Alex Sterling</td>
<td className="px-6 py-5">
<span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-secondary-container text-on-secondary-container">Discovery</span>
</td>
<td className="px-6 py-5 text-right">
<button className="material-symbols-outlined text-outline hover:text-primary" data-icon="more_vert">more_vert</button>
</td>
</tr>
</tbody>
</table>
</div>
</section>

{/* Recent Appointments (Right Column) */}
<section className="space-y-6">
<div>
<h2 className="serif text-2xl font-bold text-primary">Upcoming</h2>
<p className="text-on-surface-variant text-sm mt-1">Your next 48 hours</p>
</div>
<div className="space-y-4">

  {/* Loading state */}
  {apptLoading && (
    <div className="flex justify-center py-8">
      <span className="material-symbols-outlined animate-spin text-3xl text-tertiary">progress_activity</span>
    </div>
  )}

  {/* Error state */}
  {!apptLoading && apptError && (
    <p className="text-red-500 text-sm font-medium text-center py-4">{apptError}</p>
  )}

  {/* Empty state */}
  {!apptLoading && !apptError && appointments.length === 0 && (
    <p className="text-on-surface-variant text-sm text-center py-6">No upcoming appointments.</p>
  )}

  {/* Dynamic Appointment Cards */}
  {!apptLoading && !apptError && appointments.map((appt) => {
    const dateObj = new Date(appt.date);
    const month = dateObj.toLocaleString('en-US', { month: 'short' });
    const day = dateObj.getDate();
    const time = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const lawyerName = appt.lawyer?.name || appt.lawyer || 'Unknown';
    return (
      <div key={appt._id} className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/10 hover:border-tertiary transition-all group">
        <div className="flex items-start gap-4">
          <div className="bg-surface-container-low w-12 h-12 rounded-lg flex flex-col items-center justify-center text-primary group-hover:bg-tertiary-fixed transition-colors">
            <span className="text-xs font-bold uppercase">{month}</span>
            <span className="text-lg font-bold leading-none">{day}</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-primary capitalize">{appt.title || 'Consultation'}</h4>
            <p className="text-sm text-on-surface-variant">with {lawyerName}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-tertiary font-semibold">
              <span className="material-symbols-outlined text-sm" data-icon="alarm">alarm</span>
              {time}
            </div>
          </div>
        </div>
      </div>
    );
  })}

  <button className="w-full py-4 border-2 border-dashed border-outline-variant/30 rounded-xl text-on-surface-variant font-bold text-sm hover:border-tertiary hover:text-tertiary transition-all">
    + Schedule New Meeting
  </button>
</div>
</section>
</div>

{/* Law Firm News / Insights Card */}
<section className="bg-gradient-to-br from-primary-container to-primary p-12 rounded-2xl relative overflow-hidden group">
<div className="absolute right-0 top-0 h-full w-1/3 opacity-20 transform translate-x-12">
<span className="material-symbols-outlined text-[200px] text-white rotate-12" data-icon="balance">balance</span>
</div>
<div className="relative z-10 max-w-xl">
<span className="text-tertiary font-bold tracking-widest text-xs uppercase mb-4 block">Editorial Insight</span>
<h2 className="serif text-3xl font-bold text-white mb-4">Navigating the 2024 Corporate Transparency Act Amendments.</h2>
<p className="text-on-primary-container leading-relaxed mb-6">Our senior partners have drafted a compliance roadmap for all current client entities. Review the highlights before tomorrow's firm-wide briefing.</p>
<button className="inline-flex items-center gap-3 bg-tertiary text-on-tertiary px-6 py-3 rounded-lg font-bold hover:bg-tertiary-fixed-dim transition-colors">
                        Read Full Briefing
                        <span className="material-symbols-outlined" data-icon="open_in_new">open_in_new</span>
</button>
</div>
</section>

{/* ── Blog Management Section ── */}
<section className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm space-y-8">
  <div className="flex justify-between items-end">
    <div>
      <h2 className="serif text-2xl font-bold text-primary">Blog Management</h2>
      <p className="text-on-surface-variant text-sm mt-1">Publish and manage legal insights &amp; articles</p>
    </div>
  </div>

  {/* Create Blog Form */}
  <form onSubmit={handlePublish} className="space-y-4 bg-surface-container-low p-8 rounded-xl">
    <h3 className="font-headline text-lg font-bold text-primary mb-2">Publish New Article</h3>
    <input
      type="text"
      placeholder="Article title..."
      value={newTitle}
      onChange={(e) => setNewTitle(e.target.value)}
      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-tertiary"
      required
    />
    <textarea
      placeholder="Article content..."
      value={newContent}
      onChange={(e) => setNewContent(e.target.value)}
      rows={5}
      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-tertiary resize-none"
      required
    />
    {publishMsg && (
      <p className={`text-sm font-medium ${publishMsg.type === 'success' ? 'text-emerald-600' : 'text-red-500'}`}>
        {publishMsg.text}
      </p>
    )}
    <button
      type="submit"
      disabled={publishing}
      className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-container transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {publishing ? 'Publishing...' : 'Publish Article'}
    </button>
  </form>

  {/* Blogs Table */}
  {blogLoading && (
    <div className="flex justify-center py-8">
      <span className="material-symbols-outlined animate-spin text-4xl text-tertiary">progress_activity</span>
    </div>
  )}
  {!blogLoading && blogError && (
    <p className="text-red-500 text-sm font-medium text-center py-4">{blogError}</p>
  )}
  {!blogLoading && !blogError && blogs.length === 0 && (
    <p className="text-on-surface-variant text-sm text-center py-4">No blog posts yet. Publish your first article above.</p>
  )}
  {!blogLoading && !blogError && blogs.length > 0 && (
    <div className="overflow-hidden rounded-xl border border-outline-variant/10">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-widest font-bold">
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Author</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {blogs.map((blog) => (
            <tr key={blog._id} className="hover:bg-surface transition-colors">
              <td className="px-6 py-4 font-medium text-primary max-w-xs truncate">{blog.title}</td>
              <td className="px-6 py-4 text-on-surface-variant text-sm">{blog.author?.name || '—'}</td>
              <td className="px-6 py-4 text-on-surface-variant text-sm">
                {new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => handleDelete(blog._id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Delete"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</section>

</div>
</main>

{/* Contextual FAB - Restricted to Dashboard */}
<button className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-tertiary to-tertiary-container text-white rounded-xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-50">
<span className="material-symbols-outlined text-3xl" data-icon="add">add</span>
</button>

    </>
  );
};

export default AdminDashboard;
