import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Terminal, BarChart2, Cpu, Briefcase, Award, ArrowUpRight } from 'lucide-react';

const categoryIcons = {
  "Web Development": Code,
  "Programming": Terminal,
  "Data Science": BarChart2,
  "AI & ML": Cpu,
  "Business": Briefcase,
  "Career Skills": Award
};

const CategoryCard = ({ categoryName, count = 0 }) => {
  const navigate = useNavigate();
  const IconComponent = categoryIcons[categoryName] || Code;

  const handleClick = () => {
    navigate(`/courses?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-sky-300 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors duration-200 shadow-sm">
          <IconComponent className="w-6 h-6" />
        </div>
        <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>

      <div>
        <h3 className="font-bold text-slate-900 text-base mb-1 group-hover:text-sky-600 transition-colors">
          {categoryName}
        </h3>
        <p className="text-slate-500 text-xs font-medium">
          {count > 0 ? `${count} Courses Available` : 'Explore Courses'}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;
