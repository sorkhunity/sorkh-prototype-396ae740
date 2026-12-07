import OrganizationServices from "./components/OrganizationServices";
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  Image as ImageIcon, 
  CreditCard, 
  Flame, 
  User, 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowLeft, 
  Copy, 
  Check, 
  Play, 
  Lock, 
  Award, 
  Zap, 
  ShieldCheck, 
  ChevronLeft, 
  HelpCircle,
  ExternalLink,
  Plus,
  Trash2,
  RefreshCw
} from 'lucide-react';
import { INITIAL_USER, INITIAL_PROMPTS, MOCK_COURSES, PRICING_PLANS } from './data/mockData';
import { UserProfile, PromptItem, Course, Lesson, PricingPlan } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'wizard' | 'catalog' | 'lesson' | 'gallery' | 'pricing'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [prompts, setPrompts] = useState<PromptItem[]>(INITIAL_PROMPTS);
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [activeLesson, setActiveLesson] = useState<{ course: Course; lesson: Lesson } | null>({
    course: MOCK_COURSES[0],
    lesson: MOCK_COURSES[0].lessons[0]
  });

  // Prompt Wizard state
  const [rawIdea, setRawIdea] = useState('گربه با لباس گوچی در اصفهان');
  const [selectedStyle, setSelectedStyle] = useState('عکاسی واقع‌گرایانه (Photorealistic)');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    english_prompt: string;
    tags: string[];
    style: string;
  } | null>({
    english_prompt: 'A cute fluffy Persian cat wearing a luxurious Gucci silk jacket and designer sunglasses, sitting gracefully by the historic Si-o-se-pol bridge in Isfahan at sunset, cinematic golden hour lighting, hyper-realistic, 8k resolution, photorealistic masterpiece',
    tags: ['گربه', 'گوچی', 'اصفهان', 'سینمایی', 'لوکس'],
    style: 'عکاسی واقع‌گرایانه (Photorealistic)'
  });
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Pricing & Payment Modal
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PricingPlan>(PRICING_PLANS[1]);
  const [paymentStep, setPaymentStep] = useState<'select' | 'processing' | 'success'>('select');

  useEffect(() => {
    // Sync hash navigation
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['dashboard', 'wizard', 'catalog', 'lesson', 'gallery', 'pricing'].includes(hash)) {
        setCurrentTab(hash as any);
      }
    };
    if (window.location.hash) {
      handleHashChange();
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: typeof currentTab, extra?: any) => {
    setCurrentTab(tab);
    window.location.hash = `#/${tab}`;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleGeneratePrompt = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!rawIdea.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      let eng = '';
      let tagsList: string[] = [];
      
      const trimmed = rawIdea.toLowerCase();
      if (trimmed.includes('گربه') || trimmed.includes('گوچی') || trimmed.includes('اصفهان')) {
        eng = 'A majestic Persian cat strutting near Si-o-se-pol bridge in Isfahan, wearing haute couture Gucci embroidered jacket, dramatic golden hour sunlight reflecting on water, 8k, photorealistic, Unreal Engine 5 render';
        tagsList = ['گربه', 'گوچی', 'اصفهان', 'مد', 'سینمایی'];
      } else if (trimmed.includes('پسر') || trimmed.includes('دختر') || trimmed.includes('گیمر')) {
        eng = 'A stylish teenager in a neon-lit futuristic cyberpunk loft, holding futuristic holographic controller, dramatic rim lighting, vibrant purple and cyan color palette, masterpiece digital painting';
        tagsList = ['نوجوان', 'سایبرپانک', 'گیمر', 'نئون'];
      } else {
        eng = `A stunning digital artwork of ${rawIdea}, highly detailed cinematic composition, vibrant colors, unreal engine 5 render, award winning photography, 8k resolution`;
        tagsList = ['خلاقانه', 'هوش_مصنوعی', 'پرامپت'];
      }

      setGeneratedResult({
        english_prompt: eng,
        tags: tagsList,
        style: selectedStyle
      });
      setUser(prev => ({ ...prev, daily_prompts_used: prev.daily_prompts_used + 1 }));
      showToast('✨ پرامپت مهندسی‌شده با موفقیت ساخته شد!');
    }, 1200);
  };

  const saveCurrentPrompt = () => {
    if (!generatedResult) return;
    const newItem: PromptItem = {
      id: `p-${Date.now()}`,
      raw_idea: rawIdea,
      english_prompt: generatedResult.english_prompt,
      tags: generatedResult.tags,
      style: generatedResult.style,
      created_at: new Date().toISOString()
    };
    setPrompts([newItem, ...prompts]);
    showToast('📂 در گالری شخصی راحیل ذخیره شد!');
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('📋 پرامپت با موفقیت کپی شد!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleChecklist = (lessonId: string, checklistId: string) => {
    setCourses(courses.map(c => ({
      ...c,
      lessons: c.lessons.map(l => {
        if (l.id === lessonId) {
          const updatedCl = l.checklist.map(cl => cl.id === checklistId ? { ...cl, completed: !cl.completed } : cl);
          const allDone = updatedCl.every(cl => cl.completed);
          return { ...l, checklist: updatedCl, completed: allDone };
        }
        return l;
      })
    })));
    if (activeLesson) {
      const updatedLessons = activeLesson.course.lessons.map(l => {
        if (l.id === lessonId) {
          const updatedCl = l.checklist.map(cl => cl.id === checklistId ? { ...cl, completed: !cl.completed } : cl);
          return { ...l, checklist: updatedCl, completed: updatedCl.every(cl => cl.completed) };
        }
        return l;
      });
      setActiveLesson({
        ...activeLesson,
        course: { ...activeLesson.course, lessons: updatedLessons }
      });
    }
    showToast('🌟 پیشرفت درس به‌روزرسانی شد! استریک حفظ شد.');
  };

  const handleSimulatePayment = (plan: PricingPlan) => {
    setSelectedPlanForCheckout(plan);
    setPaymentStep('processing');
    setTimeout(() => {
      setPaymentStep('success');
      setUser(prev => ({ ...prev, plan: plan.id as any }));
      showToast(`🎉 تبریک ${user.name}! اشتراک ${plan.name} فعال شد.`);
    }, 1800);
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F1F5F9] font-sans flex flex-col md:flex-row selection:bg-[#8B5CF6] selection:text-white" dir="rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#8B5CF6] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-bounce">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-5 py-4 bg-[#1E1B4B]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#1E1B4B] p-0.5 flex items-center justify-center shadow-lg">
            <div className="w-full h-full bg-[#1E1B4B] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base text-white tracking-tight">بهشت پرامپت</h1>
            <p className="text-xs text-[#F1F5F9]/70">راحیل • اصفهان ✨</p>
          </div>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 transition-colors"
          aria-label="منوی ناوبری"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#F1F5F9]" /> : <Menu className="w-6 h-6 text-[#F1F5F9]" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-[#1E1B4B] border-b border-white/10 p-5 z-40 shadow-2xl space-y-2 animate-in slide-in-from-top duration-200">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${currentTab === 'dashboard' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-[#F1F5F9]/80 hover:bg-white/5'}`}
          >
            <Flame className="w-5 h-5 text-[#F1F5F9]" />
            داشبورد راحیل
          </button>
          <button 
            onClick={() => navigateTo('wizard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${currentTab === 'wizard' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-[#F1F5F9]/80 hover:bg-white/5'}`}
          >
            <Sparkles className="w-5 h-5 text-[#F1F5F9]" />
            جادوگر پرامپت
          </button>
          <button 
            onClick={() => navigateTo('catalog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${currentTab === 'catalog' || currentTab === 'lesson' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-[#F1F5F9]/80 hover:bg-white/5'}`}
          >
            <BookOpen className="w-5 h-5 text-[#F1F5F9]" />
            کاتالوگ دوره‌ها
          </button>
          <button 
            onClick={() => navigateTo('gallery')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${currentTab === 'gallery' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-[#F1F5F9]/80 hover:bg-white/5'}`}
          >
            <ImageIcon className="w-5 h-5 text-[#F1F5F9]" />
            گالری شخصی ({prompts.length})
          </button>
          <button 
            onClick={() => navigateTo('pricing')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${currentTab === 'pricing' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-[#F1F5F9]/80 hover:bg-white/5'}`}
          >
            <CreditCard className="w-5 h-5 text-[#F1F5F9]" />
            تعرفه‌ها و اشتراک پرو
          </button>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-[#1E1B4B]/95 border-l border-white/10 p-6 sticky top-0 h-dvh shrink-0">
        <div className="flex items-center gap-3.5 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#1E1B4B] p-0.5 shadow-xl flex items-center justify-center">
            <div className="w-full h-full bg-[#1E1B4B] rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#8B5CF6]" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-tight">بهشت پرامپت</h1>
            <p className="text-xs text-[#F1F5F9]/75 flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              راحیل (اصفهان) ✨
            </p>
          </div>
        </div>

        {/* User Card Mini */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#F1F5F9]/70">استریک یادگیری</span>
            <span className="flex items-center gap-1 text-amber-400 font-bold text-sm bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
              <Flame className="w-4 h-4 fill-amber-400" />
              {user.streak} روز
            </span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-[#8B5CF6] to-pink-500 h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-[#F1F5F9]/70">پلن فعلی:</span>
            <span className="font-bold text-[#F1F5F9] bg-[#8B5CF6]/20 px-2.5 py-1 rounded-lg border border-[#8B5CF6]/30">
              {user.plan === 'pro' ? 'حرفه‌ای پرو (راحیل)' : 'رایگان'}
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1.5 flex-1">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all ${currentTab === 'dashboard' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30 font-semibold' : 'text-[#F1F5F9]/80 hover:bg-white/5 hover:text-white'}`}
          >
            <Flame className="w-5 h-5" />
            داشبورد راحیل
          </button>

          <button 
            onClick={() => navigateTo('wizard')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all ${currentTab === 'wizard' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30 font-semibold' : 'text-[#F1F5F9]/80 hover:bg-white/5 hover:text-white'}`}
          >
            <Sparkles className="w-5 h-5" />
            جادوگر پرامپت
            <span className="ms-auto bg-pink-500/20 text-pink-300 text-[10px] px-2 py-0.5 rounded-full border border-pink-500/30">جدید</span>
          </button>

          <button 
            onClick={() => navigateTo('catalog')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all ${currentTab === 'catalog' || currentTab === 'lesson' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30 font-semibold' : 'text-[#F1F5F9]/80 hover:bg-white/5 hover:text-white'}`}
          >
            <BookOpen className="w-5 h-5" />
            کاتالوگ دوره‌ها
          </button>

          <button 
            onClick={() => navigateTo('gallery')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all ${currentTab === 'gallery' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30 font-semibold' : 'text-[#F1F5F9]/80 hover:bg-white/5 hover:text-white'}`}
          >
            <ImageIcon className="w-5 h-5" />
            گالری شخصی
            <span className="ms-auto bg-white/10 text-[#F1F5F9] text-xs px-2 py-0.5 rounded-full">{prompts.length}</span>
          </button>

          <button 
            onClick={() => navigateTo('pricing')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all ${currentTab === 'pricing' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30 font-semibold' : 'text-[#F1F5F9]/80 hover:bg-white/5 hover:text-white'}`}
          >
            <CreditCard className="w-5 h-5" />
            تعرفه‌ها و ارتقا
          </button>
        </nav>

        {/* Footer info in sidebar */}
        <div className="pt-4 border-t border-white/10 mt-auto">
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10 text-xs text-[#F1F5F9]/70">
            <p className="font-semibold text-white mb-1">نسخه ۱.۰.۰ پرامپت‌لند</p>
            <p>تبدیل شهود و تخیل به پرامپت‌های مهندسی‌شده برای هنرمندان جوان.</p>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 min-w-0 p-4 md:p-8 overflow-y-auto">
        
        {/* TAB 1: DASHBOARD */}
        {currentTab === 'dashboard' && (
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-300">
            
            {/* Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#8B5CF6]/30 via-[#1E1B4B] to-[#8B5CF6]/20 border border-white/15 p-6 md:p-10 shadow-2xl">
              <div className="absolute -left-10 -bottom-10 w-72 h-72 bg-[#8B5CF6]/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4 max-w-xl text-center md:text-start">
                  <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/25 border border-[#8B5CF6]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    خوش آمدی راحیل عزیز از اصفهان! ✨
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-snug">
                    ایده‌های ذهنی‌ات را به تصاویر خیره‌کننده تبدیل کن
                  </h2>
                  <p className="text-sm md:text-base text-[#F1F5F9]/80 leading-relaxed">
                    امروز چه تصویری در سر داری؟ از «گربه با لباس گوچی در پل خواجو» تا فانتزی‌های سایبرپانک؛ جادوگر پرامپت کلمات کلیدی انگلیسی را برایت می‌سازد.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <button 
                      onClick={() => navigateTo('wizard')}
                      className="px-6 py-3.5 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white font-bold rounded-2xl shadow-xl shadow-[#8B5CF6]/40 flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95"
                    >
                      <Sparkles className="w-5 h-5" />
                      شروع جادوگر پرامپت
                    </button>
                    <button 
                      onClick={() => navigateTo('catalog')}
                      className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/15 transition-all flex items-center gap-2"
                    >
                      <BookOpen className="w-5 h-5" />
                      ادامه مینی‌درس‌ها
                    </button>
                  </div>
                </div>

                <div className="w-full md:w-80 h-52 md:h-64 rounded-2xl overflow-hidden border border-white/20 shadow-2xl shrink-0 relative group">
                  <img 
                    src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                    alt="آموزش پرامپت‌نویسی" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/90 via-transparent to-transparent flex items-end p-4">
                    <div className="text-xs text-white">
                      <span className="bg-[#8B5CF6] px-2 py-0.5 rounded-md font-bold mb-1 inline-block">دوره محبوب</span>
                      <p className="font-bold text-sm">مبانی مهندسی پرامپت</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Streak & Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#F1F5F9]/70">استریک یادگیری</span>
                  <Flame className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-black text-white">{user.streak} روز</div>
                  <p className="text-xs text-emerald-400 mt-1 font-medium">پیوسته و عالی! 🔥</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#F1F5F9]/70">پرامپت‌های ساخته‌شده</span>
                  <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-black text-white">{prompts.length + 12}</div>
                  <p className="text-xs text-[#8B5CF6] mt-1 font-medium">ذخیره در گالری</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#F1F5F9]/70">مینی‌درس‌های تکمیل‌شده</span>
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-black text-white">۳ از ۸</div>
                  <p className="text-xs text-emerald-400 mt-1 font-medium">۶۵٪ پیشرفت کل</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#F1F5F9]/70">سطح اشتراک</span>
                  <ShieldCheck className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <div className="text-lg md:text-xl font-bold text-white">حرفه‌ای پرو</div>
                  <p className="text-xs text-pink-300 mt-1 font-medium">نامحدود و فعال</p>
                </div>
              </div>
            </div>

            {/* Quick Prompt Wizard Section on Dashboard */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                    جادوگر سریع پرامپت
                  </h3>
                  <p className="text-xs text-[#F1F5F9]/70 mt-1">ایده‌ات را به زبان فارسی ساده بنویس تا جادوگر انگلیسی‌اش کند.</p>
                </div>
                <button 
                  onClick={() => navigateTo('wizard')}
                  className="text-xs text-[#8B5CF6] hover:underline font-bold flex items-center gap-1"
                >
                  ورود به جادوگر کامل
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <textarea 
                    value={rawIdea}
                    onChange={(e) => setRawIdea(e.target.value)}
                    placeholder="مثال: گربه با لباس گوچی در اصفهان..."
                    className="w-full h-32 bg-[#1E1B4B]/80 border border-white/20 rounded-2xl p-4 text-[#F1F5F9] placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm resize-none shadow-inner"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#F1F5F9]/70">
                      <span>استایل:</span>
                      <select 
                        value={selectedStyle}
                        onChange={(e) => setSelectedStyle(e.target.value)}
                        className="bg-[#1E1B4B] border border-white/20 rounded-xl px-3 py-1.5 text-white text-xs focus:outline-none focus:border-[#8B5CF6]"
                      >
                        <option>عکاسی واقع‌گرایانه (Photorealistic)</option>
                        <option>هنر دیجیتال (Digital Art)</option>
                        <option>انیمیشن سه‌بعدی (3D Render)</option>
                        <option>فانتزی حماسی (Fantasy)</option>
                      </select>
                    </div>
                    <button 
                      onClick={() => handleGeneratePrompt()}
                      disabled={isGenerating}
                      className="px-6 py-3 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white font-bold rounded-xl shadow-lg shadow-[#8B5CF6]/30 flex items-center gap-2 text-sm transition-all disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          در حال ترجمه جادویی...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          تبدیل به پرامپت انگلیسی
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-[#1E1B4B]/90 border border-white/15 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#8B5CF6]">خروجی پرامپت مهندسی‌شده</span>
                      {generatedResult && (
                        <button 
                          onClick={() => handleCopyText(generatedResult.english_prompt)}
                          className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          title="کپی پرامپت"
                        >
                          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-[#F1F5F9] leading-relaxed font-mono bg-white/5 p-3 rounded-xl border border-white/10 max-h-36 overflow-y-auto">
                      {generatedResult ? generatedResult.english_prompt : 'هنوز پرامپتی ساخته نشده است. دکمه تبدیل را بزنید.'}
                    </p>
                  </div>

                  {generatedResult && (
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {generatedResult.tags.map((t, idx) => (
                          <span key={idx} className="text-[10px] bg-[#8B5CF6]/20 text-[#F1F5F9] px-2 py-0.5 rounded-md border border-[#8B5CF6]/30">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <button 
                        onClick={saveCurrentPrompt}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        ذخیره
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Courses Overview on Dashboard */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    دوره‌های آموزشی فعال راحیل
                  </h3>
                  <p className="text-xs text-[#F1F5F9]/70 mt-1">مینی‌درس‌های زیر ۳ دقیقه برای تسلط سریع بر پرامپت‌نویسی.</p>
                </div>
                <button 
                  onClick={() => navigateTo('catalog')}
                  className="text-xs text-[#8B5CF6] hover:underline font-bold flex items-center gap-1"
                >
                  مشاهده همه دوره‌ها
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.map(course => (
                  <div key={course.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl flex flex-col group hover:border-[#8B5CF6]/50 transition-all">
                    <div className="h-44 relative overflow-hidden">
                      <img 
                        src={course.cover_url} 
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-[#1E1B4B]/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-semibold border border-white/20">
                        {course.category}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-base text-white mb-2">{course.title}</h4>
                        <p className="text-xs text-[#F1F5F9]/70 line-clamp-2 leading-relaxed mb-4">{course.description}</p>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#F1F5F9]/70 mb-1.5">
                          <span>پیشرفت دوره</span>
                          <span className="font-bold text-white">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-4">
                          <div className="bg-gradient-to-r from-[#8B5CF6] to-emerald-400 h-full rounded-full" style={{ width: `${course.progress}%` }}></div>
                        </div>
                        <button 
                          onClick={() => {
                            setActiveLesson({ course, lesson: course.lessons[0] });
                            navigateTo('lesson');
                          }}
                          className="w-full py-2.5 bg-white/10 hover:bg-[#8B5CF6] text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          <Play className="w-4 h-4 fill-white" />
                          ادامه یادگیری
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PROMPT WIZARD */}
        {currentTab === 'wizard' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F1F5F9]">
                <Sparkles className="w-4 h-4" />
                هوش مصنوعی اختصاصی بهشت پرامپت
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white">جادوگر تبدیل ایده به پرامپت انگلیسی</h2>
              <p className="text-sm text-[#F1F5F9]/70 max-w-xl mx-auto">
                ایده ذهنی‌ات را به زبان فارسی بنویس. جادوگر ما (مثل ایده معروف گربه با لباس گوچی در اصفهان) کلمات کلیدی استاندارد جهانی را تولید می‌کند.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
              <div>
                <label className="block text-xs font-bold text-white mb-2">ایده خام شما (فارسی):</label>
                <textarea 
                  value={rawIdea}
                  onChange={(e) => setRawIdea(e.target.value)}
                  placeholder="مثال: فضانوردی که در حال خوردن بستنی در کویر لوت است..."
                  className="w-full h-36 bg-[#1E1B4B] border border-white/20 rounded-2xl p-4 text-[#F1F5F9] placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm resize-none shadow-inner"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-white mb-2">سبک خروجی (Art Style):</label>
                  <select 
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full bg-[#1E1B4B] border border-white/20 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option>عکاسی واقع‌گرایانه (Photorealistic)</option>
                    <option>هنر دیجیتال (Digital Art)</option>
                    <option>انیمیشن سه‌بعدی پیکساری (3D Pixar Style)</option>
                    <option>فانتزی حماسی (Fantasy Cinematic)</option>
                    <option>نقاشی آبرنگ (Watercolor)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white mb-2">موتور هوش مصنوعی مقصد:</label>
                  <select className="w-full bg-[#1E1B4B] border border-white/20 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-[#8B5CF6]">
                    <option>Midjourney v6 (پیشنهادی)</option>
                    <option>DALL-E 3 (ChatGPT)</option>
                    <option>Stable Diffusion XL</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => handleGeneratePrompt()}
                disabled={isGenerating}
                className="w-full py-4 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white font-bold rounded-2xl shadow-xl shadow-[#8B5CF6]/40 flex items-center justify-center gap-3 text-base transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    در حال مهندسی و ترجمه پرامپت...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    تبدیل جادویی به پرامپت انگلیسی
                  </>
                )}
              </button>
            </div>

            {/* Output Box */}
            {generatedResult && (
              <div className="bg-white/5 border border-[#8B5CF6]/50 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-300">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <h3 className="font-bold text-white text-base">پرامپت مهندسی‌شده نهایی</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleCopyText(generatedResult.english_prompt)}
                      className="px-4 py-2 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'کپی شد!' : 'کپی پرامپت'}
                    </button>
                    <button 
                      onClick={saveCurrentPrompt}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      ذخیره در گالری
                    </button>
                  </div>
                </div>

                <div className="bg-[#1E1B4B] p-5 rounded-2xl border border-white/15">
                  <p className="font-mono text-sm text-[#F1F5F9] leading-relaxed select-all">
                    {generatedResult.english_prompt}
                  </p>
                </div>

                <div>
                  <span className="text-xs text-[#F1F5F9]/70 block mb-2">برچسب‌ها و کلمات کلیدی استفاده شده:</span>
                  <div className="flex flex-wrap gap-2">
                    {generatedResult.tags.map((tag, idx) => (
                      <span key={idx} className="bg-[#8B5CF6]/20 text-[#F1F5F9] border border-[#8B5CF6]/30 px-3 py-1 rounded-xl text-xs font-medium">
                        #{tag}
                      </span>
                    ))}
                    <span className="bg-white/10 text-white border border-white/15 px-3 py-1 rounded-xl text-xs font-medium">
                      🎯 {generatedResult.style}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: COURSE CATALOG */}
        {currentTab === 'catalog' && (
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white">کاتالوگ دوره‌های آموزشی پرامپت‌نویسی</h2>
                <p className="text-sm text-[#F1F5F9]/70 mt-1">مینی‌درس‌های زیر ۳ دقیقه؛ از اصول پایه تا خلق استایل‌های حرفه‌ای مد و فشن.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold">
                  🌟 دسترسی نامحدود پرو فعال
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map(course => (
                <div key={course.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl flex flex-col group hover:border-[#8B5CF6] transition-all">
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={course.cover_url} 
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-[#1E1B4B]/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-semibold border border-white/20">
                      {course.category}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-white mb-2">{course.title}</h3>
                      <p className="text-xs text-[#F1F5F9]/70 leading-relaxed mb-4">{course.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <span className="text-[11px] text-[#F1F5F9]/60 block">مینی‌درس‌های این دوره:</span>
                        {course.lessons.map(lesson => (
                          <div key={lesson.id} className="flex items-center justify-between bg-white/5 px-3 py-2 rounded-xl text-xs">
                            <span className="text-white truncate max-w-[180px]">{lesson.title}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[#F1F5F9]/50">{lesson.duration}</span>
                              {lesson.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              ) : (
                                <Play className="w-3.5 h-3.5 text-[#8B5CF6]" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs text-[#F1F5F9]/70 mb-1.5">
                        <span>پیشرفت کلی دوره</span>
                        <span className="font-bold text-white">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-4">
                        <div className="bg-gradient-to-r from-[#8B5CF6] to-emerald-400 h-full rounded-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                      <button 
                        onClick={() => {
                          setActiveLesson({ course, lesson: course.lessons[0] });
                          navigateTo('lesson');
                        }}
                        className="w-full py-3 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-lg"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        ورود به پلیر درس
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: LESSON PLAYER */}
        {currentTab === 'lesson' && activeLesson && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <button 
                onClick={() => navigateTo('catalog')}
                className="text-xs text-[#8B5CF6] hover:underline font-bold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4 rotate-180" />
                بازگشت به کاتالوگ دوره‌ها
              </button>
              <span className="bg-[#8B5CF6]/20 text-[#F1F5F9] border border-[#8B5CF6]/30 px-3 py-1 rounded-full text-xs font-bold">
                {activeLesson.course.title}
              </span>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              {/* Video / Cover Header */}
              <div className="h-64 md:h-80 relative">
                <img 
                  src={activeLesson.course.cover_url} 
                  alt={activeLesson.lesson.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-[#1E1B4B]/40 to-transparent flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-white translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-6 left-6 flex items-center justify-between">
                  <span className="bg-[#1E1B4B]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/20">
                    ⏱️ زمان مطالعه: {activeLesson.lesson.duration} (مینی‌درس زیر ۳ دقیقه)
                  </span>
                  <span className="bg-emerald-500/90 text-white px-3 py-1 rounded-full text-xs font-bold">
                    🔥 حفظ استریک یادگیری
                  </span>
                </div>
              </div>

              {/* Lesson Text Content */}
              <div className="p-6 md:p-10 space-y-6">
                <h2 className="text-2xl font-black text-white">{activeLesson.lesson.title}</h2>
                <div className="bg-[#1E1B4B]/80 p-6 rounded-2xl border border-white/10 text-sm md:text-base text-[#F1F5F9]/90 leading-loose">
                  {activeLesson.lesson.content}
                </div>

                {/* Interactive Checklist */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h3 className="font-bold text-white text-base flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    چک‌لیست تمرین عملی درس
                  </h3>
                  <div className="space-y-3">
                    {activeLesson.lesson.checklist.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => handleToggleChecklist(activeLesson.lesson.id, item.id)}
                        className={`flex items-center gap-3 p-4 rounded-2xl border transition-all cursor-pointer ${item.completed ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
                      >
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${item.completed ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-white/30'}`}>
                          {item.completed && <Check className="w-4 h-4" />}
                        </div>
                        <span className={`text-sm ${item.completed ? 'line-through opacity-80' : ''}`}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex items-center justify-between">
                  <button 
                    onClick={() => navigateTo('wizard')}
                    className="px-6 py-3 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-2xl font-bold text-sm shadow-xl flex items-center gap-2 transition-all"
                  >
                    <Sparkles className="w-5 h-5" />
                    تست این ترفند در جادوگر پرامپت
                  </button>
                  <button 
                    onClick={() => navigateTo('catalog')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold text-sm transition-all"
                  >
                    درس‌های دیگر
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PERSONAL GALLERY */}
        {currentTab === 'gallery' && (
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white">گالری پرامپت‌های شخصی راحیل</h2>
                <p className="text-sm text-[#F1F5F9]/70 mt-1">آرشیو تمام ایده‌ها و پرامپت‌های انگلیسی مهندسی‌شده‌ای که ذخیره کرده‌اید.</p>
              </div>
              <button 
                onClick={() => navigateTo('wizard')}
                className="px-5 py-3 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-2xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                ساخت پرامپت جدید
              </button>
            </div>

            {prompts.length === 0 ? (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center space-y-4">
                <ImageIcon className="w-12 h-12 text-[#8B5CF6] mx-auto opacity-50" />
                <h3 className="font-bold text-white text-lg">گالری شما هنوز خلوت است!</h3>
                <p className="text-xs text-[#F1F5F9]/70 max-w-sm mx-auto">به جادوگر پرامپت بروید، ایده‌هایتان را تبدیل کنید و اینجا ذخیره کنید.</p>
                <button 
                  onClick={() => navigateTo('wizard')}
                  className="px-6 py-3 bg-[#8B5CF6] text-white rounded-xl text-xs font-bold"
                >
                  رفتن به جادوگر پرامپت
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {prompts.map(item => (
                  <div key={item.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-[#8B5CF6]/50 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-[#F1F5F9] bg-[#8B5CF6]/20 px-3 py-1 rounded-full font-bold border border-[#8B5CF6]/30">
                          {item.style || 'عکاسی واقع‌گرایانه'}
                        </span>
                        <span className="text-[11px] text-[#F1F5F9]/50">
                          {new Date(item.created_at).toLocaleDateString('fa-IR')}
                        </span>
                      </div>
                      
                      <h4 className="font-bold text-white text-base mb-2">ایده: {item.raw_idea}</h4>
                      
                      <div className="bg-[#1E1B4B] p-4 rounded-2xl border border-white/10 font-mono text-xs text-[#F1F5F9] leading-relaxed select-all mb-3 max-h-32 overflow-y-auto">
                        {item.english_prompt}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t, i) => (
                          <span key={i} className="text-[10px] bg-white/10 text-white px-2.5 py-0.5 rounded-lg border border-white/10">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <button 
                        onClick={() => handleCopyText(item.english_prompt)}
                        className="px-4 py-2 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        کپی پرامپت انگلیسی
                      </button>
                      <button 
                        onClick={() => {
                          setPrompts(prompts.filter(p => p.id !== item.id));
                          showToast('🗑️ پرامپت از گالری حذف شد.');
                        }}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs transition-colors"
                        title="حذف از گالری"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PRICING PAGE */}
        {currentTab === 'pricing' && (
          <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-300">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F1F5F9]">
                <CreditCard className="w-4 h-4" />
                تعرفه‌ها و اشتراک‌های طلایی
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">پلن متناسب با رویاپردازی‌های راحیل</h2>
              <p className="text-sm text-[#F1F5F9]/70">
                با پلن حرفه‌ای پرو (۲۹۹ هزار تومان در ماه)، به تمامی ابزارها، مینی‌درس‌ها و گالری نامحدود دسترسی داشته باشید.
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {PRICING_PLANS.map(plan => (
                <div 
                  key={plan.id}
                  className={`bg-white/5 border rounded-3xl p-6 shadow-2xl flex flex-col justify-between relative transition-all ${plan.popular ? 'border-[#8B5CF6] ring-2 ring-[#8B5CF6]/50 bg-gradient-to-b from-[#8B5CF6]/15 via-white/5 to-white/5 transform md:-translate-y-2' : 'border-white/10 hover:border-white/30'}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 right-1/2 translate-x-1/2 bg-[#8B5CF6] text-white px-4 py-1 rounded-full text-[11px] font-bold shadow-lg">
                      🌟 انتخاب اول راحیل
                    </div>
                  )}

                  <div>
                    <h3 className="font-bold text-lg text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-[#F1F5F9]/70 min-h-[32px] mb-4">{plan.description}</p>
                    
                    <div className="mb-6 pb-6 border-b border-white/10">
                      <div className="text-2xl md:text-3xl font-black text-white">
                        {plan.price === 0 ? 'رایگان' : (plan.price ?? 0).toLocaleString('fa-IR')} 
                        {plan.price > 0 && <span className="text-xs font-normal text-[#F1F5F9]/70 ms-1">تومان / {plan.period}</span>}
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8 text-xs text-[#F1F5F9]/90">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => {
                      setSelectedPlanForCheckout(plan);
                      setPaymentStep('select');
                      setPricingModalOpen(true);
                    }}
                    className={`w-full py-3.5 rounded-2xl font-bold text-xs shadow-lg transition-all ${plan.popular ? 'bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white shadow-[#8B5CF6]/40' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  >
                    {user.plan === plan.id ? 'پلن فعلی شما' : 'انتخاب و خرید اشتراک'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* Payment Checkout Modal */}
      {pricingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E1B4B] border border-white/20 rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setPricingModalOpen(false)}
              className="absolute top-5 left-5 text-[#F1F5F9]/70 hover:text-white p-2 rounded-full bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentStep === 'select' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <CreditCard className="w-10 h-10 text-[#8B5CF6] mx-auto" />
                  <h3 className="text-xl font-bold text-white">تایید خرید اشتراک {selectedPlanForCheckout.name}</h3>
                  <p className="text-xs text-[#F1F5F9]/70">مبلغ قابل پرداخت: <span className="font-bold text-white">{(selectedPlanForCheckout.price ?? 0).toLocaleString('fa-IR')} تومان</span></p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-[#F1F5F9]/70">
                    <span>نام کاربر:</span>
                    <span className="font-bold text-white">{user.name} ({user.city})</span>
                  </div>
                  <div className="flex justify-between text-[#F1F5F9]/70">
                    <span>عنوان پلن:</span>
                    <span className="font-bold text-[#8B5CF6]">{selectedPlanForCheckout.name}</span>
                  </div>
                  <div className="flex justify-between text-[#F1F5F9]/70">
                    <span>درگاه پرداخت امن:</span>
                    <span className="font-bold text-emerald-400">به‌پداخت ملت / زرین‌پال</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={() => handleSimulatePayment(selectedPlanForCheckout)}
                    className="w-full py-4 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-2xl font-bold text-sm shadow-xl shadow-[#8B5CF6]/40 transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    تایید و پرداخت آنلاین (شبیه‌ساز درگاه)
                  </button>
                  <button 
                    onClick={() => setPricingModalOpen(false)}
                    className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-medium text-xs transition-colors"
                  >
                    انصراف
                  </button>
                </div>
              </div>
            )}

            {paymentStep === 'processing' && (
              <div className="py-12 text-center space-y-4">
                <RefreshCw className="w-12 h-12 text-[#8B5CF6] animate-spin mx-auto" />
                <h3 className="font-bold text-lg text-white">در حال اتصال به درگاه بانکی...</h3>
                <p className="text-xs text-[#F1F5F9]/70">لطفاً چند لحظه صبر کنید تا تراکنش تایید شود.</p>
              </div>
            )}

            {paymentStep === 'success' && (
              <div className="py-8 text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-white">پرداخت موفقیت‌آمیز بود! 🎉</h3>
                  <p className="text-xs text-[#F1F5F9]/80">
                    اشتراک <span className="font-bold text-[#8B5CF6]">{selectedPlanForCheckout.name}</span> برای راحیل عزیز فعال شد و محدودیت‌ها برداشته شد.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setPricingModalOpen(false);
                    navigateTo('dashboard');
                  }}
                  className="w-full py-4 bg-[#8B5CF6] hover:bg-[#F1F5F9] text-white rounded-2xl font-bold text-sm shadow-xl transition-all"
                >
                  بازگشت به داشبورد راحیل
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    <header className="flex min-h-16 items-center justify-end border-b border-border px-4"><OrganizationServices business={"پلتفرم ساخت پرامپت برای ساخت تصویر با هو"} /></header>
</div>
  );
}
