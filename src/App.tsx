import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';

import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Jobs from './pages/Jobs';
import Employers from './pages/Employers';
import Messages from './pages/Messages';
import EmployerDetail from './pages/EmployerDetail'
import { employers } from '../src/data/employers';
import ApplyJob from './pages/Apply'




export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/employers" element={<Employers />} />
              <Route path="/messages" element={<Messages />} />
              <Route
                    path="/employerdetail/:id"
                    element={<EmployerDetail employers={employers} />}
                  />
                  <Route path="/apply/:id" element={<ApplyJob />} />
             
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
