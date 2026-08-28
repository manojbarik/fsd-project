import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, BookOpen, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { isCourseEnrolled } from '../utils/storage';
import Button from './Button';

const CourseCard = ({ course }) => {
  const enrolled = isCourseEnrolled(course.id);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* Image Banner Header */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
        
        {/* Category & Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-md text-slate-800 text-xs font-semibold rounded-full shadow-sm">
            {course.category}
          </span>
          {course.badge && (
            <span className="px-2.5 py-1 bg-sky-600 text-white text-[11px] font-bold rounded-full shadow-sm">
              {course.badge}
            </span>
          )}
        </div>

        {enrolled && (
          <div className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-600 text-white text-xs font-semibold rounded-full shadow-sm flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Enrolled</span>
          </div>
        )}

        {/* Level Tag */}
        <div className="absolute bottom-3 left-3 text-white text-xs font-medium bg-slate-900/70 px-2.5 py-0.5 rounded-md backdrop-blur-sm">
          {course.level}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Rating & Students */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{course.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{course.students.toLocaleString()} students</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-sky-600 transition-colors">
            {course.title}
          </h3>

          {/* Description */}
          <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
            {course.description}
          </p>
        </div>

        {/* Course Meta Info */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>{course.lessons} Lessons</span>
            </div>
          </div>

          <div className="text-xs text-slate-500">
            Instructor: <span className="font-semibold text-slate-800">{course.instructor}</span>
          </div>

          {/* Action Button */}
          <div className="pt-1">
            <Link to={`/courses/${course.id}`} className="block w-full">
              <Button
                variant={enrolled ? "outline" : "primary"}
                size="md"
                fullWidth
                icon={ArrowRight}
              >
                {enrolled ? "View Course" : "View Course"}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
