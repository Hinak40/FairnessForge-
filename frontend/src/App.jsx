import React, { useState } from 'react';

import { NotificationProvider } from './context/NotificationContext';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/common/ToastContainer';
import UserProfile from './components/common/UserProfile';
import LandingPage from './components/common/LandingPage';
import Login from './components/common/Login';
import Register from './components/common/Register';
import AdminDashboard from './components/admin/AdminDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import FYPRequestForm from './components/common/FYPRequestForm';

export default function App() {
  const [view, setView] = useState(localStorage.getItem('token') ? 'dashboard' : 'home');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showProfile, setShowProfile] = useState(false);
  
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser && savedUser !== "undefined") {
      try {
        return JSON.parse(savedUser);
      } catch (err) {
        return null;
      }
    }
    return null;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setView('home');
  };

  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <NotificationProvider>
      <AppProvider>
        <ToastContainer />
        {showProfile && <UserProfile user={user} onClose={() => setShowProfile(false)} />}
        
        <div className="min-h-screen bg-[#f8fafd] text-slate-800 flex flex-col">
          
          {view === 'home' && <LandingPage setView={setView} />}
          {view === 'login' && <Login setView={setView} setToken={setToken} setUser={setUser} />}
          {view === 'register' && <Register setView={setView} />}
          
          {view === 'dashboard' && user?.role === 'admin' && (
            <AdminDashboard onLogout={handleLogout} onProfile={() => setShowProfile(true)} user={user} />
          )}
          
          {view === 'dashboard' && user?.role === 'teacher' && (
            <TeacherDashboard onLogout={handleLogout} onProfile={() => setShowProfile(true)} />
          )}
          
          {view === 'dashboard' && (user?.role === 'student' || user?.role === 'leader') && (
            <StudentDashboard onLogout={handleLogout} onProfile={() => setShowProfile(true)} />
          )}
          
          {view === "fyp-request" && (
            <FYPRequestForm setView={setView} />
          )}
        </div>
      </AppProvider>
    </NotificationProvider>
  );
}