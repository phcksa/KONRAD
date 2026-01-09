
import React from 'react';
import { ExternalLink, Star, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-medical-200 flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/95 backdrop-blur-md text-[10px] font-bold text-slate-800 px-2 py-1 rounded border border-slate-100 uppercase tracking-tighter shadow-sm">
            {course.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center space-x-3 mb-4">
          <img src={course.partnerLogo} alt={course.partnerName} className="w-8 h-8 rounded shadow-sm border border-slate-100" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Provider</span>
            <span className="text-xs font-bold text-slate-700">{course.partnerName}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight min-h-[3rem]">
          {course.title}
        </h3>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">
          {course.description}
        </p>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-slate-700">{course.rating}</span>
          </div>
          <div className="text-sm font-bold text-slate-900">
            {typeof course.price === 'number' ? `$${course.price}` : <span className="text-medical-600">Free</span>}
          </div>
        </div>

        <a 
          href={course.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-medical-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-[0.98]"
        >
          <span>Visit Website</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
