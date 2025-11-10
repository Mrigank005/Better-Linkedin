import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import TopNavigation from '@/components/layout/TopNavigation';
import HomePage from '@/pages/HomePage';
import JobsPage from '@/pages/JobsPage';
import MyNetworkPage from '@/pages/MyNetworkPage';
import GamesPage from '@/pages/GamesPage';
import ProfilePage from '@/pages/ProfilePage';
import NotificationsPage from '@/pages/NotificationsPage';
import MessagingPage from '@/pages/MessagingPage';
import SearchResultsPage from '@/pages/SearchResultsPage';
import CompanyPage from '@/pages/CompanyPage';
import SettingsPage from '@/pages/SettingsPage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <TopNavigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/mynetwork" element={<MyNetworkPage />} />
            <Route path="/messaging" element={<MessagingPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/company/:id" element={<CompanyPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
