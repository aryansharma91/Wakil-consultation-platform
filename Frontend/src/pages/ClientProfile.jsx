import React from 'react';

const ClientProfile = () => {
  return (
    <>

{/* TopAppBar */}

<main className="pt-32 pb-20 px-6 md:px-12 max-w-screen-2xl mx-auto">
{/* Profile Hero Header */}
<section className="mb-12 relative">
<div className="flex flex-col md:flex-row items-end gap-8 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
<div className="relative -mt-20 group">
<div className="w-40 h-40 rounded-xl overflow-hidden shadow-2xl border-4 border-surface-container-lowest">
<img className="w-full h-full object-cover" data-alt="Portrait of Alexander Vance, a distinguished businessman in a tailored charcoal suit, looking confident" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuo-rwC_yXHLl4MHaT9p_ESQ8VQQgfQRkqtA06_CS3K3_t3gN3WZhCOBRBe5cZsdAjqzbxo4rCvhxUaXZ7QoMjj7RpE9N3uXDOVR7kMlH59j_f0sMqwFt74tUJe0vQ-nzs9p8PJg3QI8ytXjqn9oWRO5R01HOcREGKuUAcltBi67ww5LlIYFtQgKszMkRci6mgVGxAfPHZcVn3pQkT-S1m7orG7OyNYcb0erOX9F1xIc5iqLfAp5yZ7088uGc02kyqkRY2do19BLM"/>
</div>
<div className="absolute -bottom-3 -right-3 premium-gradient text-on-primary px-4 py-1 rounded-lg text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg border border-tertiary-container/30">
                        Premium Tier
                    </div>
</div>
<div className="flex-grow">
<h1 className="font-headline text-5xl font-bold tracking-tight text-primary mb-2">Alexander Vance</h1>
<div className="flex flex-wrap gap-4 text-on-surface-variant text-sm">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">location_on</span> Manhattan, New York</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">verified_user</span> Client ID: LJ-99203</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">calendar_today</span> Member since Oct 2021</span>
</div>
</div>
<div className="flex gap-3">
<button className="bg-surface-container-high text-primary px-6 py-2.5 rounded-xl font-medium hover:bg-surface-container-highest transition-colors">Edit Dossier</button>
<button className="premium-gradient text-on-primary px-6 py-2.5 rounded-xl font-medium shadow-md transition-transform active:scale-95">Book Consultation</button>
</div>
</div>
</section>
{/* Main Content Grid */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-10">
{/* Sidebar Info (Left) */}
<div className="md:col-span-4 space-y-10">
{/* Personal Information */}
<article>
<h2 className="font-headline text-2xl font-semibold mb-6 text-primary flex items-center gap-2">
                        Personal Information
                    </h2>
<div className="bg-surface-container-low p-6 rounded-xl space-y-6">
<div className="space-y-1">
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Primary Email</p>
<p className="font-medium text-on-surface">a.vance@vancestrategies.com</p>
</div>
<div className="space-y-1">
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Contact Phone</p>
<p className="font-medium text-on-surface">+1 (212) 555-0198</p>
</div>
<div className="space-y-1">
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Residential Address</p>
<p className="font-medium text-on-surface">725 Park Avenue, Penthouse B<br/>New York, NY 10021</p>
</div>
<div className="pt-4 border-t border-outline-variant/20 flex gap-4">
<span className="material-symbols-outlined text-tertiary">workspace_premium</span>
<p className="text-xs text-on-surface-variant leading-relaxed italic">Priority concierge support enabled for this account.</p>
</div>
</div>
</article>
{/* Upcoming Appointments */}
<article>
<h2 className="font-headline text-2xl font-semibold mb-6 text-primary">Next Session</h2>
<div className="bg-surface-container-lowest border border-outline-variant/10 p-6 rounded-xl shadow-sm relative overflow-hidden">
<div className="absolute top-0 right-0 w-16 h-16 bg-tertiary-container/10 rounded-bl-full flex items-center justify-center pl-4 pb-4">
<span className="material-symbols-outlined text-tertiary">event</span>
</div>
<div className="mb-4">
<p className="text-3xl font-newsreader font-bold text-primary">Dec 14</p>
<p className="text-sm text-on-surface-variant">Thursday • 10:30 AM EST</p>
</div>
<div className="space-y-3">
<div className="flex items-center gap-3">
<img className="w-8 h-8 rounded-full object-cover" data-alt="Portrait of a senior male attorney with grey hair and glasses, representing expertise" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA83vqEaGpzQpg5L4OP6nU3G5a7tB1jF4yssdK2hVVl7ojB46ybN5gCbWKQggsiChnk55s4Wwfndu1n2VR_i2Mindl1apYQV1Yf3LospQTL7ikuuTLMIC8Eglu8Pc6NqD22cpNzUET5lmFRjbCXZkRw97XmFq2VJJURjPNHZh2PRg7gHCnjoH9y1K5IC42kj9JEFMpJgDaYycxHpeqmfl-nsmPdnarpQHCEmQddcRXEIwXuyYnHnskTg1gBFfhfm7kB2WUyQXdoH5g"/>
<div className="text-xs">
<p className="font-bold text-on-surface">Senior Counsel Marcus Thorne</p>
<p className="text-on-surface-variant">Asset Restructuring</p>
</div>
</div>
</div>
</div>
</article>
</div>
{/* Content Area (Right) */}
<div className="md:col-span-8 space-y-12">
{/* Active Cases */}
<section>
<div className="flex justify-between items-baseline mb-6">
<h2 className="font-headline text-2xl font-semibold text-primary">Active Cases</h2>
<a className="text-xs font-bold text-tertiary uppercase tracking-wider hover:underline" href="#">View Archive</a>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
{/* Case Card 1 */}
<div className="group bg-surface-container-lowest border border-outline-variant/10 p-5 rounded-xl hover:shadow-md transition-all">
<div className="flex justify-between items-start mb-4">
<span className="bg-tertiary-container/20 text-on-tertiary-fixed-variant text-[10px] font-bold px-2 py-1 rounded">M&amp;A</span>
<span className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> IN PROGRESS
                                </span>
</div>
<h3 className="font-headline text-lg font-bold text-primary mb-1">Vance Strategies Acquisition</h3>
<p className="text-xs text-on-surface-variant mb-4">Docket: #2024-MA-0091</p>
<div className="flex items-center justify-between">
<div className="flex -space-x-2">
<img className="w-6 h-6 rounded-full border-2 border-surface-container-lowest object-cover" data-alt="Female corporate lawyer headshot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3nGwUQ5Lu5fERg50OawOeyOUwbCQHtM7mWAhQims8unjgtdgd0qVbEaV8Qt1k4a7aRVMe-2Pq2iWPS5HAJFg7EXRHUFkhH2ijbxv9YXf_64pgrcRW2K7GWjv6kPVDeZFqjYFk-gtH71cXfn7JaZ9A-xqTDD8CTGRZ_WKMcAYbW1r1Oea2ks1kn3TRNgtr5PpwZzekCWLlLcQg8VY41zGUu9O9BBPMfE12gKV4tKHOIFBGv8MREI3bJ0IKGCQWBk1QqMbPLn7E9GY"/>
<img className="w-6 h-6 rounded-full border-2 border-surface-container-lowest object-cover" data-alt="Male associate attorney headshot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZcOBVN-XEs-QdytDB4WNxjARBCAVMIAtDwteGQGGEmGj0VrV7Kn2aREzyWFWXBO1_TW7SccuVfpDMns0EV7E1vD2GXQCInxFnijAwXPHe3V8bkOP0AvrSaG1wHx0yQt79LZD4gIaa011-ypmA1DCM64qONZMO4QzsJZq9c7xEeQfCBCTYvXgyWWBlWkCgNfWovskk3yCyMq0E7Hqgcc3pwxIVFD6NCVZjW6s4LD7fmdCe8w39zRdbQJCC0zFbEebDX-6z1h2IvUE"/>
</div>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">arrow_forward</span>
</div>
</div>
{/* Case Card 2 */}
<div className="group bg-surface-container-lowest border border-outline-variant/10 p-5 rounded-xl hover:shadow-md transition-all">
<div className="flex justify-between items-start mb-4">
<span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-1 rounded">PRIVATE</span>
<span className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant">
<span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> REVIEW
                                </span>
</div>
<h3 className="font-headline text-lg font-bold text-primary mb-1">Estate Planning &amp; Trust</h3>
<p className="text-xs text-on-surface-variant mb-4">Docket: #2023-EP-4412</p>
<div className="flex items-center justify-between">
<div className="flex -space-x-2">
<img className="w-6 h-6 rounded-full border-2 border-surface-container-lowest object-cover" data-alt="Senior male attorney headshot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr688HnUj7FkHV_8SAMhIMhBvUdu1zD4CaXAdxuwBNArtVVyavAe7RBKsf8j51nb5Qda-3MZx8myMVEmwgp_gzq0UMoQyTraUgZ6fcPMwHIikdhAUBAPmAYBOxXPZmUkngrJnUljMO9mCgiTzVXO7mrBqczpgpx9qE0PcDI0XFX8Tuo3BDpm-NkEzC55M_NQiu4dQBQqExEmUwXdYPLG8AojKJxwl9D1iZJ0V1X1AZGjmKK8rGPp1Wn0YqADMMPniXWJ7wDKTgNqY"/>
</div>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">arrow_forward</span>
</div>
</div>
</div>
</section>
{/* Documents / Dossier */}
<section>
<h2 className="font-headline text-2xl font-semibold mb-6 text-primary flex items-center justify-between">
                        Case Dossier
                        <button className="material-symbols-outlined text-on-surface-variant hover:text-primary">upload_file</button>
</h2>
<div className="space-y-3">
{/* File 1 */}
<div className="flex items-center justify-between p-4 bg-surface rounded-xl hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-4">
<div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">description</span>
</div>
<div>
<p className="text-sm font-bold text-on-surface">Amended Purchase Agreement.pdf</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Uploaded Dec 08 • 2.4 MB</p>
</div>
</div>
<div className="flex gap-2">
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">download</span></button>
</div>
</div>
{/* File 2 */}
<div className="flex items-center justify-between p-4 bg-surface rounded-xl hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-4">
<div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">contract</span>
</div>
<div>
<p className="text-sm font-bold text-on-surface">NDA_Vance_Ventures.docx</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Uploaded Nov 22 • 840 KB</p>
</div>
</div>
<div className="flex gap-2">
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">download</span></button>
</div>
</div>
{/* File 3 */}
<div className="flex items-center justify-between p-4 bg-surface rounded-xl hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-4">
<div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">inventory_2</span>
</div>
<div>
<p className="text-sm font-bold text-on-surface">Trust_Beneficiary_List.xlsx</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Uploaded Nov 15 • 1.2 MB</p>
</div>
</div>
<div className="flex gap-2">
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">download</span></button>
</div>
</div>
</div>
</section>
</div>
</div>
</main>
{/* Footer */}
<footer className="w-full py-12 bg-slate-100 dark:bg-slate-900 mt-20">
<div className="flex flex-col md:flex-row justify-between items-center px-12 gap-6 w-full mt-auto">
<span className="font-newsreader font-bold text-slate-800 dark:text-slate-200 text-xl">Lex Juris</span>
<div className="flex gap-8">
<a className="font-inter text-xs text-slate-500 dark:text-slate-500 hover:underline" href="#">Terms of Service</a>
<a className="font-inter text-xs text-slate-500 dark:text-slate-500 hover:underline" href="#">Privacy Policy</a>
<a className="font-inter text-xs text-slate-500 dark:text-slate-500 hover:underline" href="#">Support</a>
</div>
<p className="font-inter text-xs text-slate-600 dark:text-slate-400">© 2024 Lex Juris Management. All Rights Reserved.</p>
</div>
</footer>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center py-3 px-4 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-lg z-50 rounded-t-xl border-t border-slate-200/20 dark:border-slate-800/20 shadow-2xl">
<a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 transition-transform scale-98" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span className="font-inter text-[11px] uppercase tracking-widest mt-1">Dashboard</span>
</a>
<a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 transition-transform scale-98" href="#">
<span className="material-symbols-outlined">folder_shared</span>
<span className="font-inter text-[11px] uppercase tracking-widest mt-1">Cases</span>
</a>
<a className="flex flex-col items-center justify-center bg-slate-200 dark:bg-slate-800 text-[#0B1F3A] dark:text-white rounded-xl px-6 py-2 transition-transform scale-98" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "\'FILL\' 1" }}>group</span>
<span className="font-inter text-[11px] uppercase tracking-widest mt-1">Clients</span>
</a>
<a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 transition-transform scale-98" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-inter text-[11px] uppercase tracking-widest mt-1">Profile</span>
</a>
</nav>

    </>
  );
};

export default ClientProfile;
