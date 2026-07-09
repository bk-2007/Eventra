import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';import eventraDashboard from './assets/eventra_dashboard.jpg';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import TechnicalEvents from './pages/TechnicalEvents';
import NonTechnicalEvents from './pages/NonTechnicalEvents';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Student Pages
import MyRegistrations from './pages/MyRegistrations';
import MyCertificates from './pages/MyCertificates';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import ManageStudents from './pages/admin/ManageStudents';
import GenerateCertificates from './pages/admin/GenerateCertificates';
import ManageIntegrations from './pages/admin/ManageIntegrations';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#030303] text-white relative font-sans">
      {/* Global Background Image (eventra_dashboard.jpg) */}
      <div
        className="fixed inset-0 bg-center bg-cover bg-no-repeat opacity-30 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${eventraDashboard})`,
          filter: 'brightness(0.45) contrast(1.15) saturate(1.1)',
        }}
      />
      {/* Global Dark Ambient Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#030303] via-[#030303]/60 to-[#030303] z-0 pointer-events-none" />

      <Navbar />
      <main className="flex-grow relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Main Layout containing Header/Footer */}
          <Route path="/" element={<Layout />}>
            {/* Public routes */}
            <Route index element={<Home />} />
            <Route path="events/technical" element={<TechnicalEvents />} />
            <Route path="events/non-technical" element={<NonTechnicalEvents />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />

            {/* Student Protected routes */}
            <Route
              path="student/registrations"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <MyRegistrations />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/certificates"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <MyCertificates />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/profile"
              element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Admin Protected routes */}
            <Route
              path="admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/events"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/students"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageStudents />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/certificates"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <GenerateCertificates />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/integrations"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageIntegrations />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
