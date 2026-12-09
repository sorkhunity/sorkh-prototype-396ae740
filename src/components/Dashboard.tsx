import React from 'react';
import { 
  Sparkles, BookOpen, Layers, Bookmark, Crown, 
  ArrowLeft, CheckCircle2, Flame, Play, Trophy, Star
} from 'lucide-react';
import { Course, SavedPrompt } from '../types';

interface DashboardProps {
  streak: number;
  dailyQuota: { used: number; max: number };
  courses: Course[];
  prompts: SavedPrompt[];
  onNavigate: (tab: 'dashboard' | 'wizard' | 'courses' | 'player' | 'gallery' | 'pricing') => void;
  onSelectCourse: (courseId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ streak, dailyQuota = {}, courses = [], prompts = [], onNavigate, onSelectCourse }) => {
  const activeCourse = courses[0] || { id: 'course-1', title: 'مقدمات هوش مصنوعی', progress: 40 };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-[#201658] via-[#98ABEE] to-[#1D24CA] border border-[#98ABEE]/50 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -left-12 -top-12 w-64 h-64 bg-[#1D24CA]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[#98ABEE] text-xs font-bold border border-white/10">
              <Sparkles className="w-4 h-4 text-[#1D24CA]" />
              <span>خوش آمدید، راحیل عزیز! (سطح: طراح جوان پرامپت)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              امروز چه شاهکاری با <span className="text-[#F9E8C9]">هوش مصنوعی</span> خلق کنیم؟
            </h1>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              با جادوگر پرامپت بهشت، ایده‌های ذهنی‌ات را به تصاویر خیره‌کننده گوچی و انیمیشن‌های بی‌نظیر تبدیل کن.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button 
                onClick={() => onNavigate?.('wizard')}
                className="bg-white text-[#201658] hover:bg-[#F9E8C9] px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-xl transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#1D24CA]" />
                <span>ساخت پرامپت جدید</span>
              </button>
              <button 
                onClick={() => onNavigate?.('courses')}
                className="bg-[#201658]/50 hover:bg-[#201658]/80 text-white border border-white/20 px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 backdrop-blur-md transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#98ABEE]" />
                <span>ادامه مینی‌درس‌ها</span>
              </button>
            </div>
          </div>

          {/* Streak & Quota Cards */}
          <div className="bg-black/30 backdrop-blur-xl border border-white/15 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1D24CA]/20 border border-[#1D24CA]/40 flex items-center justify-center text-[#F9E8C9]">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-white/70">استریک یادگیری</div>
                  <div className="text-lg font-black text-white">{streak} روز متوالی</div>
                </div>
              </div>
              <span className="text-xs bg-[#1D24CA]/20 text-[#98ABEE] px-2.5 py-1 rounded-full font-bold">عالی! 🔥</span>
            </div>

            <div className="border-t border-white/10 pt-3 space-y-2">
              <div className="flex justify-between text-xs text-white/80">
                <span>سهمیه پرامپت امروز</span>
                <span className="font-bold text-[#98ABEE]">{dailyQuota.used} از {dailyQuota.max}</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] h-2.5 rounded-full transition-all duration-500" 
                  style={{ width: `${(dailyQuota.used / dailyQuota.max) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#98ABEE]/20 border border-[#98ABEE]/40 flex items-center justify-center text-[#1D24CA]">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#F9E8C9]/60">پرامپت‌های ذخیره‌شده</div>
            <div className="text-2xl font-black text-white">{prompts.length} عدد</div>
          </div>
        </div>

        <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1D24CA]/20 border border-[#1D24CA]/40 flex items-center justify-center text-[#98ABEE]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#F9E8C9]/60">دوره‌های فعال</div>
            <div className="text-2xl font-black text-white">{courses.length} دوره</div>
          </div>
        </div>

        <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1D24CA]/20 border border-[#1D24CA]/40 flex items-center justify-center text-[#F9E8C9]">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#F9E8C9]/60">امتیاز نهایی کلاب</div>
            <div className="text-2xl font-black text-white">۱,۴۵۰ XP</div>
          </div>
        </div>
      </div>

      {/* Recent Courses & Prompts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Continue Learning */}
        <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1D24CA]" />
              <span>ادامه یادگیری دوره جاری</span>
            </h3>
            <button 
              onClick={() => onNavigate?.('courses')}
              className="text-xs text-[#1D24CA] hover:text-[#98ABEE] font-bold"
            >
              همه دوره‌ها ←
            </button>
          </div>

          {activeCourse && (
            <div 
              onClick={() => onSelectCourse?.(activeCourse.id)}
              className="bg-[#201658]/40 border border-[#98ABEE]/30 rounded-2xl p-5 flex items-center gap-4 cursor-pointer hover:border-[#1D24CA] transition-all group"
            >
              <img 
                src={activeCourse.coverImage} 
                alt={activeCourse.title}
                className="w-20 h-20 rounded-xl object-cover border border-[#98ABEE]/40 group-hover:scale-105 transition-transform"
              />
              <div className="flex-1 space-y-2">
                <span className="text-[10px] bg-[#1D24CA]/20 text-[#98ABEE] px-2.5 py-0.5 rounded-full font-bold">
                  {activeCourse.category}
                </span>
                <h4 className="text-base font-bold text-white group-hover:text-[#98ABEE] transition-colors">
                  {activeCourse.title}
                </h4>
                <div className="flex items-center gap-3 text-xs text-[#F9E8C9]/70">
                  <span>پیشرفت: {activeCourse.progress}%</span>
                  <span>•</span>
                  <span>{activeCourse.duration}</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#98ABEE] group-hover:bg-[#1D24CA] text-[#201658] flex items-center justify-center transition-colors shadow-md">
                <Play className="w-4 h-4 fill-white" />
              </div>
            </div>
          )}
        </div>

        {/* Recent Saved Prompts */}
        <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#1D24CA]" />
              <span>آخرین پرامپت‌های گالری</span>
            </h3>
            <button 
              onClick={() => onNavigate?.('gallery')}
              className="text-xs text-[#1D24CA] hover:text-[#98ABEE] font-bold"
            >
              مشاهده گالری ←
            </button>
          </div>

          <div className="space-y-3">
            {prompts.slice(0, 3).map((prompt) => (
              <div 
                key={prompt.id}
                onClick={() => onNavigate?.('gallery')}
                className="bg-[#201658]/30 border border-[#98ABEE]/20 hover:border-[#98ABEE]/60 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all"
              >
                <div className="space-y-1 max-w-[80%]">
                  <p className="text-xs font-bold text-white truncate">{prompt.rawIdea}</p>
                  <p className="text-[11px] text-[#98ABEE] font-mono truncate">{prompt.englishPrompt}</p>
                </div>
                <span className="text-[10px] text-[#F9E8C9]/60 bg-white/5 px-2 py-1 rounded-lg">
                  {prompt.category || 'گوچی'}
                </span>
              </div>
            ))}
            {prompts.length === 0 && (
              <div className="text-center py-6 text-xs text-[#F9E8C9]/50">
                هنوز پرامپتی ذخیره نکرده‌اید. با جادوگر پرامپت اولین ایده را بسازید!
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
