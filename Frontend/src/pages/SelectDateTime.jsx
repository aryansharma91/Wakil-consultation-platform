import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAppointment } from '../api/appointmentService';

// ── Helpers ──────────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];
const DAY_NAMES = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

const TIME_SLOTS = [
  '09:00 AM','10:30 AM','11:30 AM',
  '01:00 PM','02:00 PM','03:30 PM','04:30 PM',
];

// Slots that are "unavailable" just for demo purposes (index-based)
const UNAVAILABLE = [5];

function buildCalendar(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return { firstDay, daysInMonth };
}

function formatDate(year, month, day) {
  // Returns a local ISO string like "2024-10-10"
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function slotToISO(dateStr, slot) {
  // dateStr = "2024-10-10", slot = "09:00 AM"
  const [time, meridiem] = slot.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return `${dateStr}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
}

// ── Component ─────────────────────────────────────────────────────────────────

const SelectDateTime = () => {
  const navigate = useNavigate();

  // Read selected lawyer from session
  const [lawyer] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('selectedLawyer')) || null;
    } catch {
      return null;
    }
  });

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedSlot, setSelectedSlot] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // If no lawyer was selected, redirect back
  useEffect(() => {
    if (!lawyer) navigate('/select-lawyer');
  }, [lawyer, navigate]);

  const { firstDay, daysInMonth } = buildCalendar(viewYear, viewMonth);
  const selectedDateStr = formatDate(viewYear, viewMonth, selectedDay);

  const prevMonth = () => {
    setViewMonth((m) => {
      if (m === 0) { setViewYear((y) => y - 1); return 11; }
      return m - 1;
    });
    setSelectedDay(1);
    setSelectedSlot(null);
  };

  const nextMonth = () => {
    setViewMonth((m) => {
      if (m === 11) { setViewYear((y) => y + 1); return 0; }
      return m + 1;
    });
    setSelectedDay(1);
    setSelectedSlot(null);
  };

  const handleConfirm = async () => {
    if (!selectedSlot) {
      setError('Please select a time slot to continue.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const isoDate = slotToISO(selectedDateStr, selectedSlot);

      // ── THE KEY API CALL ──────────────────────────────────────────────────
      // axios.post("/api/appointments", { lawyer, date }, { headers: { Authorization: `Bearer ${token}` } })
      // Token is auto-attached by the shared axios interceptor in api.js
      const appointment = await createAppointment(lawyer.id, isoDate);
      // ─────────────────────────────────────────────────────────────────────

      // Pass appointment data to the confirmation page
      navigate('/booking-confirmed', {
        state: {
          appointment,
          lawyerName: lawyer.name,
          lawyerTitle: lawyer.title,
          dateStr: selectedDateStr,
          slot: selectedSlot,
        },
      });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Failed to book appointment. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!lawyer) return null;

  // ── Render ────────────────────────────────────────────────────────────────
  const formattedSelectedDate = new Date(viewYear, viewMonth, selectedDay).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <>
      <main className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto">

        {/* Step Header */}
        <div className="mb-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-tertiary font-serif italic text-lg tracking-wide block mb-2">Scheduling</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary tracking-tight">Step 2 of 3: Choose Time</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-1 bg-primary-container rounded-full"></div>
              <div className="w-10 h-1 bg-tertiary rounded-full shadow-[0_0_8px_rgba(117,91,0,0.4)]"></div>
              <div className="w-10 h-1 bg-surface-container-high rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left: Attorney Card + Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-tertiary shadow-sm">
              <p className="text-label-sm uppercase tracking-widest text-on-surface-variant mb-4">Legal Counsel</p>
              <div className="flex items-center gap-4">
                <img
                  alt={lawyer.name}
                  className="w-16 h-16 rounded-xl object-cover"
                  src={lawyer.img}
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary">{lawyer.name}</h3>
                  <p className="text-body-md text-secondary">{lawyer.title}</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-surface-container-low">
                <div className="flex justify-between text-body-md mb-2">
                  <span className="text-on-surface-variant">Duration</span>
                  <span className="font-semibold">60 Minutes</span>
                </div>
                <div className="flex justify-between text-body-md">
                  <span className="text-on-surface-variant">Location</span>
                  <span className="font-semibold">Video Conference</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-xl">
              <div className="flex gap-3 mb-4">
                <span className="material-symbols-outlined text-tertiary">info</span>
                <h4 className="font-serif font-bold text-lg">Availability Notice</h4>
              </div>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Slots are displayed in your local time zone. Please ensure you have your preliminary documentation ready 15 minutes prior to the session.
              </p>
            </div>
          </div>

          {/* Right: Calendar + Slots */}
          <div className="lg:col-span-8 space-y-10">

            {/* Calendar */}
            <section className="bg-surface-container-lowest p-8 rounded-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-serif text-2xl font-bold">{MONTH_NAMES[viewMonth]} {viewYear}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={prevMonth}
                    className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"
                    aria-label="Previous month"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button
                    onClick={nextMonth}
                    className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"
                    aria-label="Next month"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>

              {/* Day Labels */}
              <div className="grid grid-cols-7 gap-2 text-center mb-4">
                {DAY_NAMES.map((d) => (
                  <div key={d} className="text-label-sm font-bold text-on-surface-variant">{d}</div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {/* Empty cells for offset */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {/* Day cells */}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                  const isToday =
                    day === today.getDate() &&
                    viewMonth === today.getMonth() &&
                    viewYear === today.getFullYear();
                  const isSelected = day === selectedDay;

                  return (
                    <button
                      key={day}
                      onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}
                      className={`aspect-square flex items-center justify-center font-medium rounded-lg transition-all text-sm
                        ${isSelected
                          ? 'bg-tertiary text-white font-bold shadow-lg ring-2 ring-tertiary ring-offset-2'
                          : isToday
                            ? 'bg-primary-container text-primary font-bold'
                            : 'hover:bg-surface-container-low cursor-pointer'
                        }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Time Slot Grid */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary-container">schedule</span>
                <h3 className="font-serif text-2xl font-bold">
                  Available Slots: {formattedSelectedDate}
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {TIME_SLOTS.map((slot, idx) => {
                  const unavailable = UNAVAILABLE.includes(idx);
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      disabled={unavailable}
                      onClick={() => !unavailable && setSelectedSlot(slot)}
                      className={`py-4 px-6 font-bold rounded-xl transition-all active:scale-95 border-b-2
                        ${unavailable
                          ? 'bg-surface-container-low text-on-surface-variant opacity-40 cursor-not-allowed border-transparent'
                          : active
                            ? 'bg-primary text-white shadow-xl ring-2 ring-primary ring-offset-2 border-tertiary'
                            : 'bg-surface-container-low text-primary hover:bg-surface-container-high border-transparent'
                        }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                <span className="material-symbols-outlined text-red-500">error</span>
                {error}
              </div>
            )}

            {/* CTA */}
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-end border-t border-surface-container-high">
              <button
                onClick={() => navigate('/select-lawyer')}
                className="px-8 py-4 text-primary font-bold hover:bg-surface-container-low rounded-xl transition-all"
              >
                Back to Attorney
              </button>
              <button
                id="confirm-booking-btn"
                onClick={handleConfirm}
                disabled={loading || !selectedSlot}
                className="px-10 py-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Booking…
                  </>
                ) : (
                  <>
                    Review &amp; Confirm
                    <span className="material-symbols-outlined text-tertiary">arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-[#f9f9ff]/80 dark:bg-[#071c36]/80 backdrop-blur-md flex justify-around items-center py-3 px-6 border-t border-[#f0f3ff] dark:border-[#0b1f3a]">
        <a className="flex flex-col items-center text-[#755b00] dark:text-[#C9A646] font-bold" href="#">
          <span className="material-symbols-outlined">add_task</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Book</span>
        </a>
        <a className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50" href="#">
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Schedule</span>
        </a>
        <a className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50" href="#">
          <span className="material-symbols-outlined">account_balance</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Attorneys</span>
        </a>
        <a className="flex flex-col items-center text-[#071c36]/50 dark:text-[#d6e3ff]/50" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="font-sans text-[10px] uppercase tracking-widest mt-1">Profile</span>
        </a>
      </nav>
    </>
  );
};

export default SelectDateTime;
