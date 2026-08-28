import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import CourseCard from '../components/CourseCard';
import CategoryCard from '../components/CategoryCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { courses, categories, featuresList, statisticsList, testimonialsList } from '../data/coursesData';
import { Target, CheckCircle2, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

const Home = () => {
  const popularCourses = courses.slice(0, 3);

  // Filter out "All" from category cards list
  const categoryNames = categories.filter(cat => cat !== 'All');

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* Hero Section */}
      <Hero />

      {/* Mission Statement Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold">
                <Target className="w-4 h-4 text-sky-400" />
                <span>Our Mission</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Empowering Every Learner, Everywhere.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                To make quality education simple, accessible and engaging for every learner. We break down complex concepts into actionable, bite-sized lessons.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: "Quality Education", desc: "Curated curriculum designed by experts." },
                { title: "Practical Skills", desc: "Real projects and hands-on practice." },
                { title: "Career Growth", desc: "Gain industry-ready confidence." }
              ].map((pillar, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                  <CheckCircle2 className="w-6 h-6 text-sky-400" />
                  <h4 className="font-bold text-sm text-white">{pillar.title}</h4>
                  <p className="text-xs text-slate-300">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              Top Rated Programs
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Popular Courses
            </h2>
          </div>
          <Link to="/courses">
            <Button variant="outline" size="md" icon={ArrowRight}>
              Explore All Courses
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {popularCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Learning Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            Explore Fields
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Learning Categories
          </h2>
          <p className="text-slate-600 text-sm">
            Discover tailored career tracks and skill areas to jumpstart your career.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryNames.map((catName) => {
            const courseCount = courses.filter(c => c.category === catName).length;
            return <CategoryCard key={catName} categoryName={catName} count={courseCount} />;
          })}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Why Choose EduLearn?
          </h2>
          <p className="text-slate-600 text-sm">
            We provide everything you need to transition from beginner to intermediate practitioner smoothly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresList.map((feature, idx) => (
            <FeatureCard
              key={idx}
              title={feature.title}
              description={feature.description}
              iconName={feature.iconName}
            />
          ))}
        </div>
      </section>

      {/* Student Statistics Section */}
      <section className="bg-sky-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statisticsList.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">{stat.number}</div>
                <div className="text-xs sm:text-sm font-medium text-sky-100 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            What Our Students Say
          </h2>
          <p className="text-slate-600 text-sm">
            Hear from thousands of satisfied students building their future with EduLearn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsList.map((item, idx) => (
            <TestimonialCard
              key={idx}
              name={item.name}
              role={item.role}
              message={item.message}
              avatar={item.avatar}
            />
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-sky-600 via-indigo-600 to-sky-700 rounded-3xl p-8 sm:p-14 text-center text-white shadow-xl space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-sky-100 text-sm sm:text-base leading-relaxed">
              Join over 10,000+ students already mastering new skills. Browse our free interactive courses today.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses">
                <Button variant="secondary" size="lg" icon={ArrowRight}>
                  Browse Courses Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
