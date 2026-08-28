import React from 'react';

const ProgressBar = ({ progress = 0, showLabel = true, size = 'md' }) => {
  const percentage = Math.min(100, Math.max(0, progress));

  const heightMap = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const getProgressColor = (val) => {
    if (val === 100) return 'bg-emerald-500';
    if (val >= 50) return 'bg-sky-500';
    if (val > 0) return 'bg-amber-500';
    return 'bg-slate-300';
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-600 mb-1.5">
          <span>Progress</span>
          <span className={percentage === 100 ? 'text-emerald-600 font-bold' : 'text-sky-600'}>
            {percentage}% Complete
          </span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${heightMap[size]} border border-slate-200/60 shadow-inner`}>
        <div
          className={`h-full ${getProgressColor(percentage)} transition-all duration-500 ease-out rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
