import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const WakilSignup = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [role, setRole]         = useState('client');
  const [agreed, setAgreed]     = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('You must agree to the Terms of Privilege.');
      return;
    }

    setLoading(true);
    try {
      const res = await API.post('/auth/register', { name, email, password, role });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      const msg =
        err.response?.data?.msg ||
        err.response?.data?.message ||
        'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

<main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
<div className="absolute inset-0 z-0 pointer-events-none opacity-20">
<div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-fixed rounded-full blur-[120px]"></div>
<div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-surface-container-highest rounded-full blur-[150px]"></div>
</div>
<div className="w-full max-w-4xl grid md:grid-cols-12 gap-0 z-10 overflow-hidden rounded-xl shadow-2xl bg-surface-container-lowest">
<div className="hidden md:block md:col-span-5 relative">
<div className="absolute inset-0 bg-primary-container/80 z-10"></div>
<img className="absolute inset-0 w-full h-full object-cover" data-alt="Stately law library with classic wooden bookshelves and soft warm lighting reflecting off leather-bound legal volumes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQf9Ly7FDqi8JtoDt855JkaHxRBDWGiL00m0XO3qg6WH1L0zBdsf5eCeTg_thkogDdBVgiWn8mf1j1Wf58m0h0PNrYlLGaGkT5I7HM09V5l6xY6dsfB93Bfcr6lGzF8V0DyqUdaQfKZVTBxqc6qoWasEKxAC483i2KzYLrih1HZ4Jv9TEFZQqBenhqZmrzyigiAsmevQqnJB-gAa7xDuzc1NUM_KGsUKCF3UUi1iJkfJX0PS4OPQT_QhUdNFWY8eb2fAXNBZIIY7A"/>
<div className="absolute inset-0 z-20 p-10 flex flex-col justify-end text-white">
<p className="font-headline text-3xl leading-tight mb-4 italic">"The law is reason, free from passion."</p>
<p className="font-label text-xs uppercase tracking-[0.2em] opacity-70">— Aristotle</p>
</div>
</div>
<div className="md:col-span-7 p-8 md:p-12">
<div className="max-w-md mx-auto">

<form className="space-y-6" onSubmit={handleSignup}>
<div className="grid grid-cols-1 gap-6">
<div className="space-y-1.5">
<label className="text-xs font-label uppercase tracking-wider text-on-surface-variant/80 ml-1">Full Name</label>
<input
  className="w-full px-5 py-3.5 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface"
  placeholder="e.g., Julian Thorne, Esq."
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
/>
</div>
<div className="space-y-1.5">
<label className="text-xs font-label uppercase tracking-wider text-on-surface-variant/80 ml-1">Email Address</label>
<input
  className="w-full px-5 py-3.5 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface"
  placeholder="j.thorne@wakil.legal"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="space-y-1.5">
<label className="text-xs font-label uppercase tracking-wider text-on-surface-variant/80 ml-1">Password</label>
<input
  className="w-full px-5 py-3.5 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface"
  placeholder="••••••••"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>
</div>
<div className="space-y-1.5">
<label className="text-xs font-label uppercase tracking-wider text-on-surface-variant/80 ml-1">Confirm</label>
<input
  className="w-full px-5 py-3.5 bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface"
  placeholder="••••••••"
  type="password"
  value={confirm}
  onChange={(e) => setConfirm(e.target.value)}
  required
/>
</div>
</div>
</div>
<div className="space-y-3 pt-2">
<label className="text-xs font-label uppercase tracking-wider text-on-surface-variant/80 ml-1">Select Professional Role</label>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
{['client', 'lawyer', 'admin'].map((r) => (
  <label key={r} className="relative flex flex-col p-4 cursor-pointer rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group">
    <input
      className="sr-only peer"
      name="role"
      type="radio"
      value={r}
      checked={role === r}
      onChange={() => setRole(r)}
    />
    <div className="peer-checked:text-primary transition-colors">
      <span className="block font-headline text-lg mb-1 capitalize">{r}</span>
      <span className="block text-[10px] leading-tight text-on-surface-variant opacity-70">
        {r === 'client'  && 'Access counsel and track ongoing cases.'}
        {r === 'lawyer'  && 'Manage dossiers, clients, and billable time.'}
        {r === 'admin'   && 'Oversee firm performance and permissions.'}
      </span>
    </div>
    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100"></div>
  </label>
))}
</div>
</div>

{/* Error message */}
{error && (
  <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
    {error}
  </div>
)}

<div className="flex items-start gap-3 py-2">
<div className="flex items-center h-5">
<input
  className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
  id="terms"
  name="terms"
  type="checkbox"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
/>
</div>
<label className="text-xs font-body text-on-surface-variant leading-normal" htmlFor="terms">
  I agree to the <a className="text-tertiary font-medium hover:underline" href="#">Terms of Privilege</a> and <a className="text-tertiary font-medium hover:underline" href="#">Privacy Policy</a>.
</label>
</div>
<div className="pt-4 space-y-4">
<button
  className="w-full py-4 rounded-lg primary-gradient text-on-primary font-body font-medium tracking-wide hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
  type="submit"
  disabled={loading}
>
  {loading ? 'Creating Account…' : 'Register Profile'}
</button>
<p className="text-center font-body text-sm text-on-surface-variant">
  Already have an account?&nbsp;
  <Link className="text-[#0B1F3A] font-semibold hover:underline underline-offset-4" to="/login">Sign in</Link>
</p>
</div>
</form>
</div>
</div>
</div>
</main>
<footer className="bg-[#f9f9ff] dark:bg-[#000615] w-full py-12">
<div className="flex flex-col md:flex-row justify-between items-center px-12 gap-4 max-w-7xl mx-auto">
<p className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-[#0B1F3A] dark:text-[#d6e3ff] opacity-60">
  © 2024 Wakil Editorial Juris. All rights reserved.
</p>
<div className="flex gap-8">
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-[#0B1F3A] dark:text-[#d6e3ff] opacity-60 hover:opacity-100 transition-opacity duration-300 underline underline-offset-4" href="#">Privacy Policy</a>
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-[#0B1F3A] dark:text-[#d6e3ff] opacity-60 hover:opacity-100 transition-opacity duration-300" href="#">Terms of Service</a>
<a className="font-sans text-[0.6875rem] Inter tracking-wide uppercase text-[#0B1F3A] dark:text-[#d6e3ff] opacity-60 hover:opacity-100 transition-opacity duration-300" href="#">Legal Notice</a>
</div>
</div>
</footer>

    </>
  );
};

export default WakilSignup;
