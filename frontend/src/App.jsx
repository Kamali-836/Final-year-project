
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MedicineReminders from './pages/MedicineReminders';
import { AuthProvider, useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import ElderlyDashboard from './pages/ElderlyDashboard';
import CaregiverDashboard from './pages/CaregiverDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Services from './pages/Services';
import BookService from './pages/BookService';
import MyBookings from './pages/MyBookings';
import CaregiverProfile from './pages/CaregiverProfile';
import ElderlyProfile from './pages/ElderlyProfile';

function ProtectedRoute({ children, allowedRole }) {
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
<Route path="/book-service" element={<BookService />} />
<Route path="/my-bookings" element={<MyBookings />} />
<Route path="/caregiver-profile" element={<CaregiverProfile />} />

<Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute allowedRole="ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route path="/services" element={<Services />} />
<Route path="/caregiver-dashboard" element={<CaregiverDashboard />} />
<Route path="/medicine-reminders" element={<MedicineReminders />} />

<Route
  path="/elderly-profile"
  element={<ElderlyProfile />}
/>
      <Route path="/" element={
        user ? (
          user.role === 'ELDERLY'
            ? <Navigate to="/elderly-dashboard" replace />
            : <Navigate to="/login" replace />
        ) : (
          <Navigate to="/login" replace />
        )
      } />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/elderly-dashboard"
        element={<ElderlyDashboard />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
