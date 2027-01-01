import React from 'react';
import { FolderKanban, Globe, GitBranch, Eye } from 'lucide-react';

const iconMap = {
  FolderKanban,
  Globe,
  GitBranch,
  Eye,
};

const StatCard = ({ stat }) => {
  const Icon = iconMap[stat.iconName] || FolderKanban;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-slate-700 transition-all duration-200">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400">{stat.title}</span>
        <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 text-blue-400">
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <div className="text-2xl font-bold text-white">{stat.value}</div>
        <p className="text-xs text-slate-400 font-medium">{stat.change}</p>
      </div>
    </div>
  );
};

export default StatCard;
