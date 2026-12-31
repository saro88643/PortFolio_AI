import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import api from '../services/api';
import { API_ROUTES } from '../constants/apiRoutes';

const InitialLandingPage = () => {
  const [healthStatus, setHealthStatus] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    const fetchHealthStatus = async () => {
      try {
        const response = await api.get(API_ROUTES.HEALTH);
        setHealthStatus({ loading: false, data: response.data, error: null });
      } catch (err) {
        setHealthStatus({
          loading: false,
          data: null,
          error: err.response?.data?.message || 'Unable to connect to Express Backend server.',
        });
      }
    };
    fetchHealthStatus();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              ProFolio AI
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              AI-Powered Professional Portfolio Builder & Editor
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Day 01 Foundation
          </span>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-3">
            Frontend-Backend Connectivity Status
          </h2>
          {healthStatus.loading ? (
            <div className="flex items-center space-x-3 text-slate-400">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Pinging Backend API (`/api/v1/health`)...</span>
            </div>
          ) : healthStatus.error ? (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm">
              <p className="font-semibold">Connection Error:</p>
              <p className="mt-1">{healthStatus.error}</p>
            </div>
          ) : (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-sm space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-bold">{healthStatus.data.message}</span>
              </div>
              <div className="text-xs text-slate-400 grid grid-cols-2 gap-2 mt-2 font-mono">
                <div>Status: <span className="text-slate-200">{healthStatus.data.data.status}</span></div>
                <div>Environment: <span className="text-slate-200">{healthStatus.data.data.environment}</span></div>
                <div>Uptime: <span className="text-slate-200">{Math.round(healthStatus.data.data.uptime)}s</span></div>
                <div>Timestamp: <span className="text-slate-200">{new Date(healthStatus.data.data.timestamp).toLocaleTimeString()}</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<InitialLandingPage />} />
    </Routes>
  );
};

export default AppRoutes;
