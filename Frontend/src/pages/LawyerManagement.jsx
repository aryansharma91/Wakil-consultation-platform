import React from 'react';

const LawyerManagement = () => {
  return (
    <>

{/* TopAppBar */}

<div className="flex pt-20">
{/* NavigationDrawer (Sidebar) */}
<aside className="hidden md:flex flex-col h-[calc(100vh-80px)] w-72 fixed left-0 bg-[#f0f3ff] dark:bg-[#0b1f3a] py-6 overflow-y-auto">
<div className="px-6 mb-10 flex items-center gap-4">
<div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-container-highest border-2 border-white shadow-sm">
<img className="w-full h-full object-cover" data-alt="professional portrait of a middle-aged male executive in a sharp navy suit looking confident against a neutral office background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiWmtB8b9NAyaXmhWfzOqzxab81Na9Mo7xepCUmxsHaVtReskR0_DwzuWsFuXiy4npfRTwnL53_Mog484ed_FWga11L4UhxmAhPiiIFtyN_yRZtuBk9I3nDQwsTCoztEk4lPwVgB41AduqVWGeh_nRwdb8xNyxUNz_Vd4d6pS5GIAXWfbfMDybZZtrY7t_aRCM3wUmwsgOl_iszr1RntEuR2ll0AtwkaY2b2jMNSzAgVhzjr8qGduKfyrsAVcJRzyzJuM9rqhn6Aw"/>
</div>
<div>
<p className="font-headline font-bold text-[#0B1F3A] dark:text-[#d6e3ff]">Chief Justice Admin</p>
<p className="text-xs font-medium text-[#0B1F3A]/60 dark:text-[#d6e3ff]/60">Senior Partner</p>
</div>
</div>
<nav className="flex-1 space-y-1">
<a className="flex items-center gap-4 px-6 py-3 text-[#0B1F3A]/70 dark:text-[#d6e3ff]/70 hover:bg-white/50 dark:hover:bg-[#000615]/50 transition-all" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span className="text-sm font-body">Dashboard</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 bg-white dark:bg-[#000615] text-[#0B1F3A] dark:text-white rounded-r-lg font-semibold shadow-sm" href="#">
<span className="material-symbols-outlined">account_balance</span>
<span className="text-sm font-body">Counsel Management</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#0B1F3A]/70 dark:text-[#d6e3ff]/70 hover:bg-white/50 dark:hover:bg-[#000615]/50 transition-all" href="#">
<span className="material-symbols-outlined">folder_shared</span>
<span className="text-sm font-body">Active Cases</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#0B1F3A]/70 dark:text-[#d6e3ff]/70 hover:bg-white/50 dark:hover:bg-[#000615]/50 transition-all" href="#">
<span className="material-symbols-outlined">history_edu</span>
<span className="text-sm font-body">Legal Archives</span>
</a>
</nav>
<div className="px-6 mt-auto">
<div className="bg-surface-container-highest/30 rounded-xl p-4 border border-white/20">
<p className="text-[10px] uppercase tracking-widest font-bold text-tertiary mb-2">System Status</p>
<div className="flex items-center gap-2">
<div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_rgba(201,166,70,0.6)]"></div>
<span className="text-xs font-medium">Verified Encrypted</span>
</div>
</div>
</div>
</aside>
{/* Main Content Area */}
<main className="flex-1 md:ml-72 min-h-screen px-8 py-10 lg:px-12">
{/* Breadcrumbs & Header */}
<div className="mb-10">
<div className="flex items-center gap-2 text-label-sm text-on-surface-variant/60 mb-2">
<span>Directory</span>
<span className="material-symbols-outlined text-xs">chevron_right</span>
<span className="text-primary font-medium">Counsel Registry</span>
</div>
<div className="flex justify-between items-end">
<div>
<h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-primary">The Counsel Directory</h1>
<p className="text-on-surface-variant mt-2 max-w-lg">Manage and monitor the specialized performance of the firm's elite legal representatives.</p>
</div>
<div className="flex gap-3">
<button className="bg-surface-container-high px-4 py-2 rounded-lg text-primary text-sm font-medium flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
<span className="material-symbols-outlined text-[18px]">filter_list</span>
                            Filter
                        </button>
<button className="bg-surface-container-high px-4 py-2 rounded-lg text-primary text-sm font-medium flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
<span className="material-symbols-outlined text-[18px]">ios_share</span>
                            Export
                        </button>
</div>
</div>
</div>
{/* Dashboard Stats Summary */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
<div className="bg-surface-container-lowest p-6 rounded-xl border-b-2 border-tertiary/20 flex items-center justify-between">
<div>
<p className="text-label-sm text-on-surface-variant uppercase tracking-widest font-semibold">Total Counsel</p>
<p className="text-3xl font-headline font-bold text-primary mt-1">42</p>
</div>
<div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span className="material-symbols-outlined">groups</span>
</div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border-b-2 border-tertiary/20 flex items-center justify-between">
<div>
<p className="text-label-sm text-on-surface-variant uppercase tracking-widest font-semibold">Active Trials</p>
<p className="text-3xl font-headline font-bold text-primary mt-1">118</p>
</div>
<div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span className="material-symbols-outlined">balance</span>
</div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border-b-2 border-tertiary/20 flex items-center justify-between">
<div>
<p className="text-label-sm text-on-surface-variant uppercase tracking-widest font-semibold">Firm Seniority</p>
<p className="text-3xl font-headline font-bold text-primary mt-1">14.2 yr</p>
</div>
<div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span className="material-symbols-outlined">military_tech</span>
</div>
</div>
</div>
{/* Counsel List */}
<div className="space-y-4">
{/* Counsel Row 1 */}
<div className="group flex flex-col md:flex-row items-center gap-6 p-6 bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-300 rounded-xl relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
<div className="flex items-center gap-6 flex-1 min-w-0">
<div className="relative">
<div className="w-16 h-16 rounded-xl overflow-hidden shadow-md">
<img className="w-full h-full object-cover" data-alt="professional corporate headshot of a female lawyer with glasses and a black blazer, bright studio lighting, confident expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbVuZ5PMFkEjNa8Ad3fuIhuJvpZ6A3Dzbvd3YkDsO_MNTCdT5h70Io3ked-qg4N0_Nh-TJuwDD82Ow2pP-C-3DWUJKvc2IB12Y2GLkeL5wfraq-rRTTQ0yVp2peaQ37JZHXzLPbbff73EMG1m8qOn1IU77wU7jASv9fmqj2XRdMjRF2kiheq-xzzSZhjCTHEZKLFi6tl9eeBQotpMqHuJ48GNnwaWiy-cZCZI-36bKAKkUiCUKWR77DuDcXKUxm21kT2DHk-V3D_Y"/>
</div>
<div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
<div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
</div>
</div>
<div className="min-w-0">
<h3 className="text-xl font-headline font-bold text-primary truncate">Julianne Sterling, JD</h3>
<div className="flex items-center gap-3 mt-1">
<span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary-container text-on-primary-container">Corporate Law</span>
<span className="text-xs text-on-surface-variant font-medium">M&amp;A Strategy</span>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-8 md:gap-12">
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Status</span>
<span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mt-1">Active</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Active Cases</span>
<span className="text-sm font-bold text-primary mt-1">24</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Seniority</span>
<span className="text-sm font-bold text-primary mt-1">12 Years</span>
</div>
<div className="flex items-center gap-2">
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">visibility</span>
</button>
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>
</div>
{/* Counsel Row 2 */}
<div className="group flex flex-col md:flex-row items-center gap-6 p-6 bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-300 rounded-xl relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
<div className="flex items-center gap-6 flex-1 min-w-0">
<div className="relative">
<div className="w-16 h-16 rounded-xl overflow-hidden shadow-md">
<img className="w-full h-full object-cover" data-alt="portrait of a male attorney in a grey suit, warm lighting, professional bookshelf background, smiling slightly" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOsDJmTtDd6CCX_FyvKbZR7vUb9CVtF5AmD8lnnZn6d7J7cz_kADbPm4KwbEhZN27QFAMyi5lvTVFbq_q8pul1ria7SnLfh9M8r5d4V2n590ZSYXknTuRnq1v4N4mRMwlAw7zdmDTEyzM4yAdd7QHzEFAAfIFzjbD81hyOv0SMdRzmfg-diGNIMCmB-WgUES2VVIxcFIZy3n2nDR6Zc-bR_uJaILzBJYg6zEbNB2KyQN3NzYCPMYaYZdWIdKZrNo3Qs-0YGquAue8"/>
</div>
<div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
<div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
</div>
</div>
<div className="min-w-0">
<h3 className="text-xl font-headline font-bold text-primary truncate">Marcus Vane, LLM</h3>
<div className="flex items-center gap-3 mt-1">
<span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary-container text-on-primary-container">Criminal Litigation</span>
<span className="text-xs text-on-surface-variant font-medium">White Collar</span>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-8 md:gap-12">
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Status</span>
<span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mt-1">Active</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Active Cases</span>
<span className="text-sm font-bold text-primary mt-1">18</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Seniority</span>
<span className="text-sm font-bold text-primary mt-1">8 Years</span>
</div>
<div className="flex items-center gap-2">
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">visibility</span>
</button>
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>
</div>
{/* Counsel Row 3 */}
<div className="group flex flex-col md:flex-row items-center gap-6 p-6 bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-300 rounded-xl relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
<div className="flex items-center gap-6 flex-1 min-w-0">
<div className="relative">
<div className="w-16 h-16 rounded-xl overflow-hidden shadow-md grayscale opacity-80">
<img className="w-full h-full object-cover" data-alt="professional woman in a navy blazer, soft lighting, calm and neutral expression, high-end office setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3UA8pTfTTi3AWtVySd4nA0udb8aH0SP_7M4rnK5GbSDX4BZ_ClNEcfYl4bCK89zhIE-aajLyHHhLPPiAPqcp5B9bYV3JthBADIb-SVGzuVm35uwdjn9-tOnlyzZfLC1YVjz41-NDfZqX-SE30NthH0dYTRfcwK2718pYxRrtHdsb6lBah7bY0FYXq2VHJUEXhlyIWzlDfehokjtlNoB_w80uRORZEOvUQWj0Te0Rcp950Z4IqsM4CdXucJR7sZU8AJXdh9hDN8VE"/>
</div>
<div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
<div className="w-3 h-3 bg-on-surface-variant/30 rounded-full"></div>
</div>
</div>
<div className="min-w-0">
<h3 className="text-xl font-headline font-bold text-primary/60 truncate italic">Eleanor Thorne, JD</h3>
<div className="flex items-center gap-3 mt-1">
<span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-surface-container-high text-on-surface-variant">Intellectual Property</span>
<span className="text-xs text-on-surface-variant/60 font-medium">Patent Law</span>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-8 md:gap-12">
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Status</span>
<span className="text-sm font-semibold text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full mt-1">On Leave</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Active Cases</span>
<span className="text-sm font-bold text-primary/40 mt-1">0</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Seniority</span>
<span className="text-sm font-bold text-primary/40 mt-1">15 Years</span>
</div>
<div className="flex items-center gap-2">
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant/40">
<span className="material-symbols-outlined text-[20px]">visibility</span>
</button>
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant/40">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>
</div>
{/* Counsel Row 4 */}
<div className="group flex flex-col md:flex-row items-center gap-6 p-6 bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-300 rounded-xl relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
<div className="flex items-center gap-6 flex-1 min-w-0">
<div className="relative">
<div className="w-16 h-16 rounded-xl overflow-hidden shadow-md">
<img className="w-full h-full object-cover" data-alt="portrait of a senior male lawyer with silver hair, dark suit, serious and authoritative look, soft daylight lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw_tB7zout-bgtgBINYEbN8HNznwHOnvC3cQKxtd7p0KSGFcWlpHdImIEHU3C5nMyRwW1d7hbt-fs-2sUH2LYRZMeDDQxrkVFoiFrauMw6Q-yIdOu5rjzMA4ntoKyiq5H74D5nQFJ8ozw5JftF1okpUAzmuztVCPDnKz1FDDaqcbXhqH5zBRTHEz9NSoge2CXW2OBfzLX3C8Xps7oioJHjT4IuVXoKZO8NIRfQnFcUHdf6yg-hpPY4f9RSSMtEbuToMceaZbSoonU"/>
</div>
<div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
<div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
</div>
</div>
<div className="min-w-0">
<h3 className="text-xl font-headline font-bold text-primary truncate">Nathaniel Drake, ScD</h3>
<div className="flex items-center gap-3 mt-1">
<span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary-container text-on-primary-container">International Law</span>
<span className="text-xs text-on-surface-variant font-medium">Diplomatic Immunity</span>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-8 md:gap-12">
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Status</span>
<span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mt-1">Active</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Active Cases</span>
<span className="text-sm font-bold text-primary mt-1">31</span>
</div>
<div className="flex flex-col">
<span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">Seniority</span>
<span className="text-sm font-bold text-primary mt-1">22 Years</span>
</div>
<div className="flex items-center gap-2">
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">visibility</span>
</button>
<button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>
</div>
</div>
{/* Pagination/Footer Area */}
<div className="mt-12 flex items-center justify-between">
<p className="text-sm text-on-surface-variant font-medium">Showing 4 of 42 senior counsel members</p>
<div className="flex gap-2">
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-high text-primary hover:bg-surface-container-highest transition-all disabled:opacity-40">
<span className="material-symbols-outlined">chevron_left</span>
</button>
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-lowest border border-surface-container-high hover:bg-surface-container-low transition-all">2</button>
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-lowest border border-surface-container-high hover:bg-surface-container-low transition-all">3</button>
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-high text-primary hover:bg-surface-container-highest transition-all">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</main>
</div>
{/* BottomNavBar (Mobile only) */}
<nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 pt-2 bg-[#f9f9ff]/90 dark:bg-[#000615]/90 backdrop-blur-lg border-t border-[#071c36]/10 z-50 shadow-[0_-4px_20px_rgba(7,28,54,0.06)]">
<div className="flex flex-col items-center justify-center text-[#0B1F3A]/50 dark:text-[#d6e3ff]/50 p-2">
<span className="material-symbols-outlined">home</span>
<span className="font-inter text-[10px] uppercase tracking-widest mt-1">Home</span>
</div>
<div className="flex flex-col items-center justify-center text-[#0B1F3A]/50 dark:text-[#d6e3ff]/50 p-2">
<span className="material-symbols-outlined">search</span>
<span className="font-inter text-[10px] uppercase tracking-widest mt-1">Search</span>
</div>
<div className="flex flex-col items-center justify-center bg-[#d6e3ff] dark:bg-[#0b1f3a] text-[#0B1F3A] dark:text-white rounded-xl p-2">
<span className="material-symbols-outlined">description</span>
<span className="font-inter text-[10px] uppercase tracking-widest mt-1">Registry</span>
</div>
<div className="flex flex-col items-center justify-center text-[#0B1F3A]/50 dark:text-[#d6e3ff]/50 p-2">
<span className="material-symbols-outlined">notifications</span>
<span className="font-inter text-[10px] uppercase tracking-widest mt-1">Alerts</span>
</div>
</nav>

    </>
  );
};

export default LawyerManagement;
