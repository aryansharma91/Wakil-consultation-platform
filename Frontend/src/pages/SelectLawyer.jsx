import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

// Fallback avatar for lawyers without a profile image
const FALLBACK_IMG = 'https://ui-avatars.com/api/?background=0B1F3A&color=fff&size=200&name=';

const SelectLawyer = () => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(null);
  const [lawyers, setLawyers]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  // Fetch real lawyers from the backend
  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const res = await API.get('/users/lawyers');
        setLawyers(res.data);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to load lawyers. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchLawyers();
  }, []);

  const handleSelect = (lawyer) => {
    setSelectedId(lawyer._id);
    // Persist selected lawyer for the next booking step
    sessionStorage.setItem('selectedLawyer', JSON.stringify({
      id:    lawyer._id,
      name:  lawyer.name,
      title: lawyer.specialization || 'Legal Counsel',
      img:   lawyer.img || `${FALLBACK_IMG}${encodeURIComponent(lawyer.name)}`,
    }));
    setTimeout(() => navigate('/schedule'), 300);
  };

  const isSelected = (id) => selectedId === id;

  return (
    <>
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        {/* Booking Header & Progress Tracker */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="label-sm font-semibold tracking-[0.2em] text-tertiary uppercase mb-2 block">Step 1 of 3</span>
              <h2 className="display-lg serif-auth font-bold text-primary leading-tight -tracking-tight">Select Counsel</h2>
              <p className="body-md text-on-surface-variant max-w-xl mt-4">
                Choose an expert legal professional tailored to your case requirements. Our senior partners and associates offer decades of combined jurisdictional experience.
              </p>
            </div>
            {/* Progress Indicator */}
            <div className="flex items-center gap-4 py-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-tertiary shadow-[0_0_8px_rgba(117,91,0,0.5)]"></div>
                <div className="h-[2px] w-12 bg-outline-variant/30"></div>
                <div className="w-3 h-3 rounded-full bg-outline-variant/40"></div>
                <div className="h-[2px] w-12 bg-outline-variant/30"></div>
                <div className="w-3 h-3 rounded-full bg-outline-variant/40"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="material-symbols-outlined animate-spin text-4xl text-tertiary">progress_activity</span>
            <p className="text-on-surface-variant font-medium">Loading available lawyers…</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="material-symbols-outlined text-4xl text-red-400">error_outline</span>
            <p className="text-red-600 font-medium max-w-sm">{error}</p>
            <button
              onClick={() => { setError(null); setLoading(true); }}
              className="px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && lawyers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant opacity-40">person_off</span>
            <h3 className="text-xl font-bold text-primary">No Lawyers Available</h3>
            <p className="text-on-surface-variant text-sm max-w-xs">
              There are currently no registered lawyers. Please check back later.
            </p>
          </div>
        )}

        {/* Lawyers Grid */}
        {!loading && !error && lawyers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lawyers.map((lawyer, idx) => {
              const avatarUrl = lawyer.img || `${FALLBACK_IMG}${encodeURIComponent(lawyer.name)}`;
              const isLarge   = idx === 0;

              if (isLarge) {
                return (
                  <div
                    key={lawyer._id}
                    onClick={() => handleSelect(lawyer)}
                    className={`lg:col-span-2 group relative bg-surface-container-lowest overflow-hidden flex flex-col md:flex-row shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer
                      ${isSelected(lawyer._id) ? 'ring-2 ring-tertiary' : ''}`}
                  >
                    <div className="md:w-1/2 h-80 md:h-auto overflow-hidden">
                      <img
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                        src={avatarUrl}
                        alt={lawyer.name}
                        onError={(e) => { e.target.src = `${FALLBACK_IMG}${encodeURIComponent(lawyer.name)}`; }}
                      />
                    </div>
                    <div className="md:w-1/2 p-10 flex flex-col justify-between bg-surface-container-low/30">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-fixed-variant text-[10px] font-bold tracking-widest uppercase rounded">
                            Senior Partner
                          </span>
                        </div>
                        <h3 className="serif-auth text-3xl font-bold text-primary mt-6">{lawyer.name}</h3>
                        <p className="text-tertiary font-medium tracking-wide text-sm mt-1">
                          {lawyer.specialization || 'Legal Counsel'}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4 text-on-surface-variant">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">work_history</span>
                            <span className="text-xs">{lawyer.email}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleSelect(lawyer); }}
                          className="w-full py-4 cta-gradient text-white font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 transition-transform active:scale-95"
                        >
                          {isSelected(lawyer._id) ? 'Selected ✓' : 'Select Counsel'}
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={lawyer._id}
                  onClick={() => handleSelect(lawyer)}
                  className={`bg-surface-container-lowest p-1 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 flex flex-col cursor-pointer
                    ${isSelected(lawyer._id) ? 'ring-2 ring-tertiary' : ''}`}
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      src={avatarUrl}
                      alt={lawyer.name}
                      onError={(e) => { e.target.src = `${FALLBACK_IMG}${encodeURIComponent(lawyer.name)}`; }}
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-2 py-1 bg-primary text-white text-[9px] font-bold tracking-widest uppercase">Associate</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="serif-auth text-xl font-bold text-primary">{lawyer.name}</h3>
                      <p className="text-tertiary font-medium tracking-wide text-xs mt-1">
                        {lawyer.specialization || 'Legal Counsel'}
                      </p>
                      <div className="flex gap-4 mt-3 text-on-surface-variant">
                        <span className="label-sm font-medium text-xs">{lawyer.email}</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-outline-variant/10">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleSelect(lawyer); }}
                        className={`w-full py-3 font-bold tracking-widest text-[10px] uppercase transition-all active:scale-95
                          ${isSelected(lawyer._id)
                            ? 'bg-tertiary text-white'
                            : 'border border-primary text-primary hover:bg-primary hover:text-white'}`}
                      >
                        {isSelected(lawyer._id) ? 'Selected ✓' : 'View Profile & Select'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="mt-16 flex items-center justify-between border-t border-outline-variant/20 pt-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-lg">west</span>
            Back
          </button>
          <p className="label-sm text-on-surface-variant italic">
            Refine by: <span className="font-bold text-primary ml-1 cursor-pointer underline">Specialization</span>, <span className="font-bold text-primary ml-1 cursor-pointer underline">Availability</span>
          </p>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-[#f9f9ff]/80 dark:bg-[#071c36]/80 backdrop-blur-md flex justify-around items-center py-3 px-6 border-t border-[#f0f3ff] dark:border-[#0b1f3a]">
        <div className="flex flex-col items-center text-[#755b00] dark:text-[#C9A646] font-bold">
          <span className="material-symbols-outlined">add_task</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Book</span>
        </div>
        <div className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50">
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Schedule</span>
        </div>
        <div className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50">
          <span className="material-symbols-outlined">account_balance</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Attorneys</span>
        </div>
        <div className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50">
          <span className="material-symbols-outlined">person</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Profile</span>
        </div>
      </nav>
    </>
  );
};

export default SelectLawyer;
