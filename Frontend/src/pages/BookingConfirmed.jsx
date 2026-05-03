import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const BookingConfirmed = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Destructure the data passed from SelectDateTime
  const {
    appointment,
    lawyerName  = 'Your Counsel',
    lawyerTitle = '',
    dateStr     = '',
    slot        = '',
  } = state || {};

  // Format the date for display
  const formattedDate = dateStr
    ? new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      })
    : '—';

  // Short case reference from the MongoDB _id (last 6 chars)
  const caseRef = appointment?._id
    ? `#LJ-${appointment._id.slice(-6).toUpperCase()}`
    : '#LJ-PENDING';

  return (
    <>
      <main className="min-h-screen pt-24 pb-32 px-6 md:px-12 flex items-center justify-center">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">

          {/* ── Success Messaging ── */}
          <div className="md:col-span-7 space-y-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-surface-container-lowest shadow-2xl shadow-[#071c36]/5">
              <span
                className="material-symbols-outlined text-tertiary text-5xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-5xl md:text-6xl text-primary leading-tight -tracking-[0.03em]">
                Consultation Successfully Scheduled.
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
                Your legal strategy session is confirmed. We have allocated our premium resources to ensure your case receives the focused attention it deserves.
              </p>
            </div>

            {/* Summary Card */}
            <div className="bg-surface-container-low rounded-xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full -mr-16 -mt-16"></div>
              <div className="grid grid-cols-2 gap-8 relative z-10">
                <div className="space-y-1">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">Lead Counsel</span>
                  <p className="font-headline text-xl text-primary">{lawyerName}</p>
                  {lawyerTitle && (
                    <p className="text-sm text-on-surface-variant">{lawyerTitle}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">Case Reference</span>
                  <p className="font-headline text-xl text-primary">{caseRef}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">Date</span>
                  <p className="font-headline text-xl text-primary">{formattedDate}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">Time</span>
                  <p className="font-headline text-xl text-primary">{slot || '—'}</p>
                </div>
                {appointment?.status && (
                  <div className="space-y-1 col-span-2">
                    <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">Status</span>
                    <p className="font-headline text-xl text-primary capitalize">{appointment.status}</p>
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/client-profile"
                  className="px-10 py-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-semibold tracking-wide flex items-center justify-center gap-3 hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  View in Dashboard
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
                <button
                  onClick={() => {
                    sessionStorage.removeItem('selectedLawyer');
                    navigate('/select-lawyer');
                  }}
                  className="px-8 py-4 rounded-xl border border-primary text-primary font-label font-semibold tracking-wide hover:bg-surface-container-low transition-all active:scale-[0.98]"
                >
                  Book Another
                </button>
              </div>
            </div>
          </div>

          {/* ── What's Next Sidebar ── */}
          <div className="md:col-span-5 space-y-10">
            <div className="relative">
              <div className="absolute -left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-tertiary via-outline-variant/30 to-transparent"></div>
              <div className="space-y-8 pl-4">
                <h3 className="font-headline text-2xl text-primary italic">What's next?</h3>
                <div className="space-y-10">
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary">mail</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-primary">Confirmation Email</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">A confirmation email has been sent to your registered address with the digital meeting link and calendar invite.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary">clinical_notes</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-primary">Pre-Consultation Review</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">Our legal team will reach out shortly for pre-consultation details to ensure your session is productive.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary">gavel</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-primary">Document Preparation</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">Please have any relevant contracts or evidence uploaded to your Legal Dossier 24 hours prior to the call.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Promo micro-card */}
            <div className="bg-primary-container rounded-xl p-6 text-on-primary/90 relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2 text-tertiary-fixed font-label text-[10px] font-bold tracking-[0.2em] uppercase">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  Premium Tier Exclusive
                </div>
                <p className="text-sm font-light italic">"Unlock priority 24/7 legal concierge by upgrading to our Firm Directory Unlimited plan."</p>
              </div>
              <div className="absolute bottom-0 right-0 opacity-10">
                <span className="material-symbols-outlined text-8xl -mb-8 -mr-8">account_balance</span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </>
  );
};

export default BookingConfirmed;
