import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Dashboard from '../features/dashboard/pages/Dashboard';
import ProfilePage from '../features/profile/pages/ProfilePage';
import PortfoliosPage from '../features/portfolio/pages/PortfoliosPage';
import EditorPage from '../features/editor/pages/EditorPage';
import ResumePage from '../features/resumeManagement/pages/ResumePage';
import AIPage from '../features/ai/pages/AIPage';
import GitHubPage from '../features/github/pages/GitHubPage';
import AnalyticsPage from '../features/analytics/pages/AnalyticsPage';
import SettingsPage from '../features/settings/pages/SettingsPage';
import NotFoundPage from '../components/common/NotFoundPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Root Path Redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Main SaaS Shell Layout */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/portfolios" element={<PortfoliosPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/ai" element={<AIPage />} />
        <Route path="/github" element={<GitHubPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
