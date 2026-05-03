import React from 'react';

const CaseDetails = () => {
  return (
    <>

{/* TopAppBar */}

<main className="max-w-7xl mx-auto px-6 py-10 md:px-12 lg:px-20 mb-32">
{/* Hero Section: Editorial Header */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
<div className="lg:col-span-8">
<div className="flex flex-wrap items-center gap-4 mb-4">
<span className="text-xs font-bold tracking-[0.2em] uppercase text-tertiary px-3 py-1 bg-tertiary-fixed rounded-lg">High Priority</span>
<span className="text-on-surface-variant font-label text-sm opacity-60">ID: WK-2024-0089</span>
</div>
<h2 className="font-headline text-5xl md:text-7xl text-primary leading-none tracking-tight mb-6">
                    Thorne vs. <span className="serif-italic">Sterling Corp</span>
</h2>
<div className="flex gap-12 mt-8">
<div>
<p className="text-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Filed Date</p>
<p className="font-headline text-lg italic">October 14, 2023</p>
</div>
<div>
<p className="text-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Jurisdiction</p>
<p className="font-headline text-lg italic">Southern District of NY</p>
</div>
</div>
</div>
<div className="lg:col-span-4 flex flex-col justify-end">
<div className="bg-surface-container-low p-6 rounded-xl relative overflow-hidden">
<div className="absolute -right-4 -top-4 opacity-5">
<span className="material-symbols-outlined text-[120px]">gavel</span>
</div>
<h3 className="font-headline text-2xl mb-4 italic">Next Step</h3>
<p className="text-body text-sm leading-relaxed mb-6">Preparation for the pre-trial conference and final submission of evidence discovery documents.</p>
<button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-95 duration-200">
                        Take Action <span className="material-symbols-outlined text-sm">north_east</span>
</button>
</div>
</div>
</section>
{/* Case Stage Tracker */}
<section className="mb-16">
<div className="flex justify-between items-end mb-8">
<h3 className="font-headline text-3xl italic">Case Progression</h3>
<span className="text-label text-xs font-bold text-tertiary">STAGE 2 OF 4</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
{/* Step 1 (Completed) */}
<div className="bg-surface-container-high p-5 rounded-xl border-t-4 border-tertiary relative">
<div className="flex justify-between items-center mb-4">
<span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "\'FILL\' 1" }}>check_circle</span>
<span className="text-[10px] font-bold tracking-widest uppercase opacity-40">Phase I</span>
</div>
<h4 className="font-headline text-lg font-bold">Discovery</h4>
<p className="text-xs text-on-surface-variant mt-2">Completed Oct 2023</p>
</div>
{/* Step 2 (Active) */}
<div className="bg-surface-container-lowest p-5 rounded-xl border-t-4 border-primary shadow-xl shadow-on-surface/5 relative scale-105 z-10">
<div className="flex justify-between items-center mb-4">
<div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
<span className="text-[10px] font-bold tracking-widest uppercase text-primary">Phase II (Active)</span>
</div>
<h4 className="font-headline text-lg font-bold">Litigation</h4>
<p className="text-xs text-on-surface-variant mt-2">Expected Finish Feb 2024</p>
</div>
{/* Step 3 (Pending) */}
<div className="bg-surface-container-low p-5 rounded-xl border-t-4 border-outline-variant/30 opacity-60">
<div className="flex justify-between items-center mb-4">
<div className="w-3 h-3 rounded-full bg-outline-variant"></div>
<span className="text-[10px] font-bold tracking-widest uppercase opacity-40">Phase III</span>
</div>
<h4 className="font-headline text-lg font-bold opacity-50">Mediation</h4>
</div>
{/* Step 4 (Pending) */}
<div className="bg-surface-container-low p-5 rounded-xl border-t-4 border-outline-variant/30 opacity-60">
<div className="flex justify-between items-center mb-4">
<div className="w-3 h-3 rounded-full bg-outline-variant"></div>
<span className="text-[10px] font-bold tracking-widest uppercase opacity-40">Phase IV</span>
</div>
<h4 className="font-headline text-lg font-bold opacity-50">Resolution</h4>
</div>
</div>
</section>
{/* Bento Layout for Content */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
{/* Column 1: Overview & Milestones */}
<div className="lg:col-span-8 space-y-8">
{/* Case Overview */}
<article className="bg-surface-container-lowest p-8 rounded-xl">
<h3 className="font-headline text-2xl mb-6 italic">Core Legal Matter</h3>
<p className="text-body text-md leading-relaxed text-on-surface/80">
                        This matter involves a breach of contract claim filed by Julian V. Thorne against Sterling Corp. 
                        The dispute arises from a failed multi-year asset acquisition agreement valued at $14.2M. 
                        Primary focus is currently on the <span className="font-bold text-primary">enforceability of the Force Majeure clause</span> cited by the defendant. 
                        Preliminary evidence suggests potential negligence in operational forecasting by Sterling Corp prior to the contractual collapse.
                    </p>
</article>
{/* Milestones Timeline */}
<section className="bg-surface-container-low p-8 rounded-xl">
<div className="flex justify-between items-center mb-8">
<h3 className="font-headline text-2xl italic">Case Milestones</h3>
<button className="text-sm font-bold text-primary flex items-center gap-1">View Full Log <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
</div>
<div className="space-y-6">
{/* Milestone 1 */}
<div className="flex gap-6 items-start">
<div className="flex flex-col items-center">
<div className="w-3 h-3 rounded-full bg-tertiary shadow-[0_0_12px_rgba(117,91,0,0.5)]"></div>
<div className="w-px h-16 bg-outline-variant/30 mt-2"></div>
</div>
<div>
<p className="text-xs uppercase font-bold tracking-widest text-on-surface-variant opacity-60">Upcoming • Jan 12, 2024</p>
<h4 className="font-headline text-lg font-bold mt-1">Pre-Trial Conference</h4>
<p className="text-sm text-on-surface-variant">Mandatory attendance for lead counsel and representative of Sterling Corp.</p>
</div>
</div>
{/* Milestone 2 */}
<div className="flex gap-6 items-start">
<div className="flex flex-col items-center">
<div className="w-3 h-3 rounded-full bg-outline-variant"></div>
<div className="w-px h-16 bg-outline-variant/30 mt-2"></div>
</div>
<div>
<p className="text-xs uppercase font-bold tracking-widest text-on-surface-variant opacity-60">Planned • Feb 05, 2024</p>
<h4 className="font-headline text-lg font-bold mt-1">Witness Deposition</h4>
<p className="text-sm text-on-surface-variant">Interviewing lead engineer Marcus Vane regarding asset maintenance logs.</p>
</div>
</div>
{/* Milestone 3 */}
<div className="flex gap-6 items-start">
<div className="flex flex-col items-center">
<span className="material-symbols-outlined text-on-surface-variant/40 text-lg">radio_button_unchecked</span>
</div>
<div>
<p className="text-xs uppercase font-bold tracking-widest text-on-surface-variant opacity-60">Future • March 2024</p>
<h4 className="font-headline text-lg font-bold mt-1">Final Settlement Negotiation</h4>
<p className="text-sm text-on-surface-variant">Target window for resolution before jury trial commencement.</p>
</div>
</div>
</div>
</section>
{/* File Upload UI (Dossier) */}
<section className="bg-primary text-on-primary p-8 rounded-xl overflow-hidden relative">
<div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4">
<span className="material-symbols-outlined text-[240px]">security</span>
</div>
<div className="relative z-10">
<h3 className="font-headline text-2xl mb-2 italic">Legal Dossier</h3>
<p className="text-primary-fixed-dim text-sm mb-8">Encrypted storage for confidential litigation documents.</p>
<div className="border-2 border-dashed border-on-primary-container/40 rounded-xl p-10 flex flex-col items-center justify-center bg-primary-container/20 group hover:border-tertiary-fixed transition-colors cursor-pointer">
<span className="material-symbols-outlined text-4xl mb-4 text-tertiary-fixed">cloud_upload</span>
<p className="font-headline text-xl mb-1">Drag &amp; Drop Documents</p>
<p className="text-xs text-on-primary-container">PDF, DOCX, or ZIP up to 100MB per file</p>
<button className="mt-6 px-8 py-2 bg-on-primary text-primary font-bold rounded-lg text-sm hover:bg-tertiary-fixed transition-colors">Select Files</button>
</div>
</div>
</section>
</div>
{/* Column 2: Sidebar (Assigned & Notes) */}
<div className="lg:col-span-4 space-y-8">
{/* Assigned Counsel */}
<section className="bg-surface-container-high p-6 rounded-xl">
<h3 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-6">Assigned Team</h3>
<div className="flex items-center gap-4 mb-6">
<img alt="" className="w-16 h-16 rounded-xl object-cover shadow-lg" data-alt="professional headshot of a mature lawyer with a confident expression, wearing a tailored dark navy suit in a law office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSulirIJFQhShSLWPSRyGh2jnlW3NKrzSxvVx90b2DoVTBGo5AvKGOOsHV1Shu43zNTLrrTgRUflr1xppgB6uh7BROqctrC7pyMQjR38dFVG7YdLAbed67nKKkocKRdSZLw3ZTsdkRWRVAFAejsLXmf6FBkk_3c9V8eRpqk2bou3J7OKzrbQE3kVnssrnjLEFsoqCd4pM3JYdrT3pIvPrLjh77M18sFUS3loJvFCvCEFWIkEQetXfe9PGkyvsQBCLj4KxQ4O8W2CA"/>
<div>
<h4 className="font-headline text-xl font-bold">Julian V. Thorne</h4>
<p className="text-xs text-tertiary font-bold uppercase tracking-wider">Lead Counsel</p>
</div>
</div>
<div className="space-y-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center">
<span className="material-symbols-outlined text-on-surface-variant">person</span>
</div>
<div>
<p className="text-sm font-bold">Sarah Jenkins</p>
<p className="text-[10px] uppercase opacity-60">Senior Paralegal</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center">
<span className="material-symbols-outlined text-on-surface-variant">person</span>
</div>
<div>
<p className="text-sm font-bold">David Wu</p>
<p className="text-[10px] uppercase opacity-60">Legal Researcher</p>
</div>
</div>
</div>
<button className="w-full mt-6 py-3 border border-outline-variant/30 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-surface-container-lowest transition-colors">Manage Team</button>
</section>
{/* Notes Section */}
<section className="bg-surface-container-low p-6 rounded-xl">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">Strategic Notes</h3>
<button className="material-symbols-outlined text-primary">add_circle</button>
</div>
<div className="space-y-4">
{/* Note 1 */}
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-tertiary">
<p className="text-sm leading-relaxed mb-3">Reviewing the deposition transcript from yesterday. Thorne's mention of the verbal agreement might be a key leverage point.</p>
<div className="flex justify-between items-center opacity-40">
<span className="text-[10px] font-bold">BY JULIAN T.</span>
<span className="text-[10px]">2h ago</span>
</div>
</div>
{/* Note 2 */}
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-outline-variant">
<p className="text-sm leading-relaxed mb-3">All financial records from Q3 are now verified and uploaded to the secure dossier.</p>
<div className="flex justify-between items-center opacity-40">
<span className="text-[10px] font-bold">BY SARAH J.</span>
<span className="text-[10px]">Oct 28</span>
</div>
</div>
{/* Note 3 */}
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-outline-variant">
<p className="text-sm leading-relaxed mb-3">Defendant requested a 48-hour extension on the motion response. Approved via email.</p>
<div className="flex justify-between items-center opacity-40">
<span className="text-[10px] font-bold">BY JULIAN T.</span>
<span className="text-[10px]">Oct 25</span>
</div>
</div>
</div>
</section>
</div>
</div>
</main>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#f9f9ff]/80 dark:bg-[#000615]/80 backdrop-blur-xl shadow-[0_-4px_20px_rgba(7,28,54,0.06)]">
<a className="flex flex-col items-center justify-center text-[#755b00] dark:text-[#ffdf9e] font-bold transition-all duration-300 ease-in-out" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "\'FILL\' 1" }}>dashboard</span>
<span className="font-inter text-[10px] font-medium uppercase tracking-wider mt-1">Overview</span>
</a>
<a className="flex flex-col items-center justify-center text-[#071c36]/60 dark:text-[#f9f9ff]/60 hover:text-[#0B1F3A] dark:hover:text-white transition-all duration-300 ease-in-out" href="#">
<span className="material-symbols-outlined">description</span>
<span className="font-inter text-[10px] font-medium uppercase tracking-wider mt-1">Documents</span>
</a>
<a className="flex flex-col items-center justify-center text-[#071c36]/60 dark:text-[#f9f9ff]/60 hover:text-[#0B1F3A] dark:hover:text-white transition-all duration-300 ease-in-out" href="#">
<span className="material-symbols-outlined">event_available</span>
<span className="font-inter text-[10px] font-medium uppercase tracking-wider mt-1">Milestones</span>
</a>
<a className="flex flex-col items-center justify-center text-[#071c36]/60 dark:text-[#f9f9ff]/60 hover:text-[#0B1F3A] dark:hover:text-white transition-all duration-300 ease-in-out" href="#">
<span className="material-symbols-outlined">assignment</span>
<span className="font-inter text-[10px] font-medium uppercase tracking-wider mt-1">Tasks</span>
</a>
</nav>

    </>
  );
};

export default CaseDetails;
