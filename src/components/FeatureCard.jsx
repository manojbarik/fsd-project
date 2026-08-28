import React from 'react';
import { UserCheck, Laptop, Clock, Award, CheckCircle2 } from 'lucide-react';

const iconMap = {
  UserCheck: UserCheck,
  Laptop: Laptop,
  Clock: Clock,
  Award: Award
};

const FeatureCard = ({ title, description, iconName }) => {
  const IconComponent = iconMap[iconName] || CheckCircle2;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm">
        <IconComponent className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;
