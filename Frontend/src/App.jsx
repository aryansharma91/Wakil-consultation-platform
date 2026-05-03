import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import PracticeAreas   from './pages/PracticeAreas';
import WakilSignup     from './pages/WakilSignup';
import ClientProfile   from './pages/ClientProfile';
import WakilLogin      from './pages/WakilLogin';
import OurLawyers      from './pages/OurLawyers';
import BlogList        from './pages/BlogList';
import BlogDetail      from './pages/BlogDetail';
import CaseDetails     from './pages/CaseDetails';
import SelectLawyer    from './pages/SelectLawyer';
import SelectDateTime  from './pages/SelectDateTime';
import BookingConfirmed from './pages/BookingConfirmed';
import LawyerManagement from './pages/LawyerManagement';
import AdminDashboard  from './pages/AdminDashboard';
import ContactUs       from './pages/ContactUs';
import ContactUsWithMap from './pages/ContactUsWithMap';
import AboutWakil      from './pages/AboutWakil';
import MyCases         from './pages/MyCases';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <Routes>

          {/* ── Auth pages ── */}
          <Route path="/login"  element={<WakilLogin />} />
          <Route path="/signup" element={<WakilSignup />} />

          {/* ── PUBLIC pages — no login required ── */}
          <Route path="/"               element={<PracticeAreas />} />
          <Route path="/practice-areas" element={<PracticeAreas />} />
          <Route path="/lawyers"        element={<OurLawyers />} />
          <Route path="/blogs"          element={<BlogList />} />
          <Route path="/blog/:id"        element={<BlogDetail />} />
          <Route path="/contact"        element={<ContactUs />} />
          <Route path="/contact-map"    element={<ContactUsWithMap />} />
          <Route path="/about"          element={<AboutWakil />} />

          {/* ── PROTECTED pages — login required ── */}
          <Route path="/client-profile"   element={<ProtectedRoute><ClientProfile /></ProtectedRoute>} />
          <Route path="/my-cases"         element={<ProtectedRoute><MyCases /></ProtectedRoute>} />
          <Route path="/case-details"     element={<ProtectedRoute><CaseDetails /></ProtectedRoute>} />
          <Route path="/select-lawyer"    element={<ProtectedRoute><SelectLawyer /></ProtectedRoute>} />
          <Route path="/schedule"         element={<ProtectedRoute><SelectDateTime /></ProtectedRoute>} />
          <Route path="/booking-confirmed" element={<ProtectedRoute><BookingConfirmed /></ProtectedRoute>} />
          <Route path="/admin/dashboard"  element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/lawyers"    element={<ProtectedRoute requiredRole="admin"><LawyerManagement /></ProtectedRoute>} />

          {/* ── Fallback ── */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
