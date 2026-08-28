import React from 'react';
import { Target, Compass, Award, Users, BookOpen, ShieldCheck, Heart } from 'lucide-react';
import { statisticsList } from '../data/coursesData';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-14 text-white shadow-xl space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold border border-sky-500/30">
          <ShieldCheck className="w-4 h-4 text-sky-400" />
          <span>About EduLearn</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Democratizing Practical Education
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          We believe high-quality, career-oriented education should be simple, intuitive, and accessible to anyone with a desire to learn.
        </p>
      </div>

      {/* Mission & Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shadow-sm">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            To make quality education simple, accessible and engaging for every learner. We aim to equip students with practical skills in Web Development, Python, Data Science, and Artificial Intelligence without overwhelming jargon.
          </p>
        </div>

        {/* Vision Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            To build a global community of lifelong self-learners who can confidently transition into modern technical and business careers through practical, hands-on learning.
          </p>
        </div>
      </div>

      {/* Platform Information */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">Why EduLearn Was Built</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600">
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-600" />
              Streamlined Content
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              No endless fluff. Our courses get straight to the point with step-by-step exercises and real-world examples.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-600" />
              Student First Design
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              Clean interfaces, progress tracking, and zero unnecessary paywalls or complex setups.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-600" />
              Self-Paced Progress
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              Learn whenever you want. Your enrolled courses and progress are automatically saved in your browser.
            </p>
          </div>
        </div>
      </div>

      {/* Platform Statistics Showcase */}
      <div className="bg-sky-600 rounded-3xl p-8 sm:p-12 text-white shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold">EduLearn Impact in Numbers</h2>
          <p className="text-sky-100 text-xs sm:text-sm">Empowering students around the globe</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center pt-4">
          {statisticsList.map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold">{stat.number}</div>
              <div className="text-xs font-medium text-sky-100 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
