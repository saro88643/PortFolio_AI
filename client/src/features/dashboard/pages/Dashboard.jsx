import React from 'react';
import WelcomeSection from '../components/WelcomeSection';
import StatCard from '../components/StatCard';
import PortfolioCard from '../components/PortfolioCard';
import RecentActivity from '../components/RecentActivity';
import { dashboardStats, mockPortfolios, recentActivities } from '../data/dashboardMockData';
import { FolderKanban, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <WelcomeSection />

      {/* Analytics Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {dashboardStats.map((stat, idx) => (
          <StatCard key={idx} stat={stat} />
        ))}
      </div>

      {/* Main Grid Section: Portfolios + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Portfolios (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FolderKanban className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-bold text-slate-100">My Portfolios</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/portfolios')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              View All Portfolios
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {mockPortfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}

            {/* Create New Card */}
            <div
              onClick={() => navigate('/editor')}
              className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer group transition-all duration-200"
            >
              <div className="p-3 rounded-full bg-slate-900 border border-slate-800 group-hover:border-blue-500/40 text-slate-400 group-hover:text-blue-400 transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-200 group-hover:text-blue-400">
                  Create New Portfolio
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Pick a template or start with AI assistant
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Activity Timeline (1 Col) */}
        <div className="lg:col-span-1">
          <RecentActivity activities={recentActivities} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
