import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import CourseGrid from '../components/CourseGrid';
import { courses, categories } from '../data/coursesData';
import { BookOpen } from 'lucide-react';

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Sync category changes with URL search params
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category') || 'All';
    if (categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // Filter courses dynamically based on category and search term
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All' ||
        course.category.toLowerCase() === selectedCategory.toLowerCase();

      // Search query match (checks title, instructor, description, skills)
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term) ||
        course.skills.some((skill) => skill.toLowerCase().includes(term));

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const handleReset = () => {
    setSearchTerm('');
    handleCategorySelect('All');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white shadow-lg space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
          <BookOpen className="w-4 h-4" />
          <span>Explore Catalog</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          All Online Courses
        </h1>
        <p className="text-sky-100 text-sm sm:text-base max-w-2xl leading-relaxed">
          Browse our full library of interactive courses. Filter by field or search for specific skills to begin learning today.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search by course name, instructor, or skill (e.g. React, Python)..."
          />
          <div className="text-xs font-medium text-slate-500">
            Showing <span className="font-bold text-slate-900">{filteredCourses.length}</span> of {courses.length} courses
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100">
          <FilterDropdown
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategorySelect}
          />
        </div>
      </div>

      {/* Course Grid */}
      <CourseGrid courses={filteredCourses} onResetFilters={handleReset} />
    </div>
  );
};

export default Courses;
