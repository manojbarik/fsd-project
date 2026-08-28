import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, BookOpen, Star, ShieldCheck, Users } from 'lucide-react';
import Button from './Button';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 py-16 lg:py-24">
      {/* Decorative Blob Background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-200/40 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-200/30 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 text-sky-800 text-xs font-semibold tracking-wide border border-sky-200/60 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Simple, Practical & Career-Focused</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Learn Today. <br />
              <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                Build Your Future.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Learn practical skills through simple, engaging and career-focused online courses. Master Web Development, Python, Data Science, and AI at your own pace.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/courses" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" fullWidth icon={ArrowRight}>
                  Explore Courses
                </Button>
              </Link>
              <Link to="/courses" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth icon={Play}>
                  Start Learning
                </Button>
              </Link>
            </div>

            {/* Micro Social Proof */}
            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium border-t border-slate-200/80">
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-2">
                  <img className="w-7 h-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="User" />
                  <img className="w-7 h-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="User" />
                  <img className="w-7 h-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="User" />
                </div>
                <span className="font-semibold text-slate-700">10,000+ Enrolled Students</span>
              </div>
              <div className="flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-slate-700">4.8 / 5 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200/80 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Featured Course</div>
                      <div className="font-bold text-slate-900 text-base">Web Development</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg">
                    Active
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium text-slate-600">
                    <span>Course Progress</span>
                    <span className="text-sky-600 font-bold">75%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div className="bg-sky-600 h-3 rounded-full w-3/4 shadow-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5">
                    <Users className="w-5 h-5 text-indigo-500" />
                    <div>
                      <div className="text-xs text-slate-500">Instructor</div>
                      <div className="text-xs font-semibold text-slate-800">Rahul Sharma</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
                    <div>
                      <div className="text-xs text-slate-500">Rating</div>
                      <div className="text-xs font-semibold text-slate-800">4.8 (1.2k)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-5 bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <div className="text-xs text-slate-400">100% Free Access</div>
                  <div className="text-xs font-bold">No Credit Card Needed</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
