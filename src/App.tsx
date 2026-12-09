import React, { useState, useEffect } from 'react';
import { Sparkles, BookOpen, Layers, Bookmark, Crown, Play, LogIn, UserPlus } from 'lucide-react';
import { initialCourses, initialPrompts } from './data/mockData';
import { PromptWizard } from './components/PromptWizard';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { GalleryView } from './components/GalleryView';
import { PricingView } from './components/PricingView';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import OrganizationServices from './components/OrganizationServices';
import OrganizationRequestPanel from './components/OrganizationRequestPanel';
import userImage1 from './assets/user-image-e651ca0502084ed9aa9e7ece7617726d-1';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'wizard' | 'courses' | 'player' | 'gallery' | 'pricing'>('dashboard');
  const [activeCourseId, setActiveCourseId] = useState<string>('course-1');
  
  const [prompts, setPrompts] = useState(initialPrompts);
  const [courses, setCourses] = useState(initialCourses);
  const [streak, setStreak] = useState(7);
  const [userPlan, setUserPlan] = useState('حرفه‌ای پرو (راحیل)');
  const [dailyQuota, setDailyQuota] = useState({ used: 3, max: 10 });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [userProfile, setUserProfile] = useState({
    name: 'راحیل احمدی',
    age: '۱۶',
    contact: 'rahil@example.com'
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['dashboard', 'wizard', 'courses', 'player', 'gallery', 'pricing'].includes(hash)) {
        setCurrentTab(hash as any);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: typeof currentTab) => {
    setCurrentTab(tab);
    window.location.hash = `#/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSavePrompt = (newPrompt: { rawIdea: string; englishPrompt: string; tags: string[]; category?: string }) => {
    const created = {
      id: `prompt-${Date.now()}`,
      rawIdea: newPrompt.rawIdea,
      englishPrompt: newPrompt.englishPrompt,
      tags: newPrompt.tags,
      category: newPrompt.category || 'مد و استایل گوچی',
      createdAt: 'امروز'
    };
    setPrompts([created, ...prompts]);
    setDailyQuota(prev => ({ ...prev, used: prev.used + 1 }));
    showToast('پرامپت مهندسی‌شده با موفقیت در گالری شخصی ذخیره شد! ✨');
  };

  const handleDeletePrompt = (id: string) => {
    setPrompts(prompts.filter(p => p.id !== id));
    showToast('پرامپت با موفقیت از گالری حذف شد.');
  };

  const handleSelectCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    navigateTo('player');
  };

  const handleSelectPlan = (planName: string, price: number) => {
    setUserPlan(planName);
    showToast(`اشتراک ${planName} با موفقیت فعال شد! 🎉`);
  };

  const handleAuthSuccess = (data: { name: string; age: string; contact: string }) => {
    setUserProfile(data);
    showToast(`خوش آمدید، ${data.name}! اطلاعات شما ثبت شد. ✨`);
  };

  return (
    <div className="min-h-dvh bg-[#201658] text-[#F9E8C9] flex flex-col font-sans selection:bg-[#1D24CA] selection:text-white" dir="rtl">
      
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 bg-[#98ABEE] text-[#201658] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#98ABEE]" />
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onSuccess={handleAuthSuccess}
      />

      <header className="sticky top-0 z-40 bg-[#201658]/90 backdrop-blur-md border-b border-[#98ABEE]/30 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div 
            role="button"
            tabIndex={0}
            onClick={() => navigateTo('dashboard')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigateTo('dashboard'); }}
            className="flex items-center gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#98ABEE] rounded-xl p-1"
          >
            <img src={userImage1} alt="Image" className="w-10 h-10 rounded-2xl shadow-lg shadow-[#1D24CA]/30 object-contain" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white">بهشت پرامپت</h1>
                <span className="text-[10px] bg-[#1D24CA]/20 text-[#98ABEE] px-2 py-0.5 rounded-full border border-[#1D24CA]/30 font-bold hidden sm:inline-block">نسخه نوجوانان</span>
              </div>
              <p className="text-[11px] text-[#F9E8C9]/70">سلام {userProfile.name} ({userProfile.age} ساله) • استریک: <span className="text-[#1D24CA] font-bold">{streak} روز</span> 🔥</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 bg-[#98ABEE]/10 p-1 rounded-2xl border border-[#98ABEE]/30">
            {[
              { id: 'dashboard', label: 'داشبورد', icon: Layers },
              { id: 'wizard', label: 'جادوگر پرامپت', icon: Sparkles },
              { id: 'courses', label: 'کاتالوگ دوره‌ها', icon: BookOpen },
              { id: 'player', label: 'مینی‌درس', icon: Play },
              { id: 'gallery', label: 'گالری شخصی', icon: Bookmark },
              { id: 'pricing', label: 'تعرفه‌ها و اشتراک', icon: Crown },
            ].map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#98ABEE] text-[#201658] shadow-md'
                      : 'text-[#F9E8C9]/80 hover:text-white hover:bg-[#98ABEE]/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden xl:flex flex-col items-end text-xs">
              <span className="text-[#F9E8C9]/60 text-[10px]">پلن فعلی شما</span>
              <span className="text-[#1D24CA] font-bold">{userPlan}</span>
            </div>
            
            <button
              onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
              className="bg-[#98ABEE]/20 hover:bg-[#98ABEE]/30 text-[#201658] border border-[#98ABEE]/40 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>ورود</span>
            </button>

            <button
              onClick={() => { setAuthMode('signup'); setAuthModalOpen(true); }}
              className="bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] hover:from-[#1D24CA] hover:to-[#201658] text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-lg shadow-[#1D24CA]/25 flex items-center gap-1.5 transition-all"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>ثبت‌نام</span>
            </button>
          </div>

        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-2">
          <OrganizationRequestPanel business="پلتفرم ساخت پرامپت برای ساخت تصویر با هوش مصنوعی" />
        </div>
        <OrganizationServices />
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-8">
        
        {currentTab === 'dashboard' && (
          <Dashboard 
            streak={streak}
            dailyQuota={dailyQuota}
            courses={courses}
            prompts={prompts}
            onNavigate={navigateTo}
            onSelectCourse={handleSelectCourse}
          />
        )}

        {currentTab === 'wizard' && (
          <PromptWizard 
            dailyQuota={dailyQuota}
            onSavePrompt={handleSavePrompt}
            onNavigatePricing={() => navigateTo('pricing')}
          />
        )}

        {currentTab === 'courses' && (
          <CourseCatalog 
            courses={courses}
            onSelectCourse={handleSelectCourse}
          />
        )}

        {currentTab === 'player' && (
          <LessonPlayer 
            course={courses.find(c => c.id === activeCourseId) || courses[0]}
            onBack={() => navigateTo('courses')}
            onCompleteCourse={(_courseId) => {
              setStreak(s => s + 1);
              showToast('درس تکمیل شد! استریک شما افزایش یافت 🔥');
            }}
          />
        )}

        {currentTab === 'gallery' && (
          <GalleryView 
            prompts={prompts}
            onDeletePrompt={handleDeletePrompt}
            onSelectPrompt={(prompt) => {
              showToast(`انتخاب پرامپت: ${prompt.rawIdea}`);
            }}
          />
        )}

        {currentTab === 'pricing' && (
          <PricingView 
            currentPlan={userPlan}
            onSelectPlan={handleSelectPlan}
          />
        )}

      </main>

      <div className="lg:hidden sticky bottom-0 z-40 bg-[#201658]/95 backdrop-blur-md border-t border-[#98ABEE]/30 px-2 py-2 flex justify-around items-center">
        {[
          { id: 'dashboard', label: 'داشبورد', icon: Layers },
          { id: 'wizard', label: 'جادوگر', icon: Sparkles },
          { id: 'courses', label: 'دوره‌ها', icon: BookOpen },
          { id: 'gallery', label: 'گالری', icon: Bookmark },
          { id: 'pricing', label: 'ارتقا', icon: Crown },
        ].map(item => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id as any)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
                isActive
                  ? 'text-[#1D24CA] bg-[#98ABEE]/20'
                  : 'text-[#F9E8C9]/70 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <footer className="border-t border-[#98ABEE]/20 py-6 text-center text-xs text-[#F9E8C9]/60 bg-[#201658]/60">
        <p>بهشت پرامپت (Behesht Prompt) • پلتفرم تخصصی هوش مصنوعی برای نوجوانان عزیز ایران 🌸</p>
      </footer>

    </div>
  );
}
