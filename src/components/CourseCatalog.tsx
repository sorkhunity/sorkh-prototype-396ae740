import React from 'react';
import { 
  BookOpen, Play, CheckCircle2, Clock, 
  Sparkles, Award, ArrowLeft, Star 
} from 'lucide-react';
import { Course } from '../types';

interface CourseCatalogProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ courses = [], onSelectCourse }) => {
  return (
    <div className="space-y-8 pb-12" dir="rtl">
      {/* Catalog Header */}
      <div className="bg-gradient-to-r from-[#201658] via-[#201658] to-[#98ABEE] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -start-10 -bottom-10 w-64 h-64 bg-[#1D24CA]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#98ABEE]/40 border border-[#98ABEE]/60 px-3 py-1 rounded-full text-[#201658] text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5 text-[#98ABEE]" />
            <span>آکادمی هوش مصنوعی و هنر دیجیتال</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black">
            مینی‌درس‌های تخصصی <span className="text-[#1D24CA]">بهشت پرامپت</span>
          </h1>
          <p className="text-[#F9E8C9]/80 text-sm leading-relaxed">
            از صفر تا صد ساخت پرامپت‌های خلاقانه و حرفه‌ای در کمتر از ۳ دقیقه برای هر درس. مناسب راحیل و تمامی نوجوانان هنرمند و ایده‌پرداز.
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div 
            key={course.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectCourse?.(course)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCourse?.(course);
              }
            }}
            className="group bg-[#201658] border border-[#98ABEE]/40 rounded-3xl overflow-hidden shadow-xl hover:border-[#1D24CA] hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#98ABEE]"
          >
            {/* Course Cover Image Container */}
            <div className="relative h-48 w-full overflow-hidden bg-[#201658]">
              <img 
                src={course.coverImage} 
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#201658] via-transparent to-black/30"></div>
              
              {/* Badge */}
              <div className="absolute top-3 end-3 bg-[#201658]/80 backdrop-blur-md border border-[#98ABEE]/40 text-[#98ABEE] text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5 shadow-md">
                <Star className="w-3.5 h-3.5 text-[#1D24CA] fill-[#1D24CA]" />
                <span>{course.category}</span>
              </div>

              {/* Progress Pill if started */}
              {course.progress > 0 && (
                <div className="absolute bottom-3 start-3 bg-[#1D24CA] text-white text-xs px-3 py-1 rounded-full font-bold shadow-md">
                  پیشرفت: {course.progress}%
                </div>
              )}
            </div>

            {/* Course Details */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2 text-start">
                <h3 className="text-lg font-bold text-white group-hover:text-[#1D24CA] transition-colors">
                  {course.title}
                </h3>
                <p className="text-[#F9E8C9]/70 text-xs leading-relaxed line-clamp-2">
                  {course.description}
                </p>
              </div>

              {/* Meta info & Action */}
              <div className="pt-4 border-t border-[#98ABEE]/30 flex items-center justify-between text-xs text-[#F9E8C9]/80">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#1D24CA]" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#98ABEE]" />
                    {course.lessonsCount} درس
                  </span>
                </div>

                <div className="w-9 h-9 rounded-xl bg-[#98ABEE] group-hover:bg-[#1D24CA] text-[#201658] flex items-center justify-center transition-colors shadow-md">
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCatalog;
