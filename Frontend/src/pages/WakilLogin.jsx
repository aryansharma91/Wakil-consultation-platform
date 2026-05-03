import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const WakilLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });

      // Store token & user via AuthContext (which persists to localStorage)
      login(res.data.token, res.data.user);

      // Redirect back to the page they tried to visit, or home
      const destination = location.state?.from?.pathname || '/';
      navigate(destination, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.msg ||
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Login failed. Please check your credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

{/* Top Navigation Anchor (Manual Filter: Login page = Minimal Shell) */}

<main className="flex-grow flex items-center justify-center px-6 py-24 relative overflow-hidden">
{/* Background Artistic Element */}
<div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-surface-container-low rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
<div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>
<div className="w-full max-w-md z-10">
{/* Header Section */}
<div className="text-center mb-10">
<h1 className="font-headline text-4xl md:text-5xl text-primary tracking-tight mb-3">Sign In to Your Dossier</h1>
<p className="text-on-surface-variant font-body text-sm tracking-wide">Enter your credentials to access the Wakil legal suite.</p>
</div>
{/* Login Card */}
<div className="bg-surface-container-lowest editorial-shadow rounded-xl p-8 md:p-10">
{/* Role Selection (Segmented Control) */}
<div className="mb-8">
<label className="block text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant mb-4 text-center">Select your perspective</label>
<div className="flex p-1 bg-surface-container-low rounded-lg">
<button className="flex-1 py-2 text-xs font-medium rounded-md bg-surface-container-lowest text-primary shadow-sm transition-all duration-300">Client</button>
<button className="flex-1 py-2 text-xs font-medium text-on-surface-variant hover:text-primary transition-all duration-300">Lawyer</button>
<button className="flex-1 py-2 text-xs font-medium text-on-surface-variant hover:text-primary transition-all duration-300">Admin</button>
</div>
</div>
{/* Form */}
<form className="space-y-6" onSubmit={handleLogin}>
<div className="space-y-2">
<label className="block text-[0.6875rem] font-semibold uppercase tracking-wider text-on-surface-variant" htmlFor="email">Email Address</label>
<div className="relative">
<input
                className="w-full px-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 text-sm placeholder:text-outline/50"
                id="email"
                placeholder="attorney@wakil.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between items-center">
<label className="block text-[0.6875rem] font-semibold uppercase tracking-wider text-on-surface-variant" htmlFor="password">Password</label>
<a className="text-[0.6875rem] font-medium text-tertiary hover:opacity-80 transition-opacity" href="#">Forgot Password?</a>
</div>
<div className="relative">
<input
                className="w-full px-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 text-sm placeholder:text-outline/50"
                id="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
</div>
</div>
{error && (
  <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
    {error}
  </div>
)}
<div className="pt-2">
<button
  className="w-full premium-gradient text-on-primary py-4 rounded-lg font-medium tracking-wide flex items-center justify-center gap-2 group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
  type="submit"
  disabled={loading}
>
<span>{loading ? 'Signing in…' : 'Access Platform'}</span>
{!loading && <span className="material-symbols-outlined text-tertiary-fixed text-lg" data-icon="arrow_forward">arrow_forward</span>}
</button>
</div>
</form>
<div className="mt-8 text-center">
<p className="text-xs text-on-surface-variant">
                        Don't have an account? 
                        <Link className="text-primary font-semibold hover:underline underline-offset-4 decoration-tertiary transition-all" to="/signup">Sign up</Link>
</p>
</div>
</div>
{/* Trust Badge / Editorial Element */}
<div className="mt-12 flex flex-col items-center gap-4 opacity-40">
<div className="h-px w-12 bg-outline-variant"></div>
<div className="flex gap-8">
<span className="material-symbols-outlined text-xl" data-icon="verified_user">verified_user</span>
<span className="material-symbols-outlined text-xl" data-icon="lock">lock</span>
<span className="material-symbols-outlined text-xl" data-icon="account_balance">account_balance</span>
</div>
<p className="font-label text-[0.625rem] uppercase tracking-[0.2em] text-center">Enterprise Grade Jurisprudence</p>
</div>
</div>
</main>
{/* Footer */}
<footer className="w-full py-12 bg-[#f9f9ff] dark:bg-[#000615]">
<div className="flex flex-col md:flex-row justify-between items-center px-12 gap-4 max-w-7xl mx-auto">
<p className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-on-primary-container opacity-60">© 2024 Wakil Editorial Juris. All rights reserved.</p>
<div className="flex gap-8">
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-on-primary-container opacity-60 hover:opacity-100 transition-opacity duration-300" href="#">Privacy Policy</a>
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-on-primary-container opacity-60 hover:opacity-100 transition-opacity duration-300" href="#">Terms of Service</a>
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-on-primary-container opacity-60 hover:opacity-100 transition-opacity duration-300" href="#">Legal Notice</a>
</div>
</div>
</footer>
{/* Decorative Image (Asymmetric Placement) */}
<div className="fixed bottom-12 right-12 hidden lg:block w-64 h-80 rounded-xl overflow-hidden editorial-shadow -rotate-3 z-0">
<img className="w-full h-full object-cover grayscale contrast-125 opacity-20" data-alt="close-up of a vintage leather-bound legal journal on a dark mahogany desk with warm atmospheric side lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL8K8_CuCmNfxUbRMIHLiDw9Kx9ICQE8MT8GWipcYQbo8MeH-hx6L1Rm8XnkHiE39ilwKFFOH5tZRge6DKfYj9MaItEdQxlkjiHVOaOUAdOSXmCPc8GFJEaL9EOnHr8A2lC0EctObuJcpfe6mB5PdzgoKGQ1aqYMX5kU7yJRdITFALY8B2Mf2ka8OuViisQU0i5BbjlRXc5A0j32NA38LM_RcsaxSzvPkF7aBov4avrWdRbXxa3Dd6Ayw-urM6q-Gfqs5cjPLs7mI"/>
</div>

    </>
  );
};

export default WakilLogin;
