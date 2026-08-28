import React from 'react';
import CourseCard from './CourseCard';
import { SearchX } from 'lucide-react';
import Button from './Button';

const CourseGrid = ({ courses, onResetFilters }) => {
  if (!courses || courses.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto my-8 shadow-sm">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">No courses found</h3>
        <p className="text-slate-500 text-sm mb-6">
          We couldn't find any courses matching your search query or selected category filter.
        </p>
        {onResetFilters && (
          <Button variant="outline" size="md" onClick={onResetFilters}>
            Reset Filters & Search
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseGrid;
