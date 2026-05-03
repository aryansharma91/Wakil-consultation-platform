import React from 'react';

const ContactUsWithMap = () => {
  return (
    <>

{/* TopAppBar */}

<main className="pt-24 pb-20">
{/* Hero Section */}
<section className="px-8 pt-16 pb-12 max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
<div className="md:col-span-8">
<h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-primary leading-none mb-6">
                    Secure your <span className="italic text-tertiary">legacy</span> with us.
                </h1>
<p className="text-xl md:text-2xl text-on-surface-variant font-light max-w-2xl leading-relaxed">
                    Expert legal counsel is just a conversation away. Reach out to schedule a private consultation with our senior partners.
                </p>
</div>
<div className="md:col-span-4 flex md:justify-end">
<div className="bg-tertiary-container/10 p-6 rounded-xl border-l-4 border-tertiary">
<span className="text-xs font-label uppercase tracking-widest text-on-tertiary-fixed-variant block mb-2 font-bold">Response Time</span>
<p className="text-on-surface font-medium">Standard response within 4 business hours for new inquiries.</p>
</div>
</div>
</div>
</section>
{/* Main Content Area */}
<section className="px-8 max-w-7xl mx-auto mt-12">
<div className="grid grid-cols-1 md:grid-cols-3 gap-12">
{/* Inquiry Form */}
<div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm border border-outline-variant/10">
<div className="mb-10">
<h2 className="text-3xl font-headline font-bold text-primary mb-2">Initiate Inquiry</h2>
<p className="text-on-surface-variant">Fields marked with an asterisk are required for proper file indexing.</p>
</div>
<form className="space-y-8">
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="space-y-2">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold">Full Name *</label>
<input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all font-body text-on-surface" placeholder="Johnathan Doe" type="text"/>
</div>
<div className="space-y-2">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold">Email Address *</label>
<input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all font-body text-on-surface" placeholder="j.doe@example.com" type="email"/>
</div>
</div>
<div className="space-y-2">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold">Nature of Inquiry</label>
<div className="flex flex-wrap gap-3">
<button className="px-4 py-2 rounded-full border border-outline-variant text-sm hover:bg-primary hover:text-white transition-all" type="button">Corporate Law</button>
<button className="px-4 py-2 rounded-full border border-primary bg-primary text-white text-sm" type="button">Litigation</button>
<button className="px-4 py-2 rounded-full border border-outline-variant text-sm hover:bg-primary hover:text-white transition-all" type="button">Real Estate</button>
<button className="px-4 py-2 rounded-full border border-outline-variant text-sm hover:bg-primary hover:text-white transition-all" type="button">Estate Planning</button>
</div>
</div>
<div className="space-y-2">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold">Detailed Message *</label>
<textarea className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all font-body text-on-surface" placeholder="Briefly describe your legal requirements..." rows="5"></textarea>
</div>
<button className="premium-gradient text-white px-10 py-4 rounded-lg font-headline font-bold text-lg flex items-center gap-3 group transition-transform active:scale-95" type="submit">
                        Submit Formal Inquiry
                        <span className="material-symbols-outlined transition-transform group-hover:translate-x-1" data-icon="arrow_forward">arrow_forward</span>
</button>
</form>
</div>
{/* Our Headquarters Section */}
<div className="md:col-span-1 space-y-6">
<div className="bg-primary-container text-white rounded-xl overflow-hidden shadow-2xl flex flex-col h-full">
{/* Map Component */}
<div className="h-[350px] relative w-full overflow-hidden">
<img alt="Wakil Chambers Location" className="w-full h-full object-cover grayscale brightness-[0.4] contrast-125" data-alt="Stylized professional map showing midtown Manhattan with a dark navy theme and a single prominent gold pin at 1221 Avenue of the Americas" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ9Tv5P6fv4mpwZtZx-hRAVSZ8523PYcKVfy5V0TqXA3oLWx_D6d1fg3-90HQuJwGHbNTvdAEXIdd8enFAKyWyW1zNsrjTKkgkS1zUOWvtUollEaUWCIo6uoK444Xd8Kg0Ual7COuPqf2VeFbtPbKYKNWBXsI9A4VbPzkVtdaSDDfZ5oDQhQDXCpLTMcQ3Ccps675AhxwjxpkXIS51EW8n8guyOjAjUp9vjT9K3X3bbGYnnlBMO1yZvq61QnDm_SKjz8Ql0ojoVgs"/>
<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
<div className="bg-white/10 backdrop-blur-sm p-4 rounded-full border border-white/20">
<span className="material-symbols-outlined text-4xl text-[#C9A646]" style={{ fontVariationSettings: "\'FILL\' 1" }}>location_on</span>
</div>
</div>
</div>
{/* Details Overlay/Content */}
<div className="p-8 space-y-8 flex-grow">
<div>
<h3 className="text-2xl font-headline font-bold mb-6 text-surface-variant">Our Headquarters</h3>
<div className="space-y-6">
<div className="flex gap-4">
<span className="material-symbols-outlined text-tertiary-fixed" data-icon="location_on">location_on</span>
<div>
<p className="font-bold text-lg leading-tight">Wakil Chambers</p>
<p className="text-on-primary-container text-sm">1221 Avenue of the Americas<br/>Floor 42, New York, NY 10020</p>
</div>
</div>
<div className="flex gap-4">
<span className="material-symbols-outlined text-tertiary-fixed" data-icon="call">call</span>
<div>
<p className="font-bold text-lg">+1 (212) 555-0198</p>
<p className="text-on-primary-container text-sm">Mon - Fri, 9am - 6pm EST</p>
</div>
</div>
<div className="flex gap-4">
<span className="material-symbols-outlined text-tertiary-fixed" data-icon="mail">mail</span>
<div>
<p className="font-bold text-lg">counsel@wakil.legal</p>
<p className="text-on-primary-container text-sm">Direct Clerk Inbox</p>
</div>
</div>
</div>
</div>
<div className="pt-6">
<a className="gold-accent text-[#000615] w-full py-4 rounded-lg font-headline font-bold flex items-center justify-center gap-3 hover:brightness-110 transition-all shadow-lg active:scale-95" href="#">
                                Get Directions
                                <span className="material-symbols-outlined text-xl" data-icon="directions">directions</span>
</a>
</div>
</div>
</div>
</div>
</div>
</section>
{/* Social Presence Section */}
<section className="px-8 max-w-7xl mx-auto mt-24">
<div className="bg-surface-container rounded-3xl p-12 text-center border border-outline-variant/10">
<h3 className="text-4xl font-headline font-bold text-primary mb-4">Connect Professionally</h3>
<p className="text-on-surface-variant max-w-xl mx-auto mb-10">Join our network of elite legal professionals and stay informed on global jurisdictional developments.</p>
<div className="flex justify-center gap-6">
<a className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white hover:bg-tertiary transition-colors shadow-lg" href="#">
<span className="material-symbols-outlined text-2xl" data-icon="share">share</span>
</a>
<a className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white hover:bg-tertiary transition-colors shadow-lg" href="#">
<span className="material-symbols-outlined text-2xl" data-icon="public">public</span>
</a>
<a className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white hover:bg-tertiary transition-colors shadow-lg" href="#">
<span className="material-symbols-outlined text-2xl" data-icon="brand_awareness">brand_awareness</span>
</a>
</div>
</div>
</section>
</main>
{/* Footer */}
<footer className="bg-[#000615] dark:bg-[#00030a] w-full py-12 px-8 mt-auto text-[#d6e3ff]">
<div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto items-start">
<div className="col-span-1">
<span className="text-2xl font-headline font-bold italic text-[#755b00]">Wakil</span>
<p className="mt-4 text-slate-400 font-body text-sm leading-relaxed">
                A multi-disciplinary law firm dedicated to the preservation of corporate ethics and individual rights since 1994.
            </p>
</div>
<div className="flex flex-col gap-3">
<h4 className="font-headline text-white font-bold mb-2">Practice Areas</h4>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Corporate Governance</a>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Intellectual Property</a>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Private Equity</a>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Family Law</a>
</div>
<div className="flex flex-col gap-3">
<h4 className="font-headline text-white font-bold mb-2">Legal Information</h4>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Privacy Policy</a>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Terms of Service</a>
<a className="font-label text-xs uppercase tracking-widest text-[#755b00]" href="#">Attorney Advertising</a>
<a className="font-label text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Disclosures</a>
</div>
<div className="flex flex-col gap-3">
<h4 className="font-headline text-white font-bold mb-2">Stay Informed</h4>
<p className="text-xs text-slate-400 mb-2">Subscribe to our monthly brief.</p>
<div className="flex gap-2">
<input className="bg-primary-container border-none rounded-lg p-2 text-xs w-full" placeholder="Email" type="text"/>
<button className="bg-tertiary px-4 rounded-lg text-white material-symbols-outlined" data-icon="send">send</button>
</div>
</div>
</div>
<div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center">
<p className="font-label text-xs uppercase tracking-widest text-slate-400">© 2024 Wakil Legal Management. All Rights Reserved.</p>
</div>
</footer>

    </>
  );
};

export default ContactUsWithMap;
