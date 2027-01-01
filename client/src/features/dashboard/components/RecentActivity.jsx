import React from 'react';
import { Activity, Globe, Sparkles, Github, Edit2 } from 'lucide-react';

const activityIconMap = {
  publish: Globe,
  ai: Sparkles,
  github: Github,
  edit: Edit2,
};

const RecentActivity = ({ activities }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-4">
        <Activity className="w-5 h-5 text-blue-400" />
        <h3 className="text-base font-bold text-slate-100">Recent Activity Timeline</h3>
      </div>

      <div className="space-y-4">
        {activities.map((act) => {
          const Icon = activityIconMap[act.type] || Activity;
          return (
            <div key={act.id} className="flex items-start space-x-3 text-xs">
              <div className="p-2 rounded-xl bg-slate-800 text-blue-400 border border-slate-700/60 mt-0.5">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-200">{act.title}</p>
                  <span className="text-[10px] text-slate-500">{act.timestamp}</span>
                </div>
                <p className="text-slate-400">{act.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;
