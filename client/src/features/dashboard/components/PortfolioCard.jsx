import React from 'react';
import { ExternalLink, Edit3, CheckCircle2, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PortfolioCard = ({ portfolio }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 group transition-all duration-200">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span
            className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-full border ${
              portfolio.status === 'published'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
            }`}
          >
            {portfolio.status === 'published' ? 'Published' : 'Draft'}
          </span>
          <span className="text-xs text-slate-500 flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{portfolio.updatedAt}</span>
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
          {portfolio.title}
        </h3>
        <p className="text-xs text-slate-400">Template: {portfolio.templateName}</p>
      </div>

      <div className="space-y-3 border-t border-slate-800/80 pt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Completion Score</span>
          <span className="font-semibold text-slate-200">{portfolio.completionScore}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
            style={{ width: `${portfolio.completionScore}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => navigate('/editor')}
            className="flex items-center space-x-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Open Editor</span>
          </button>
          {portfolio.status === 'published' && (
            <a
              href={`#`}
              onClick={(e) => e.preventDefault()}
              className="flex items-center space-x-1 text-xs text-slate-400 hover:text-slate-200"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
