
import React from 'react';
import { Stethoscope, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-medical-600 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Med<span className="text-medical-500">LMS</span></span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              The leading digital education platform for healthcare professionals worldwide. Accredited, evidence-based, and built for modern medicine.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-medical-400 transition-colors">Explore Courses</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Board Reviews</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Specializations</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Accreditation Info</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-medical-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Institutional Sales</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
            <p className="text-sm mb-4 text-slate-400">Get clinical pearls and course updates in your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address"
                className="bg-slate-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-medical-500 outline-none"
              />
              <button className="bg-medical-600 hover:bg-medical-700 text-white px-4 py-2 rounded-r-lg transition-colors">
                Join
              </button>
            </div>
            <div className="flex space-x-4 mt-6">
              <Twitter className="h-5 w-5 hover:text-medical-400 cursor-pointer" />
              <Linkedin className="h-5 w-5 hover:text-medical-400 cursor-pointer" />
              <Github className="h-5 w-5 hover:text-medical-400 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MedLMS Platform. CME credits are issued by our accredited partners. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
