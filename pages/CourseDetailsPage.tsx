
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, Award, Shield, ArrowLeft, ArrowUpRight, 
  CheckCircle2, Clock, MapPin, Globe, Share2 
} from 'lucide-react';
import { DIRECTORY_COURSES } from '../data';

export const CourseDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = DIRECTORY_COURSES.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-slate-800">Course not found.</h2>
        <Link to="/" className="mt-4 text-medical-600 font-bold flex items-center underline">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-medical-600 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="bg-medical-50 text-medical-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest border border-medical-100">
                  {course.category}
                </span>
                <span className="text-slate-300">•</span>
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500 mr-1" />
                  <span className="text-sm font-bold">{course.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {course.title}
              </h1>
              <div className="flex items-center space-x-4 pt-2">
                <img src={course.partnerLogo} className="w-10 h-10 rounded border border-slate-200 shadow-sm" alt="" />
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Course Provider</p>
                  <p className="font-bold text-slate-800">{course.partnerName}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <img src={course.thumbnail} className="w-full h-80 object-cover" alt="" />
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">About this course</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {course.description}
                </p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-medical-600 mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">CME Accreditation</p>
                      <p className="text-sm text-slate-500">Verified by {course.partnerName}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Globe className="w-5 h-5 text-medical-600 mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Online Access</p>
                      <p className="text-sm text-slate-500">Study anywhere, anytime</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Registration</span>
                  <div className="text-2xl font-black text-slate-900">
                    {typeof course.price === 'number' ? `$${course.price}` : <span className="text-medical-600">Free</span>}
                  </div>
                </div>

                <div className="space-y-4">
                  <a 
                    href={course.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 bg-medical-600 hover:bg-medical-700 text-white font-extrabold py-5 rounded-xl transition-all shadow-lg shadow-medical-500/20"
                  >
                    <span>View on {course.partnerName}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <p className="text-center text-[11px] text-slate-400 font-medium italic">
                    You will be redirected to the provider's official website for enrollment.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 space-y-5">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-tighter">Directory Summary</h4>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-slate-500 font-medium">
                      <Shield className="w-4 h-4 mr-3 text-slate-400" />
                      <span>Verification</span>
                    </div>
                    <span className="font-bold text-medical-600">Active</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-slate-500 font-medium">
                      <MapPin className="w-4 h-4 mr-3 text-slate-400" />
                      <span>Format</span>
                    </div>
                    <span className="font-bold text-slate-900">Digital / Online</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-slate-500 font-medium">
                      <Clock className="w-4 h-4 mr-3 text-slate-400" />
                      <span>Updated</span>
                    </div>
                    <span className="font-bold text-slate-900">2 days ago</span>
                  </div>
                </div>

                <button className="mt-8 w-full flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors text-sm font-bold">
                  <Share2 className="w-4 h-4 mr-2" /> Share Directory Link
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
