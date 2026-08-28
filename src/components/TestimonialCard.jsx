import React from 'react';
import { Quote, Star } from 'lucide-react';

const TestimonialCard = ({ name, role, message, avatar }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
          <Quote className="w-6 h-6 text-sky-200" />
        </div>
        <p className="text-slate-700 text-sm italic leading-relaxed">
          "{message}"
        </p>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
        <img
          src={avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
          alt={name}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-sky-100"
        />
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{name}</h4>
          <p className="text-slate-500 text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
