import React from 'react';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white shadow-lg space-y-3 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
          <MessageSquare className="w-4 h-4" />
          <span>Support & Enquiries</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Contact Our Team
        </h1>
        <p className="text-sky-100 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Have a question about a course, feedback, or need help? Send us a message and we'll be happy to assist.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Get in Touch</h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We are available to answer your questions Monday through Friday. Reach out via email, phone, or fill out the contact form.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-2.5 bg-sky-100 text-sky-600 rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Us</div>
                  <div className="text-sm font-semibold text-slate-800">support@edulearn.com</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Call Support</div>
                  <div className="text-sm font-semibold text-slate-800">+1 (800) 123-4567</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Head Office</div>
                  <div className="text-sm font-semibold text-slate-800">123 Innovation Way, Tech City</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Support Hours</div>
                  <div className="text-sm font-semibold text-slate-800">Mon - Fri: 9:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>
    </div>
  );
};

export default Contact;
