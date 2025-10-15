import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import API from './api';

// Import all pages and components
import Header from './components/Header';
import Footer from './components/Footer';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import LearnSkills from './pages/LearnSkills';
import FindJob from './pages/FindJob';
import MentorAI from './pages/MentorAI';
import SellProducts from './pages/SellProducts';
import FinancialHelp from './pages/FinancialHelp';
import UserStatus from './pages/UserStatus';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Orders from './pages/Orders';
import MyCourses from './pages/MyCourses';

function App() {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // PERMANENT FIX #1: Set the auth header for the API client immediately on page load
          API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const response = await API.get('/api/auth/profile');
          setUser(response.data);
        } catch (error) {
          logout(); // If the token is invalid, log the user out
        }
      }
      setLoading(false);
    };
    checkLoggedIn();
  }, []);

  const login = (userData, token) => {
    // PERMANENT FIX #2: Save token and set header immediately on login
    localStorage.setItem('token', token);
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userData);
  };

  const logout = () => {
    // PERMANENT FIX #3: Clear token and header immediately on logout
    localStorage.removeItem('token');
    delete API.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'kn' : 'en');
  };

  const handleUpdateProfile = (updatedUserData) => {
    setUser(updatedUserData);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8fafc' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        {user && <Header user={user} language={language} onLanguageToggle={toggleLanguage} onLogout={logout} />}
        
        <main className={user ? 'main-with-header' : 'main-full'}>
          <Routes>
            <Route path="/signin" element={!user ? <SignIn onLogin={login} /> : <Navigate to="/dashboard" />} />
            <Route path="/signup" element={!user ? <SignUp onLogin={login} /> : <Navigate to="/dashboard" />} />
            
            <Route path="/dashboard" element={user ? <Dashboard user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/learn-skills" element={user ? <LearnSkills user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/my-courses" element={user ? <MyCourses user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/find-job" element={user ? <FindJob user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/mentor-ai" element={user ? <MentorAI user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/sell-products" element={user ? <SellProducts user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/financial-help" element={user ? <FinancialHelp user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/user-status" element={user ? <UserStatus user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/orders" element={user ? <Orders user={user} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/profile" element={user ? <Profile user={user} onUpdateProfile={handleUpdateProfile} language={language} /> : <Navigate to="/signin" />} />
            <Route path="/settings" element={user ? <Settings user={user} language={language} /> : <Navigate to="/signin" />} />

            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/signin"} />} />
          </Routes>
        </main>
        
        {!user && <Footer />}
      </div>
    </Router>
  );
}

export default App;