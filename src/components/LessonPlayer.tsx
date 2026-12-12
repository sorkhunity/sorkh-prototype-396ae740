import React, { useState } from 'react';
import { 
  Play, CheckCircle2, ArrowRight, ArrowLeft, 
  Sparkles, CheckSquare, Square, Award, BookOpen 
} from 'lucide-react';
import { Course } from '../types';

interface LessonPlayerProps {
  course: Course;
  onBack: () => void;
  onCompleteCourse: (courseId: string) => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ course = {}, onBack, onCompleteCourse }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({ 0: true, 1: false });
  const [showCelebration, setShowCelebration] = useState(false);

  const lessons = course.lessons || [
    { title: "مقدمه و آشنایی با کلیدواژه‌های طلایی", duration: "۲ دقیقه", content: "در این درس یاد می‌گیرید چطور کلمات ساده فارسی را با اصطلاحات دقیق انگلیسی در هوش مصنوعی ترکیب کنید تا خروجی دقیقاً مطابق میل شما باشد." },
    { title: "سبک‌شناسی و استایل‌های هنری (گوچی، سایبرپانک و...)", duration: "۳ دقیقه", content: "آشنایی با سبک‌های لباس و مد روز دنیا و نحوه اعمال آن‌ها در پرامپت‌ها بدون نیاز به تسلط کامل بر زبان انگلیسی." },
    { title: "نورپردازی سینمایی و رزولوشن 8k", duration: "۲.۵ دقیقه", content: "تکنیک‌های حرفه‌ای اضافه کردن جزئیات سینمایی، نورپردازی استودیویی و کیفیت فوق‌العاده بالا به تصاویر نهایی." },
  ];

  const currentLesson = lessons[activeLessonIndex] || lessons[0];

  const toggleChecklist = (idx: number) => {
    setChecklist(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleNextLesson = () => {
    if (activeLessonIndex < lessons.length - 1) {
      setActiveLessonIndex(prev => prev + 1);
    } else {
      setShowCelebration(true);
      onCompleteCourse?.(course.id);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-[#201658] border border-[#98ABEE]/40 p-4 sm:p-6 rounded-2xl shadow-lg">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#201658] hover:text-white bg-[#98ABEE]/30 hover:bg-[#98ABEE]/50 px-4 py-2 rounded-xl text-xs font-bold transition-all"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به کاتالوگ دوره‌ها</span>
        </button>
        <div className="text-center">
          <span className="text-xs text-[#1D24CA] font-bold block">مینی‌درس فعال</span>
          <h2 className="text-sm sm:text-base font-bold text-white">{course.title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Player & Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Placeholder Box */}
          <div className="relative bg-gradient-to-br from-[#201658] to-[#201658] border border-[#98ABEE]/40 rounded-3xl overflow-hidden shadow-2xl aspect-video flex flex-col items-center justify-center p-6 text-center group">
            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${course.coverImage})` }}></div>
            <div className="absolute inset-0 bg-[#201658]/70"></div>
            
            <div className="relative z-10 space-y-4 max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-[#1D24CA] text-white flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-8 h-8 fill-white ms-1" />
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#1D24CA] font-bold">ویدئوی آموزشی زیر ۳ دقیقه</span>
                <h3 className="text-lg font-bold text-white">{currentLesson.title}</h3>
              </div>
              <p className="text-xs text-[#F9E8C9]/80">مدت زمان: {currentLesson.duration}</p>
            </div>
          </div>

          {/* Lesson Text & Checklist */}
          <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#1D24CA]" />
                <span>متن مینی‌درس</span>
              </h3>
              <p className="text-sm text-[#201658]/90 leading-relaxed bg-[#98ABEE]/10 p-4 rounded-2xl border border-[#98ABEE]/20">
                {currentLesson.content}
              </p>
            </div>

            {/* Interactive Checklist */}
            <div className="space-y-4 pt-4 border-t border-[#98ABEE]/30">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1D24CA]" />
                <span>چک‌لیست تمرین عملی راحیل</span>
              </h4>
              <div className="space-y-2">
                {[
                  "باز کردن جادوگر پرامپت و تایپ ایده خلاقانه",
                  "استفاده از تگ‌های پیشنهاد‌شده در پرامپت",
                  "ذخیره‌سازی خروجی نهایی در گالری شخصی"
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => toggleChecklist(idx)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#98ABEE]/15 border border-[#98ABEE]/30 cursor-pointer hover:bg-[#98ABEE]/25 transition-all text-xs sm:text-sm text-[#201658]"
                  >
                    {checklist[idx] ? (
                      <CheckSquare className="w-5 h-5 text-[#1D24CA] shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-[#F9E8C9]/50 shrink-0" />
                    )}
                    <span className={checklist[idx] ? "line-through text-[#F9E8C9]/60" : ""}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Lesson Button */}
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNextLesson}
                className="bg-[#1D24CA] hover:bg-[#1D24CA] text-white font-bold px-6 py-3 rounded-xl text-sm shadow-lg flex items-center gap-2 transition-all"
              >
                <span>درس بعدی و افزایش استریک</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Outline */}
        <div className="space-y-6">
          <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1D24CA]" />
              <span>فهرست درس‌های این دوره</span>
            </h3>
            
            <div className="space-y-2">
              {lessons.map((lesson, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveLessonIndex(idx)}
                  className={`p-3 rounded-2xl border text-xs sm:text-sm cursor-pointer transition-all flex items-center justify-between ${
                    activeLessonIndex === idx 
                      ? 'bg-[#98ABEE]/40 border-[#1D24CA] text-[#201658] shadow-md' 
                      : 'bg-[#98ABEE]/10 border-[#98ABEE]/20 text-[#201658]/80 hover:bg-[#98ABEE]/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ${
                      activeLessonIndex === idx ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/30 text-[#201658]'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-bold line-clamp-1">{lesson.title}</p>
                      <span className="text-[10px] text-[#F9E8C9]/60">{lesson.duration}</span>
                    </div>
                  </div>
                  {activeLessonIndex === idx && <Play className="w-3.5 h-3.5 text-[#1D24CA] fill-[#1D24CA]" />}
                </div>
              ))}
            </div>
          </div>

          {/* Celebration banner if finished */}
          {showCelebration && (
            <div className="bg-gradient-to-br from-[#1D24CA] to-[#201658] border border-[#1D24CA]/50 rounded-3xl p-6 text-white space-y-3 shadow-2xl text-center">
              <Award className="w-12 h-12 text-[#98ABEE] mx-auto" />
              <h4 className="font-bold text-lg">تبریک راحیل عزیز!</h4>
              <p className="text-xs text-[#F9E8C9]">این مینی‌درس با موفقیت تکمیل شد و استریک یادگیری شما افزایش یافت.</p>
              <button 
                onClick={onBack}
                className="bg-white text-[#201658] font-bold px-4 py-2 rounded-xl text-xs shadow-md hover:bg-[#F9E8C9] transition-colors w-full"
              >
                بازگشت به پنل اصلی
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
