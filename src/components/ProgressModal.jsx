import React from 'react';
import { X, CheckCircle, Trophy } from 'lucide-react';
import Button from './Button';

const options = [0, 25, 50, 75, 100];

const ProgressModal = ({ isOpen, onClose, course, currentProgress, onSelectProgress }) => {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
            <Trophy className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Update Learning Progress</h3>
          <p className="text-xs text-slate-500 font-medium">
            Course: <span className="text-slate-800 font-semibold">{course.title}</span>
          </p>
        </div>

        {/* Progress Selection Buttons */}
        <div className="space-y-2.5">
          {options.map((val) => {
            const isSelected = Number(currentProgress) === val;
            return (
              <button
                key={val}
                onClick={() => onSelectProgress(val)}
                className={`w-full px-4 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between transition-all border ${
                  isSelected
                    ? 'bg-sky-50 border-sky-500 text-sky-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <span>{val}% Completed</span>
                {isSelected && <CheckCircle className="w-5 h-5 text-sky-600" />}
              </button>
            );
          })}
        </div>

        <div className="pt-2">
          <Button variant="outline" size="md" fullWidth onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProgressModal;
