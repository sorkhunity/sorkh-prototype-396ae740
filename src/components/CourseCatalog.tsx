import React, { useState } from 'react';
import { Course, CourseCategory } from '../types';
import { BookOpen, Clock, CheckCircle, Search, Filter, Sparkles, ArrowRight } from 'lucide-react';

interface CourseCatalogProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  userPlan: string;
  onUpgradeClick: () => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ courses = [], onSelectCourse, userPlan, onUpgradeClick }) => {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: { key: CourseCategory | 'all'; label: string; icon: string }[] = [
    { key: 'all', label: 'همه دوره‌ها', icon: '✨' },
    { key: 'programming', label: 'هوش مصنوعی و برنامه‌نویسی', icon: '💻' },
    { key: 'design', label: 'طراحی و گرافیک دیجیتال', icon: '🎨' },
    { key: 'business', label: 'استارتاپ و کسب‌وکار', icon: '🚀' },
    { key: 'languages', label: 'زبان‌های نوین', icon: '🌍' }
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8" dir="rtl">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#201658] via-[#1D24CA] to-[#201658] rounded-3xl p-6 sm:p-10 border border-[#98ABEE]/30 shadow-xl">
        <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-[#98ABEE]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#98ABEE]/20 border border-[#98ABEE]/40 text-[#F9E8C9] text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#F9E8C9]" />
            <span>آکادمی هوش مصنوعی و مهارت‌های آینده</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            کشف مسیر یادگیری هوشمند با پرامپت و ابزارها
          </h1>
          <p className="text-sm sm:text-base text-[#98ABEE]">
            با دوره‌های تخصصی بهشت پرامپت، مهارت‌های هوش مصنوعی، برنامه‌نویسی و خلق آثار دیجیتال را گام‌به‌گام بیاموزید.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === cat.key
                  ? 'bg-[#1D24CA] text-white shadow-lg shadow-[#1D24CA]/30 border border-[#98ABEE]/40'
                  : 'bg-[#201658]/80 text-[#98ABEE] hover:bg-[#201658] border border-[#98ABEE]/20'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#98ABEE]/60" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی در دوره‌ها..."
            className="w-full pl-4 pr-11 py-2.5 bg-[#201658]/90 border border-[#98ABEE]/30 rounded-2xl text-white text-xs focus:outline-none focus:border-[#1D24CA] placeholder-[#F9E8C9]/40 shadow-inner"
          />
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16 bg-[#201658]/40 border border-[#98ABEE]/20 rounded-3xl">
          <BookOpen className="w-12 h-12 text-[#98ABEE]/40 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">دوره‌ای یافت نشد</h3>
          <p className="text-xs text-[#98ABEE]/70 mt-1">لطفاً کلیدواژه یا دسته‌بندی دیگری را انتخاب کنید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const isVipLocked = course.category === 'business' && userPlan === 'free';
            return (
              <div
                key={course.id}
                className="group bg-[#201658] border border-[#98ABEE]/30 rounded-3xl overflow-hidden shadow-xl hover:border-[#1D24CA] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.coverImage}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#201658] via-transparent to-transparent"></div>
                    <div className="absolute top-3 right-3 bg-[#1A1145]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#98ABEE]/30 text-[11px] font-bold text-[#F9E8C9]">
                      {course.category === 'programming' && 'هوش مصنوعی'}
                      {course.category === 'design' && 'طراحی'}
                      {course.category === 'business' && 'کسب‌وکار VIP'}
                      {course.category === 'languages' && 'زبان'}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-[#98ABEE]">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#F9E8C9]" />
                        {course.lessonsCount} درس
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F9E8C9]" />
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-white group-hover:text-[#98ABEE] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-[#98ABEE]/80 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  {isVipLocked ? (
                    <button
                      onClick={onUpgradeClick}
                      className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-[#201658] font-black rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md hover:brightness-110 transition-all"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>ارتقا به VIP برای دسترسی</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectCourse?.(course)}
                      className="w-full py-3 bg-[#1D24CA] hover:bg-[#1D24CA]/80 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all border border-[#98ABEE]/30"
                    >
                      <span>شروع یا ادامه یادگیری</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;
