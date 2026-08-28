import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../data/coursesData';
import { isCourseEnrolled, enrollCourse } from '../utils/storage';
import Button from '../components/Button';
import {
  Star,
  Clock,
  BookOpen,
  Users,
  Award,
  CheckCircle,
  ArrowLeft,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
  Check
} from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === Number(id));

  const [enrolled, setEnrolled] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);

  useEffect(() => {
    if (course) {
      setEnrolled(isCourseEnrolled(course.id));
    }
  }, [course]);

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Course Not Found</h2>
        <p className="text-slate-500 text-sm">The course you are looking for does not exist.</p>
        <Link to="/courses">
          <Button variant="primary" size="md" icon={ArrowLeft}>
            Back to All Courses
          </Button>
        </Link>
      </div>
    );
  }

  const handleEnroll = () => {
    const success = enrollCourse(course.id);
    if (success || isCourseEnrolled(course.id)) {
      setEnrolled(true);
      setJustEnrolled(true);
      setTimeout(() => {
        navigate('/my-learning');
      }, 1200);
    }
  };

  return (
    <div className="py-10 space-y-10">
      {/* Back Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-sky-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>
      </div>

      {/* Hero Header Section */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white py-12 border-y border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-sky-500/20 text-sky-300 text-xs font-semibold rounded-full border border-sky-500/30">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-white/10 text-slate-300 text-xs font-medium rounded-full">
                  Level: {course.level}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {course.title}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
                {course.description}
              </p>

              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{course.rating} Rating</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-sky-400" />
                  <span>{course.students.toLocaleString()} Enrolled Students</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>{course.lessons} Lessons</span>
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-400">
                Created by <span className="font-semibold text-white">{course.instructor}</span>
              </div>
            </div>

            {/* Right Banner / Image Preview */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-4 shadow-2xl border border-slate-700 space-y-4">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                    <PlayCircle className="w-14 h-14 text-white/90 drop-shadow-md" />
                  </div>
                </div>

                <div className="space-y-3 p-2">
                  <div className="flex items-center justify-between text-slate-900">
                    <span className="text-2xl font-extrabold text-emerald-600">FREE</span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      Full Lifetime Access
                    </span>
                  </div>

                  {justEnrolled && (
                    <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 border border-emerald-200 animate-in fade-in">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Enrolled successfully! Redirecting...</span>
                    </div>
                  )}

                  {enrolled ? (
                    <div className="space-y-2">
                      <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 border border-emerald-200">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>You are enrolled in this course!</span>
                      </div>
                      <Link to="/my-learning" className="block w-full">
                        <Button variant="primary" size="lg" fullWidth icon={GraduationCap}>
                          Go to My Learning
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      onClick={handleEnroll}
                      icon={GraduationCap}
                    >
                      Enroll Now (Free)
                    </Button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Detailed Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Skills Learned */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-sky-600" />
                Skills You Will Learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Syllabus / Lessons List */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-sky-600" />
                  Course Content & Syllabus
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {course.lessons} Total Lessons
                </span>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                {course.lessonsList && course.lessonsList.map((lesson, idx) => (
                  <div key={idx} className="p-4 bg-white hover:bg-slate-50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-800">
                      <PlayCircle className="w-4 h-4 text-sky-600 flex-shrink-0" />
                      <span>{lesson}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-normal">Lesson</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                This course includes:
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>{course.duration} of self-paced learning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>{course.lessons} downloadable lesson modules</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Interactive progress tracking</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Certificate of Completion</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
