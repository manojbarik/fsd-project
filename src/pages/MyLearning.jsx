import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEnrolledCourses, unenrollCourse, updateProgress } from '../utils/storage';
import ProgressBar from '../components/ProgressBar';
import ProgressModal from '../components/ProgressModal';
import Button from '../components/Button';
import {
  GraduationCap,
  Play,
  Trash2,
  Sliders,
  CheckCircle2,
  BookOpen,
  ArrowRight
} from 'lucide-react';

const MyLearning = () => {
  const [enrolledList, setEnrolledList] = useState([]);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const refreshEnrolled = () => {
    const data = getEnrolledCourses();
    setEnrolledList(data);
  };

  useEffect(() => {
    refreshEnrolled();
    window.addEventListener('storage', refreshEnrolled);
    return () => window.removeEventListener('storage', refreshEnrolled);
  }, []);

  const handleRemove = (courseId) => {
    if (window.confirm("Are you sure you want to remove this course from your learning dashboard?")) {
      unenrollCourse(courseId);
      refreshEnrolled();
    }
  };

  const handleOpenProgressModal = (course) => {
    setSelectedCourseForModal(course);
    setIsModalOpen(true);
  };

  const handleSelectProgress = (progressVal) => {
    if (selectedCourseForModal) {
      updateProgress(selectedCourseForModal.id, progressVal);
      refreshEnrolled();
      setIsModalOpen(false);
      setSelectedCourseForModal(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-lg space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
          <GraduationCap className="w-4 h-4" />
          <span>Student Dashboard</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          My Learning
        </h1>
        <p className="text-sky-100 text-sm sm:text-base max-w-2xl leading-relaxed">
          Track your course progress, continue learning where you left off, and update completion status.
        </p>
      </div>

      {/* Main Content */}
      {enrolledList.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto my-12 shadow-sm space-y-5">
          <div className="w-20 h-20 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <BookOpen className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900">No courses enrolled yet</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Explore our wide variety of courses and enroll to start your learning journey today!
            </p>
          </div>
          <div className="pt-2">
            <Link to="/courses">
              <Button variant="primary" size="lg" icon={ArrowRight}>
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        /* Enrolled Courses Grid */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span>Enrolled Courses</span>
              <span className="bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {enrolledList.length}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledList.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Course Image Header */}
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-slate-800 text-xs font-semibold rounded-full shadow-sm">
                    {course.category}
                  </div>
                  {course.progress === 100 && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completed</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-bold text-base text-slate-900 line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Instructor: <span className="text-slate-800 font-semibold">{course.instructor}</span>
                    </p>

                    {/* Progress Bar & Update Trigger */}
                    <div className="pt-2">
                      <ProgressBar progress={course.progress} showLabel={true} size="md" />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Link to={`/courses/${course.id}`}>
                        <Button variant="primary" size="sm" fullWidth icon={Play}>
                          Continue
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        onClick={() => handleOpenProgressModal(course)}
                        icon={Sliders}
                      >
                        Set Progress
                      </Button>
                    </div>

                    <button
                      onClick={() => handleRemove(course.id)}
                      className="w-full text-center text-xs font-medium text-rose-600 hover:text-rose-800 py-1.5 flex items-center justify-center gap-1 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove Course
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress Selection Modal */}
      <ProgressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        course={selectedCourseForModal}
        currentProgress={selectedCourseForModal ? selectedCourseForModal.progress : 0}
        onSelectProgress={handleSelectProgress}
      />
    </div>
  );
};

export default MyLearning;
