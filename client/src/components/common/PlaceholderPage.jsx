import React from 'react';
import { Construction, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PlaceholderPage = ({ title, description, targetPhase, icon: Icon, features = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
            {Icon ? <Icon className="w-8 h-8" /> : <Construction className="w-8 h-8" />}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-100">{title}</h1>
            <p className="text-xs text-slate-400 mt-1">{description}</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
          Planned for {targetPhase}
        </span>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300">Upcoming Features in this Module:</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6 flex justify-between items-center">
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-xs text-slate-500">Day 02 Placeholder Module</span>
      </div>
    </div>
  );
};

export default PlaceholderPage;
