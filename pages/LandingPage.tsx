
import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronRight, LayoutGrid, Check, X } from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { DIRECTORY_COURSES } from '../data';
import { FilterState } from '../types';

export const LandingPage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'All',
    provider: 'All',
    priceType: 'All'
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories = useMemo(() => ['All', ...new Set(DIRECTORY_COURSES.map(c => c.category))], []);
  const providers = useMemo(() => ['All', ...new Set(DIRECTORY_COURSES.map(c => c.partnerName))], []);

  const filteredCourses = useMemo(() => {
    return DIRECTORY_COURSES.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
                          course.category.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchesCategory = filters.category === 'All' || course.category === filters.category;
      const matchesProvider = filters.provider === 'All' || course.partnerName === filters.provider;
      const matchesPrice = filters.priceType === 'All' || 
                          (filters.priceType === 'Free' && course.price === 'Free') ||
                          (filters.priceType === 'Paid' && typeof course.price === 'number');
      
      return matchesSearch && matchesCategory && matchesProvider && matchesPrice;
    });
  }, [filters]);

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Search Hero */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Medical Course <span className="text-medical-600">Directory</span>
          </h1>
          <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
            The largest aggregator of accredited medical education. Find specialized training from 50+ global providers in one place.
          </p>
          
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-medical-600 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search by topic, specialty or certification (e.g. ACLS, Radiology)..."
              value={filters.searchQuery}
              onChange={(e) => toggleFilter('searchQuery', e.target.value)}
              className="block w-full pl-14 pr-4 py-5 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-medical-50 focus:border-medical-600 transition-all outline-none text-slate-900 shadow-sm"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-8 shrink-0">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center">
                  <Filter className="w-4 h-4 mr-2" /> Filters
                </h3>
                {(filters.category !== 'All' || filters.provider !== 'All' || filters.priceType !== 'All') && (
                  <button 
                    onClick={() => setFilters({searchQuery: filters.searchQuery, category: 'All', provider: 'All', priceType: 'All'})}
                    className="text-[10px] font-bold text-medical-600 uppercase hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              {/* Category Filter */}
              <div className="space-y-4 mb-8">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Specialty</label>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => toggleFilter('category', cat)}
                      className={`flex items-center justify-between w-full text-sm px-3 py-2 rounded-lg transition-colors ${
                        filters.category === cat ? 'bg-medical-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{cat}</span>
                      {filters.category === cat && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Type */}
              <div className="space-y-4 mb-8">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Cost Type</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Free', 'Paid'].map(type => (
                    <button
                      key={type}
                      onClick={() => toggleFilter('priceType', type as any)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        filters.priceType === type 
                          ? 'bg-slate-900 border-slate-900 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-medical-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Provider Filter */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Top Providers</label>
                <div className="space-y-2">
                  {providers.map(prov => (
                    <button
                      key={prov}
                      onClick={() => toggleFilter('provider', prov)}
                      className={`flex items-center justify-between w-full text-sm px-3 py-2 rounded-lg transition-colors ${
                        filters.provider === prov ? 'bg-medical-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{prov}</span>
                      {filters.provider === prov && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Course Grid Area */}
          <main className="flex-grow">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <LayoutGrid className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-500 font-medium">
                  Showing <span className="text-slate-900 font-bold">{filteredCourses.length}</span> courses found
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <span>Sort by:</span>
                <select className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer">
                  <option>Most Relevant</option>
                  <option>Top Rated</option>
                  <option>Recently Added</option>
                </select>
              </div>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-20 text-center">
                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No matching courses</h3>
                <p className="text-slate-500 max-w-xs mx-auto mb-8">
                  We couldn't find any courses matching your current filters. Try adjusting your search criteria.
                </p>
                <button 
                  onClick={() => setFilters({searchQuery: '', category: 'All', provider: 'All', priceType: 'All'})}
                  className="bg-medical-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-medical-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
