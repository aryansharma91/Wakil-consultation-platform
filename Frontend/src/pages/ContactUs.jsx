import React from 'react';

const ContactUs = () => {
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
{/* Main Content Area: Bento Grid Layout */}
<section className="px-8 max-w-7xl mx-auto mt-12">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/* Contact Form Card */}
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
{/* Info & Map Sidebar */}
<div className="space-y-6">
{/* Office Information */}
<div className="bg-primary-container text-white rounded-xl p-8 shadow-xl">
<h3 className="text-2xl font-headline font-bold mb-8 text-surface-variant">The Registry</h3>
<div className="space-y-8">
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
<div className="mt-12 pt-8 border-t border-outline-variant/20">
<p className="text-xs font-label uppercase tracking-widest text-on-primary-container mb-4">Connect Professionally</p>
<div className="flex gap-4">
<a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-tertiary transition-colors" href="#">
<span className="material-symbols-outlined text-lg" data-icon="share">share</span>
</a>
<a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-tertiary transition-colors" href="#">
<span className="material-symbols-outlined text-lg" data-icon="public">public</span>
</a>
<a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-tertiary transition-colors" href="#">
<span className="material-symbols-outlined text-lg" data-icon="brand_awareness">brand_awareness</span>
</a>
</div>
</div>
</div>
{/* Map Placeholder */}
<div className="bg-surface-container-low rounded-xl overflow-hidden h-[300px] relative group border border-outline-variant/30">
<img alt="Office Location" className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" data-alt="stylized map showing urban city grid with minimalist dark navy and gold markers for legal district" data-location="New York" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ9Tv5P6fv4mpwZtZx-hRAVSZ8523PYcKVfy5V0TqXA3oLWx_D6d1fg3-90HQuJwGHbNTvdAEXIdd8enFAKyWyW1zNsrjTKkgkS1zUOWvtUollEaUWCIo6uoK444Xd8Kg0Ual7COuPqf2VeFbtPbKYKNWBXsI9A4VbPzkVtdaSDDfZ5oDQhQDXCpLTMcQ3Ccps675AhxwjxpkXIS51EW8n8guyOjAjUp9vjT9K3X3bbGYnnlBMO1yZvq61QnDm_SKjz8Ql0ojoVgs"/>
<div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors"></div>
<div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg">
<p className="text-xs font-bold text-primary flex items-center gap-2">
<span className="material-symbols-outlined text-sm" data-icon="distance" data-weight="fill">distance</span>
                                View in High Resolution Map
                            </p>
</div>
</div>
</div>
</div>
</section>
{/* Global Presence Section (Asymmetric Editorial Element) */}
<section className="px-8 max-w-7xl mx-auto mt-24">
<div className="relative py-20 overflow-hidden rounded-3xl bg-surface-container">
<div className="absolute top-0 right-0 w-1/3 h-full bg-tertiary opacity-5 translate-x-12 -skew-x-12"></div>
<div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-12">
<div>
<h3 className="text-4xl font-headline font-bold text-primary mb-6">Our presence is <span className="italic">global</span>, our focus is <span className="italic">individual</span>.</h3>
<p className="text-on-surface-variant leading-relaxed mb-8">
                            While headquartered in the heart of the financial district, Wakil maintains strategic partnerships across London, Dubai, and Singapore to facilitate cross-border transactions and international arbitration.
                        </p>
<div className="flex gap-12">
<div>
<p className="text-3xl font-headline font-bold text-tertiary">14</p>
<p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant">Global Jurisdictions</p>
</div>
<div>
<p className="text-3xl font-headline font-bold text-tertiary">200+</p>
<p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant">Active Litigations</p>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="bg-white p-6 rounded-xl shadow-sm transform hover:-translate-y-1 transition-transform">
<p className="font-headline font-bold">New York</p>
<p className="text-xs text-on-surface-variant">Principal Office</p>
</div>
<div className="bg-white p-6 rounded-xl shadow-sm transform translate-y-8 hover:-translate-y-1 transition-transform">
<p className="font-headline font-bold">London</p>
<p className="text-xs text-on-surface-variant">EU Arbitration</p>
</div>
<div className="bg-white p-6 rounded-xl shadow-sm transform -translate-y-4 hover:-translate-y-1 transition-transform">
<p className="font-headline font-bold">Singapore</p>
<p className="text-xs text-on-surface-variant">APAC Relations</p>
</div>
<div className="bg-white p-6 rounded-xl shadow-sm transform translate-y-4 hover:-translate-y-1 transition-transform">
<p className="font-headline font-bold">Dubai</p>
<p className="text-xs text-on-surface-variant">ME Markets</p>
</div>
</div>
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

export default ContactUs;
