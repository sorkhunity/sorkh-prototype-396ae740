import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, User, ShieldAlert, LogIn, UserPlus, 
  CheckCircle2, Clock, Star, Flame, Award, Heart, MessageSquare, 
  Send, RefreshCw, ChevronLeft, Lock, ArrowRight, Settings, Trash2
} from 'lucide-react';
import { Course, PromptItem, UserProfile } from './types';
import AdminPanel from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { CourseCatalog } from './components/CourseCatalog';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('behesht_current_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'ai' | 'admin'>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // AI Prompt Studio state
  const [promptIdea, setPromptIdea] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedPrompts, setSavedPrompts] = useState<PromptItem[]>(() => {
    try {
      const saved = localStorage.getItem('behesht_saved_prompts');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: '1',
        rawIdea: 'گربه جادویی با کلاه جادوگری در کهکشان',
        englishPrompt: 'A cute chibi magical cat wearing a wizard hat in a sparkling galaxy, pastel colors, 8k resolution, magical lighting --ar 1:1',
        tags: ['فانتزی', 'حیوانات', 'کهکشان'],
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        rawIdea: 'شهر آینده با ماشین‌های پرنده و نئون',
        englishPrompt: 'Futuristic cyberpunk city at night, neon glowing lights, flying cars, vibrant pink and cyan colors, cinematic lighting, highly detailed',
        tags: ['سایبرپانک', 'شهر', 'آینده'],
        createdAt: new Date(Date.now() - 3600000).toISOString()
      }
    ];
  });

  // Chibi Cat Helper state
  const [catMood, setCatMood] = useState<'happy' | 'sleepy' | 'curious' | 'excited'>('happy');
  const [catAccessory, setCatAccessory] = useState<'wizard' | 'crown' | 'headphones' | 'none'>('wizard');
  const [catColor, setCatColor] = useState<'orange' | 'purple' | 'pink' | 'blue'>('purple');
  const [catMessage, setCatMessage] = useState('سلام راحیل! من مینی‌گربه دستیارت هستم. آماده‌ای بهترین پرامپت‌ها رو بسازیم؟ 🐾');

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('behesht_current_user', JSON.stringify(currentUser));
      // If admin phone 09934814801, ensure role is admin
      if (currentUser.phone === '09934814801' && currentUser.role !== 'admin') {
        const adminUser = { ...currentUser, role: 'admin' as const };
        setCurrentUser(adminUser);
        localStorage.setItem('behesht_current_user', JSON.stringify(adminUser));
      }
    } else {
      localStorage.removeItem('behesht_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('behesht_saved_prompts', JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setAuthModalOpen(false);
    if (user.phone === '09934814801' || user.role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('home');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('home');
  };

  const handleGeneratePrompt = async () => {
    if (!promptIdea.trim()) return;
    setIsGenerating(true);
    try {
      // Simulate AI generation with intelligent prompt expansion
      await new Promise(r => setTimeout(r, 1200));
      const enhanced = `High quality digital art of ${promptIdea}, vibrant colors, highly detailed, cinematic lighting, trending on artstation, masterpiece, 8k resolution, professional digital illustration --ar 16:9`;
      setGeneratedPrompt(enhanced);
      
      const newItem: PromptItem = {
        id: Date.now().toString(),
        rawIdea: promptIdea,
        englishPrompt: enhanced,
        tags: ['خلاقانه', 'هوش مصنوعی', 'پرامپت'],
        createdAt: new Date().toISOString()
      };
      setSavedPrompts([newItem, ...savedPrompts]);
      setCatMood('excited');
      setCatMessage('آفرین! پرامپت حرفه‌ای شما با موفقیت ساخته شد و ذخیره گردید! ✨');
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const coursesList: Course[] = [
    {
      id: 'c1',
      title: 'مبانی پرامپت‌نویسی جادویی',
      description: 'یاد بگیرید چطور دقیقاً آنچه در فکر دارید را به هوش مصنوعی بگویید تا تصاویر شگفت‌انگیز خلق کند.',
      coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
      lessonsCount: 6,
      duration: '۴۵ دقیقه',
      progress: 65,
      category: 'مقدماتی'
    },
    {
      id: 'c2',
      title: 'هنر دیجیتال و طراحی کاراکتر فانتزی',
      description: 'ساخت کاراکترهای چیبی، انیمه‌ای و فانتزی با دستورات پیشرفته در ابزارهای تصویرساز.',
      coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
      lessonsCount: 8,
      duration: '۶۰ دقیقه',
      progress: 20,
      category: 'پیشرفته'
    },
    {
      id: 'c3',
      title: 'داستان‌نویسی و تولید محتوا با هوش مصنوعی',
      description: 'چگونه از هوش مصنوعی به عنوان دستیار خلاق برای نوشتن داستان، شعر و مقاله استفاده کنیم.',
      coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
      lessonsCount: 5,
      duration: '۳۵ دقیقه',
      progress: 0,
      category: 'عمومی'
    }
  ];

  return (
    <div className="min-h-dvh bg-[#201658] text-[#F9E8C9] font-sans selection:bg-[#1D24CA] selection:text-white" dir="rtl">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#201658]/95 backdrop-blur-md border-b border-[#98ABEE]/20 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1D24CA] to-[#98ABEE] flex items-center justify-center text-white font-black shadow-md border border-[#98ABEE]/40 overflow-hidden">
            <img 
              src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
              alt="بهشت پرامپت" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              بهشت پرامپت <span className="text-xs bg-[#1D24CA] text-white px-2 py-0.5 rounded-full">راحیل</span>
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 bg-[#1A1145] p-1.5 rounded-2xl border border-[#98ABEE]/20 shadow-inner">
          <button 
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'home' ? 'bg-[#1D24CA] text-white shadow-md' : 'text-[#F9E8C9]/80 hover:text-white hover:bg-[#98ABEE]/10'}`}
          >
            داشبورد اصلی
          </button>
          <button 
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'courses' ? 'bg-[#1D24CA] text-white shadow-md' : 'text-[#F9E8C9]/80 hover:text-white hover:bg-[#98ABEE]/10'}`}
          >
            دوره‌ها و آموزش
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'ai' ? 'bg-[#1D24CA] text-white shadow-md' : 'text-[#F9E8C9]/80 hover:text-white hover:bg-[#98ABEE]/10'}`}
          >
            استودیوی پرامپت
          </button>
          {currentUser && (currentUser.phone === '09934814801' || currentUser.role === 'admin') && (
            <button 
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'admin' ? 'bg-amber-600 text-white shadow-md' : 'text-amber-300 hover:text-white hover:bg-amber-500/20'}`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              پنل مدیریت (ادمین)
            </button>
          )}
        </nav>

        {/* User Auth or Profile Avatar Button */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3 bg-[#1A1145] border border-[#98ABEE]/30 px-3 py-1.5 rounded-2xl shadow-md">
              <div 
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (currentUser.phone === '09934814801' || currentUser.role === 'admin') {
                    setActiveTab('admin');
                  } else {
                    setAuthModalOpen(true);
                  }
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#1D24CA] text-white flex items-center justify-center font-bold text-xs shadow">
                  {currentUser.name ? currentUser.name.charAt(0) : 'ک'}
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-black text-white">{currentUser.name}</div>
                  <div className="text-[10px] text-[#98ABEE]">{currentUser.plan || 'رایگان'}</div>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                title="خروج"
                className="text-xs text-rose-300 hover:text-rose-100 px-2 py-1 bg-rose-500/20 rounded-xl transition-colors"
              >
                خروج
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="px-4 py-2 rounded-xl bg-[#1D24CA] hover:bg-[#1D24CA]/80 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>ورود</span>
              </button>
              <button 
                onClick={() => { setAuthMode('register'); setAuthModalOpen(true); }}
                className="px-4 py-2 rounded-xl bg-[#98ABEE]/20 hover:bg-[#98ABEE]/30 border border-[#98ABEE]/40 text-[#F9E8C9] text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#98ABEE]" />
                <span>ثبت نام</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Subheader Navigation */}
      <div className="md:hidden flex items-center justify-around bg-[#1A1145] border-b border-[#98ABEE]/20 px-2 py-2 text-xs">
        <button 
          onClick={() => setActiveTab('home')}
          className={`px-3 py-1.5 rounded-lg font-bold ${activeTab === 'home' ? 'bg-[#1D24CA] text-white' : 'text-[#F9E8C9]'}`}
        >
          داشبورد
        </button>
        <button 
          onClick={() => setActiveTab('courses')}
          className={`px-3 py-1.5 rounded-lg font-bold ${activeTab === 'courses' ? 'bg-[#1D24CA] text-white' : 'text-[#F9E8C9]'}`}
        >
          دوره‌ها
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={`px-3 py-1.5 rounded-lg font-bold ${activeTab === 'ai' ? 'bg-[#1D24CA] text-white' : 'text-[#F9E8C9]'}`}
        >
          پرامپت ساز
        </button>
        {currentUser && (currentUser.phone === '09934814801' || currentUser.role === 'admin') && (
          <button 
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1.5 rounded-lg font-bold ${activeTab === 'admin' ? 'bg-amber-600 text-white' : 'text-amber-300'}`}
          >
            مدیریت
          </button>
        )}
      </div>

      {/* Main Content View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {activeTab === 'admin' ? (
          <AdminPanel currentUser={currentUser || { id: 'guest', name: 'مهمان', phone: '', email: '', age: 16, plan: 'رایگان', streak: 0, role: 'user', registeredAt: new Date().toISOString() }} />
        ) : activeTab === 'courses' ? (
          <CourseCatalog 
            courses={mockCourses}
            onSelectCourse={setSelectedCourse}
            userPlan={user?.plan || 'free'}
            onUpgradeClick={() => {
              setActiveTab('pricing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) :
          <CourseCatalog 
            courses={coursesList} 
            onSelectCourse={(c) => {
              setSelectedCourse(c);
              setActiveTab('home');
            }} 
          />
        ) : activeTab === 'ai' ? (
          <div className="space-y-8 pb-12">
            {/* AI Generator Hero */}
            <div className="bg-gradient-to-r from-[#201658] via-[#1D24CA]/80 to-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute -end-10 -top-10 w-64 h-64 bg-[#98ABEE]/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#98ABEE]/30 border border-[#98ABEE]/50 px-3 py-1 rounded-full text-[#F9E8C9] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#98ABEE]" />
                  <span>هوش مصنوعی پیشرفته پرامپت‌نویس</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black">
                  تبدیل ایده ساده به <span className="text-[#98ABEE]">پرامپت جادویی</span>
                </h1>
                <p className="text-[#F9E8C9]/80 text-sm leading-relaxed">
                  ایده خود را به زبان ساده بنویسید تا هوش مصنوعی آن را به یک پرامپت حرفه‌ای و استاندارد برای تولید تصویر و متن تبدیل کند.
                </p>
              </div>
            </div>

            {/* Prompt Form & Box */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#98ABEE]" />
                  ایده خود را وارد کنید
                </h3>
                
                <div className="space-y-3">
                  <label htmlFor="prompt-idea-input" className="text-xs font-bold text-[#F9E8C9]/80 block">متن ایده یا توصیف ذهنی:</label>
                  <textarea 
                    id="prompt-idea-input"
                    rows={4}
                    value={promptIdea}
                    onChange={(e) => setPromptIdea(e.target.value)}
                    placeholder="مثلا: یک ربات کوچک دوست‌داشتنی که در باغچه گل می‌کارد..."
                    className="w-full bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl p-4 text-white placeholder-[#F9E8C9]/40 text-sm focus:outline-none focus:border-[#98ABEE]"
                  ></textarea>
                </div>

                <button 
                  onClick={handleGeneratePrompt}
                  disabled={isGenerating || !promptIdea.trim()}
                  className="w-full py-4 bg-gradient-to-r from-[#1D24CA] to-[#98ABEE] text-[#201658] font-black rounded-2xl hover:opacity-95 transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin text-[#201658]" />
                      <span>در حال ساخت پرامپت جادویی...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-[#201658]" />
                      <span>ساخت پرامپت حرفه‌ای</span>
                    </>
                  )}
                </button>
              </div>

              {/* Result Preview Box */}
              <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black text-white flex items-center gap-2">
                      <Star className="w-5 h-5 text-[#98ABEE]" />
                      پرامپت انگلیسی خروجی
                    </h3>
                    {generatedPrompt && (
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(generatedPrompt);
                          alert('پرامپت با موفقیت کپی شد!');
                        }}
                        className="text-xs bg-[#1D24CA] text-white px-3 py-1.5 rounded-xl font-bold shadow-md hover:bg-[#1D24CA]/80 transition-colors"
                      >
                        کپی متن
                      </button>
                    )}
                  </div>

                  <div className="bg-[#1A1145] border border-[#98ABEE]/20 rounded-2xl p-4 min-h-[140px] flex items-center justify-center text-center">
                    {generatedPrompt ? (
                      <p className="font-mono text-sm text-[#F9E8C9] leading-relaxed select-all">
                        {generatedPrompt}
                      </p>
                    ) : (
                      <p className="text-xs text-[#F9E8C9]/50">
                        هنوز پرامپتی ساخته نشده است. ایده خود را در کادر سمت چپ وارد کنید و دکمه ساخت را بزنید.
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#98ABEE]/20 text-xs text-[#F9E8C9]/60 flex items-center justify-between">
                  <span>ذخیره شده در آرشیو شخصی</span>
                  <span>تعداد کل پرامپت‌ها: {savedPrompts.length}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Home Dashboard */
          <div className="space-y-10 pb-16">
            {/* Hero Banner */}
            <div className="relative bg-gradient-to-r from-[#201658] via-[#1D24CA]/90 to-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-12 text-white overflow-hidden shadow-2xl">
              <div className="absolute -end-16 -bottom-16 w-80 h-80 bg-[#98ABEE]/15 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-2xl space-y-6">
                <div className="inline-flex items-center gap-2 bg-[#98ABEE]/30 border border-[#98ABEE]/50 px-3.5 py-1.5 rounded-full text-[#F9E8C9] text-xs font-bold">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>آکادمی هوش مصنوعی و هنر دیجیتال نوجوانان</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                  به دنیای خلق جادو با <span className="text-[#98ABEE]">هوش مصنوعی</span> خوش آمدید
                </h1>
                <p className="text-[#F9E8C9]/80 text-sm sm:text-base leading-relaxed">
                  اینجا جایی است که ایده‌های خلاقانه شما به تصاویر بی‌نظیر، داستان‌های شگفت‌انگیز و پرامپت‌های حرفه‌ای تبدیل می‌شوند.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab('ai')}
                    className="px-6 py-3.5 bg-[#98ABEE] hover:bg-[#98ABEE]/90 text-[#201658] font-black rounded-2xl shadow-xl transition-all flex items-center gap-2 text-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>شروع ساخت پرامپت</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('courses')}
                    className="px-6 py-3.5 bg-[#1A1145]/80 hover:bg-[#1A1145] border border-[#98ABEE]/40 text-white font-bold rounded-2xl shadow-xl transition-all flex items-center gap-2 text-sm"
                  >
                    <BookOpen className="w-4 h-4 text-[#98ABEE]" />
                    <span>مشاهده دوره‌ها</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
                <div className="flex items-center justify-between text-[#98ABEE]">
                  <span className="text-xs font-bold">استریک یادگیری</span>
                  <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-3xl font-black">{currentUser?.streak || 7} روز مداوم</div>
                <p className="text-xs text-[#F9E8C9]/60">عالی پیش می‌روید! هر روز یک درس جدید</p>
              </div>

              <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
                <div className="flex items-center justify-between text-[#98ABEE]">
                  <span className="text-xs font-bold">مینی‌درس‌های تکمیل‌شده</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-3xl font-black">۴ از ۶ درس</div>
                <p className="text-xs text-[#F9E8C9]/60">پیشرفت کل دوره: ۶۸٪</p>
              </div>

              <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
                <div className="flex items-center justify-between text-[#98ABEE]">
                  <span className="text-xs font-bold">سطح حساب کاربری</span>
                  <Award className="w-5 h-5 text-[#98ABEE]" />
                </div>
                <div className="text-2xl font-black text-[#F9E8C9]">{currentUser?.plan || 'حرفه‌ای پرو'}</div>
                <p className="text-xs text-[#F9E8C9]/60">دسترسی کامل به تمام ابزارها</p>
              </div>
            </div>

            {/* Featured Courses Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-[#98ABEE]" />
                  دوره‌های پیشنهادی برای شما
                </h2>
                <button 
                  onClick={() => setActiveTab('courses')}
                  className="text-xs text-[#98ABEE] hover:underline font-bold flex items-center gap-1"
                >
                  <span>مشاهده همه دوره‌ها</span>
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coursesList.slice(0, 3).map((c) => (
                  <div 
                    key={c.id} 
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveTab('courses')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveTab('courses');
                      }
                    }}
                    className="group bg-[#201658] border border-[#98ABEE]/30 rounded-3xl overflow-hidden shadow-xl hover:border-[#1D24CA] transition-all cursor-pointer flex flex-col focus:outline-none focus:ring-2 focus:ring-[#98ABEE]"
                  >
                    <div className="relative h-40 w-full overflow-hidden">
                      <img src={c.coverImage} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 end-3 bg-[#201658]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#98ABEE] border border-[#98ABEE]/40">
                        {c.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-3 flex-1 flex flex-col justify-between text-start">
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-white group-hover:text-[#98ABEE] transition-colors">{c.title}</h3>
                        <p className="text-xs text-[#F9E8C9]/70 line-clamp-2">{c.description}</p>
                      </div>
                      <div className="pt-3 border-t border-[#98ABEE]/20 flex items-center justify-between text-xs text-[#F9E8C9]/80">
                        <span>{c.duration}</span>
                        <span className="text-[#98ABEE] font-bold group-hover:underline">شروع یادگیری ←</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chibi Pixel Cat Assistant (Bottom of Dashboard) */}
            <div className="bg-gradient-to-r from-[#1A1145] via-[#201658] to-[#1A1145] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute -start-10 -bottom-10 w-48 h-48 bg-[#1D24CA]/20 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                {/* Chibi Cat Avatar / Illustration */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-[#1D24CA] to-[#98ABEE] p-1 shadow-xl flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-[22px] bg-[#201658] overflow-hidden relative flex items-center justify-center">
                    <img 
                      src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                      alt="گربه چیبی پیکسلی" 
                      className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute bottom-1 right-1 bg-amber-500 text-[#201658] font-black text-[10px] px-2 py-0.5 rounded-full shadow">
                      🐾 مینی‌گربه
                    </div>
                  </div>
                </div>

                {/* Speech Bubble & Controls */}
                <div className="flex-1 space-y-4 text-center md:text-right">
                  <div className="bg-[#201658] border border-[#98ABEE]/30 p-4 rounded-2xl shadow-inner relative">
                    <div className="text-xs font-bold text-[#98ABEE] mb-1">دستیار هوشمند شما (گربه چیبی پیکسلی):</div>
                    <p className="text-sm font-medium text-white leading-relaxed">
                      "{catMessage}"
                    </p>
                  </div>

                  {/* Customization Options */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
                    <span className="text-xs text-[#F9E8C9]/70 font-bold ml-1">شخصی‌سازی گربه:</span>
                    
                    <button 
                      onClick={() => {
                        setCatMood('happy');
                        setCatMessage('میو! من الان خیلی شاد و پرانرژی هستم! 🐱✨');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${catMood === 'happy' ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/20 text-[#98ABEE]'}`}
                    >
                      شاد 😊
                    </button>

                    <button 
                      onClick={() => {
                        setCatMood('curious');
                        setCatMessage('دارم به پرامپت‌های جدیدی که می‌سازی فکر می‌کنم! 🧐');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${catMood === 'curious' ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/20 text-[#98ABEE]'}`}
                    >
                      کنجکاو 🕵️‍♂️
                    </button>

                    <button 
                      onClick={() => {
                        setCatMood('sleepy');
                        setCatMessage('ززز... بعد از کلی یادگیری، یک چرت کوچک لازمه! 😴💤');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${catMood === 'sleepy' ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/20 text-[#98ABEE]'}`}
                    >
                      خواب‌آلود 💤
                    </button>

                    <button 
                      onClick={() => {
                        setCatMood('excited');
                        setCatMessage('هووی! آماده‌ای رکورد استریک رو بشکنی؟ 🚀🔥');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${catMood === 'excited' ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/20 text-[#98ABEE]'}`}
                    >
                      هیجان‌زده 🎉
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Global Footer (Included for entire project) */}
      <footer className="bg-[#1A1145] border-t border-[#98ABEE]/20 text-[#F9E8C9]/80 py-12 px-4 sm:px-8 mt-16" dir="rtl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1D24CA] to-[#98ABEE] flex items-center justify-center text-white font-black shadow-md">
                🐾
              </div>
              <span className="text-base font-black text-white">بهشت پرامپت راحیل</span>
            </div>
            <p className="text-xs text-[#F9E8C9]/70 leading-relaxed">
              پلتفرم تخصصی آموزش هوش مصنوعی و پرامپت‌نویسی برای نوجوانان خلاق و هنرمند.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">بخش‌های سایت</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">داشبورد اصلی</button></li>
              <li><button onClick={() => setActiveTab('courses')} className="hover:text-white transition-colors">مینی‌درس‌های تخصصی</button></li>
              <li><button onClick={() => setActiveTab('ai')} className="hover:text-white transition-colors">استودیوی پرامپت</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">پشتیبانی و ارتباط</h4>
            <p className="text-xs text-[#F9E8C9]/70 leading-relaxed">
              شماره پشتیبانی مدیر: <span className="text-[#98ABEE] font-mono font-bold">09934814801</span>
            </p>
            <p className="text-xs text-[#F9E8C9]/70">
              ایمیل: support@prompt.ir
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">خدمات سازمان‌ها</h4>
            <p className="text-xs text-[#F9E8C9]/70 leading-relaxed">
              ارائه کارگاه‌های آموزشی هوش مصنوعی برای مدارس، آموزشگاه‌ها و سازمان‌های فرهنگی.
            </p>
            <div className="pt-2">
              <span className="inline-block bg-[#98ABEE]/20 text-[#98ABEE] border border-[#98ABEE]/40 px-3 py-1 rounded-full text-xs font-bold">
                خدمات سازمان‌ها فعال است
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[#98ABEE]/15 text-center text-xs text-[#F9E8C9]/50">
          تمامی حقوق این سامانه متعلق به بهشت پرامپت (راحیل احمدی) می‌باشد © ۱۴۰۳
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
}
