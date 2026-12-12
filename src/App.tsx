import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Sparkles, CheckCircle2, Clock, User, LogOut, 
  ChevronRight, Play, Award, Search, Plus, Trash2, Edit3, 
  FileText, Shield, Star, RefreshCw, AlertCircle, Compass, 
  Settings, Check, Compass as CompassIcon, Video, CheckSquare,
  HelpCircle, ChevronDown, ArrowRight
} from 'lucide-react';
import { Course, PromptItem, UserProfile } from './types';

// Catalog image for education
const HERO_IMAGE = "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'ai_prompts' | 'profile' | 'pricing'>('dashboard');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingUser, setLoadingUser] = useState<boolean>(true);
  
  // Courses state
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // AI Prompts state
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [newIdea, setNewIdea] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Initialize or fetch user profile and seeded data
  useEffect(() => {
    const initApp = async () => {
      try {
        setLoadingUser(true);
        let actorId = '';
        try {
          const me = await auth.me();
          actorId = me.actorId;
        } catch {
          actorId = 'default_user_1';
        }

        const profiles = await db.query('user_profiles', { limit: 1 });
        if (profiles.rows && profiles.rows.length > 0) {
          setUser(profiles.rows[0] as unknown as UserProfile);
        } else {
          const newProfile = await db.insert('user_profiles', {
            name: 'سارا احمدی',
            phone: '09123456789',
            email: 'sara.ahmadi@example.com',
            age: 22,
            plan: 'حرفه‌ای',
            streak: 7,
            role: 'user',
            registeredAt: new Date().toISOString(),
            currentCourse: 'هوش مصنوعی مقدماتی تا پیشرفته',
            courseProgress: 45
          });
          setUser(newProfile as unknown as UserProfile);
        }

        // Seed initial courses if empty
        const courseRows = await db.query('courses', { limit: 10 });
        if (courseRows.rows.length === 0) {
          const sampleCourses = [
            {
              title: 'مبانی هوش مصنوعی و یادگیری ماشین',
              description: 'آشنایی کامل با مفاهیم هوش مصنوعی، یادگیری ماشین و شبکه‌های عصبی با مثال‌های کاربردی.',
              coverImage: HERO_IMAGE,
              lessonsCount: 16,
              duration: '۸ ساعت',
              progress: 60,
              category: 'فنی و مهندسی'
            },
            {
              title: 'تسلط بر پرامپت‌نویسی پیشرفته (Prompt Engineering)',
              description: 'چگونه بهترین نتایج را از مدل‌های زبانی بزرگ مثل ChatGPT و Claude بگیریم.',
              coverImage: HERO_IMAGE,
              lessonsCount: 12,
              duration: '۵ ساعت',
              progress: 30,
              category: 'هوش مصنوعی'
            },
            {
              title: 'برنامه‌نویسی پایتون برای تحلیل داده',
              description: 'یادگیری پایتون از صفر، کتابخانه‌های Pandas و Numpy و مصورسازی اطلاعات.',
              coverImage: HERO_IMAGE,
              lessonsCount: 24,
              duration: '۱۵ ساعت',
              progress: 10,
              category: 'برنامه‌نویسی'
            },
            {
              title: 'طراحی رابط کاربری (UI/UX) با فیگما',
              description: 'اصول طراحی تجربه کاربر، وایرفریمینگ، دیزاین سیستم و پروتوتایپینگ حرفه‌ای.',
              coverImage: HERO_IMAGE,
              lessonsCount: 20,
              duration: '۱۲ ساعت',
              progress: 0,
              category: 'طراحی'
            }
          ];
          for (const c of sampleCourses) {
            await db.insert('courses', c);
          }
          const refetched = await db.query('courses', { limit: 10 });
          setCourses(refetched.rows as unknown as Course[]);
        } else {
          setCourses(courseRows.rows as unknown as Course[]);
        }
        setCoursesLoading(false);

        // Fetch AI prompts
        const promptRows = await db.query('ai_prompts', { limit: 20, order: { field: 'created_at', dir: 'desc' } });
        setprompts(promptRows.rows as unknown as PromptItem[]);

      } catch (err) {
        console.error('Error initializing app:', err);
      } finally {
        setLoadingUser(false);
      }
    };

    initApp();

    const unsubCourses = db.subscribe('courses', () => {
      db.query('courses', { limit: 10 }).then(res => setCourses(res.rows as unknown as Course[]));
    });
    const unsubPrompts = db.subscribe('ai_prompts', () => {
      db.query('ai_prompts', { limit: 20, order: { field: 'created_at', dir: 'desc' } }).then(res => setprompts(res.rows as unknown as PromptItem[]));
    });

    return () => {
      unsubCourses();
      unsubPrompts();
    };
  }, []);

  const handleGeneratePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdea.trim()) return;
    setAiLoading(true);
    setAiError(null);

    try {
      const promptText = `Convert the following Persian course topic or study prompt idea into a professional, highly optimized English prompt for AI generative models. Idea: "${newIdea}". Return only the English prompt text in a clear format.`;
      const generated = await ai.generate(promptText);
      const cleanedPrompt = generated.trim().replace(/^`{3}[a-z]*\s*/i, '').replace(/`{3}\s*$/, '').trim();

      const newRow = await db.insert('ai_prompts', {
        rawIdea: newIdea,
        englishPrompt: cleanedPrompt || `Create an expert curriculum and exercises for: ${newIdea}`,
        tags: ['هوش مصنوعی', 'آموزشی'],
        createdAt: new Date().toLocaleDateString('fa-IR')
      });

      setprompts(prev => [newRow as unknown as PromptItem, ...prev]);
      setNewIdea('');
      showToast('پرامپت هوشمند با موفقیت ساخته شد!');
    } catch (err) {
      console.error(err);
      setAiError('خطا در تولید هوش مصنوعی. لطفاً دوباره تلاش کنید.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleDeletePrompt = async (id: string) => {
    try {
      await db.remove('ai_prompts', id);
      setprompts(prev => prev.filter(p => p.id !== id));
      showToast('پرامپت حذف شد.');
    } catch (err) {
      console.error(err);
      showToast('خطا در حذف پرامپت');
    }
  };

  const filteredCourses = courses.filter(c => {
    const matchCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (loadingUser) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-slate-50 text-slate-800">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium">در حال بارگذاری آکادمی...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-800" dir="rtl">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-fade-in text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-base text-slate-900">آکادمی هوش‌پلاس</h1>
                <p className="text-xs text-slate-500">یادگیری هوشمند نسل آینده</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('dashboard')} 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                داشبورد
              </button>
              <button 
                onClick={() => setActiveTab('courses')} 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'courses' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                دوره‌های آموزشی
              </button>
              <button 
                onClick={() => setActiveTab('ai_prompts')} 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${activeTab === 'ai_prompts' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                دستیار پرامپت هوش مصنوعی
              </button>
              <button 
                onClick={() => setActiveTab('pricing')} 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'pricing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                تعرفه‌ها و اشتراک
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div 
              onClick={() => setActiveTab('profile')} 
              className="flex items-center gap-3 p-1.5 pe-3 rounded-full hover:bg-slate-100 cursor-pointer transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                {user?.name ? user.name.charAt(0) : 'ک'}
              </div>
              <div className="hidden sm:block text-start">
                <p className="text-xs font-bold text-slate-900">{user?.name || 'کاربر مهمان'}</p>
                <p className="text-[11px] text-emerald-600 font-medium">اشتراک {user?.plan || 'عادی'}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Bar */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-2 flex justify-around text-xs font-medium text-slate-600">
        <button onClick={() => setActiveTab('dashboard')} className={`p-2 flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-emerald-600 font-bold' : ''}`}>
          <Compass className="w-5 h-5" />
          داشبورد
        </button>
        <button onClick={() => setActiveTab('courses')} className={`p-2 flex flex-col items-center gap-1 ${activeTab === 'courses' ? 'text-emerald-600 font-bold' : ''}`}>
          <BookOpen className="w-5 h-5" />
          دوره‌ها
        </button>
        <button onClick={() => setActiveTab('ai_prompts')} className={`p-2 flex flex-col items-center gap-1 ${activeTab === 'ai_prompts' ? 'text-emerald-600 font-bold' : ''}`}>
          <Sparkles className="w-5 h-5" />
          پرامپت AI
        </button>
        <button onClick={() => setActiveTab('pricing')} className={`p-2 flex flex-col items-center gap-1 ${activeTab === 'pricing' ? 'text-emerald-600 font-bold' : ''}`}>
          <Award className="w-5 h-5" />
          تعرفه‌ها
        </button>
        <button onClick={() => setActiveTab('profile')} className={`p-2 flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-emerald-600 font-bold' : ''}`}>
          <User className="w-5 h-5" />
          پروفایل
        </button>
      </div>

      {/* Main Content View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Banner with Catalog Image */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl">
              <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
                <img src={HERO_IMAGE} alt="Education Hero" className="w-full h-full object-cover object-center" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/80 to-transparent z-10"></div>
              
              <div className="relative z-20 p-8 sm:p-12 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  مسیر یادگیری هوشمند شما فعال است
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  سلام {user?.name || 'دانشجو'}، آماده یادگیری مهارت‌های جدید هستی؟
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  امروز می‌توانید دوره‌های هوش مصنوعی و برنامه‌نویسی را ادامه دهید یا با دستیار هوشمند پرامپت‌های اختصاصی بسازید.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button 
                    onClick={() => setActiveTab('courses')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-2 text-sm"
                  >
                    ادامه دوره فعلی
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('ai_prompts')}
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium px-6 py-3 rounded-xl transition-all flex items-center gap-2 text-sm backdrop-blur-sm"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    تولید پرامپت با هوش مصنوعی
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">{courses.length}</p>
                  <p className="text-xs text-slate-500 font-medium">دوره‌های در دسترس</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <FlameIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">{user?.streak || 7} روز</p>
                  <p className="text-xs text-slate-500 font-medium">زنجیره مطالعه پیوسته</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">۴۵٪</p>
                  <p className="text-xs text-slate-500 font-medium">پیشرفت کلی دوره</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">{prompts.length}</p>
                  <p className="text-xs text-slate-500 font-medium">پرامپت‌های ساخته‌شده</p>
                </div>
              </div>
            </div>

            {/* Getting Started Checklist */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">چک‌لیست شروع یادگیری</h3>
                  <p className="text-xs text-slate-500">گام‌های اولیه برای تسلط کامل بر مهارت‌های جدید</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  ۳ از ۴ تکمیل شده
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-slate-900 line-through">تکمیل پروفایل کاربری و ثبت‌نام در آکادمی</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-bold">تکمیل‌شده</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-slate-900 line-through">انتخاب اولین دوره هوش مصنوعی و مشاهده درس اول</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-bold">تکمیل‌شده</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-slate-900 line-through">تولید اولین پرامپت هوشمند با دستیار هوش مصنوعی</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-bold">تکمیل‌شده</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 bg-white"></div>
                    <span className="text-sm font-medium text-slate-800">شرکت در آزمون ارزیابی مهارت هفتگی</span>
                  </div>
                  <button onClick={() => showToast('آزمون هفتگی به‌زودی برگزار می‌شود')} className="text-xs text-emerald-600 font-bold hover:underline">
                    شروع آزمون
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Courses Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">دوره‌های پیشنهادی برای شما</h3>
                <button onClick={() => setActiveTab('courses')} className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                  مشاهده همه دوره‌ها
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.slice(0, 3).map(course => (
                  <div key={course.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                    <div className="relative h-44 bg-slate-100 overflow-hidden">
                      <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 start-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full font-medium">
                        {course.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-900 text-base line-clamp-1">{course.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{course.description}</p>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="flex items-center gap-1"><Video className="w-3.5 h-3.5" /> {course.lessonsCount} درس</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${course.progress}%` }}></div>
                        </div>
                        <button 
                          onClick={() => {
                            setActiveTab('courses');
                            showToast(`ورود به دوره: ${course.title}`);
                          }}
                          className="w-full py-2 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-800 rounded-xl font-medium text-xs transition-colors"
                        >
                          {course.progress > 0 ? 'ادامه یادگیری' : 'شروع یادگیری'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* COURSES CATALOG VIEW */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900">دوره‌های آموزشی آکادمی</h2>
                <p className="text-xs text-slate-500 mt-1">مهارت‌های بازار کار را با بهترین اساتید و سرفصل‌های به‌روز بیاموزید.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="جستجوی دوره..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 ps-9 pe-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500 shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pb-2">
              {['all', 'فنی و مهندسی', 'هوش مصنوعی', 'برنامه‌نویسی', 'طراحی'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${selectedCategory === cat ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  {cat === 'all' ? 'همه دوره‌ها' : cat}
                </button>
              ))}
            </div>

            {coursesLoading ? (
              <div className="py-20 text-center text-slate-500 text-sm">در حال بارگذاری دوره‌ها...</div>
            ) : filteredCourses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-800 text-base">دوره‌ای یافت نشد</h4>
                <p className="text-xs text-slate-500">لطفاً کلیدواژه یا دسته‌بندی دیگری را امتحان کنید.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                  <div key={course.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 start-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full font-medium">
                        {course.category}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-900 text-base">{course.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{course.description}</p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                          <span className="flex items-center gap-1"><Video className="w-4 h-4 text-emerald-600" /> {course.lessonsCount} درس ویدئویی</span>
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-emerald-600" /> {course.duration}</span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-600 font-medium pt-1">
                          <span>پیشرفت شما: {course.progress}%</span>
                          <span className="text-emerald-600 font-bold">{course.progress === 100 ? 'تکمیل‌شده' : 'در حال یادگیری'}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div className="bg-emerald-600 h-full rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }}></div>
                        </div>

                        <button 
                          onClick={() => {
                            const newProg = course.progress >= 100 ? 0 : course.progress + 25;
                            db.update('courses', course.id, { progress: newProg }).then(() => {
                              setCourses(prev => prev.map(c => c.id === course.id ? { ...c, progress: newProg } : c));
                              showToast(`پیشرفت دوره «${course.title}» به ${newProg}% به‌روز شد.`);
                            });
                          }}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium text-xs transition-colors shadow-sm flex items-center justify-center gap-2"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {course.progress > 0 ? 'ادامه ویدئوی آموزشی' : 'شروع اولین درس'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AI PROMPTS GENERATOR VIEW */}
        {activeTab === 'ai_prompts' && (
          <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 space-y-3">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  موتور هوش مصنوعی داخلی
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">دستیار هوشمند پرامپت‌نویسی آموزشی</h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                  ایده‌ی آموزشی یا سوال خود را به زبان ساده بنویسید تا هوش مصنوعی یک پرامپت حرفه‌ای و بهینه انگلیسی برای ساخت محتوا یا تمرین تولید کند.
                </p>

                <form onSubmit={handleGeneratePrompt} className="pt-4 space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input 
                      type="text" 
                      value={newIdea}
                      onChange={(e) => setNewIdea(e.target.value)}
                      placeholder="مثال: سوالات آزمون جاوا اسکریپت پیشرفته برای مصاحبه شغلی..."
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-400 backdrop-blur-sm"
                    />
                    <button 
                      type="submit" 
                      disabled={aiLoading || !newIdea.trim()}
                      className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-900 font-bold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm shrink-0"
                    >
                      {aiLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                          در حال تولید...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          تولید پرامپت هوشمند
                        </>
                      )}
                    </button>
                  </div>
                  {aiError && <p className="text-xs text-red-400">{aiError}</p>}
                </form>
              </div>
            </div>

            {/* Prompts History List */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">پرامپت‌های ذخیره‌شده‌ی شما ({prompts.length})</h3>

              {prompts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-base">هنوز پرامپتی نساخته‌اید</h4>
                  <p className="text-xs text-slate-500">اولین ایده خود را در کادر بالا وارد کنید تا توسط هوش مصنوعی پردازش شود.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {prompts.map(prompt => (
                    <div key={prompt.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 hover:border-emerald-200 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                          ایده اولیه: {prompt.rawIdea}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-400">{prompt.createdAt}</span>
                          <button 
                            onClick={() => handleDeletePrompt(prompt.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                            title="حذف پرامپت"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-mono text-slate-800 select-all" dir="ltr">
                        {prompt.englishPrompt}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex gap-1">
                          {prompt.tags?.map((t, i) => (
                            <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                              #{t}
                            </span>
                          ))}
                        </div>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(prompt.englishPrompt);
                            showToast('پرامپت در کلیپ‌بورد کپی شد!');
                          }}
                          className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                        >
                          کپی متن پرامپت
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRICING VIEW */}
        {activeTab === 'pricing' && (
          <div className="space-y-8 animate-fade-in max-w-5xl mx-auto py-4">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <h2 className="text-3xl font-extrabold text-slate-900">تعرفه‌ها و اشتراک‌های آکادمی</h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                با تهیه اشتراک ویژه به تمامی دوره‌های تخصصی، دستیار هوش مصنوعی و گواهینامه‌های معتبر دسترسی داشته باشید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">پایه</span>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">رایگان</h3>
                    <p className="text-xs text-slate-500 mt-1">مناسب برای شروع یادگیری عمومی</p>
                  </div>
                  <ul className="space-y-3 text-xs text-slate-700 pt-4 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> دسترسی به دوره‌های مقدماتی</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> ۵ بار استفاده از دستیار هوش مصنوعی</li>
                    <li className="flex items-center gap-2 text-slate-400"><span className="w-4 h-4 flex items-center justify-center font-bold">×</span> پشتیبانی اختصاصی</li>
                  </ul>
                </div>
                <button onClick={() => showToast('شما در طرح پایه هستید')} className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs transition-colors">
                  طرح فعلی شما
                </button>
              </div>

              <div className="bg-white rounded-3xl border-2 border-emerald-600 p-8 shadow-xl flex flex-col justify-between space-y-6 relative">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                  محبوب‌ترین انتخاب
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">حرفه‌ای</span>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-slate-900">۲۹۰,۰۰۰</span>
                      <span className="text-xs text-slate-500">تومان / ماهانه</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">مناسب برای متخصصان و جویندگان کار</p>
                  </div>
                  <ul className="space-y-3 text-xs text-slate-700 pt-4 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> دسترسی نامحدود به تمامی دوره‌ها</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> استفاده نامحدود از دستیار پرامپت هوش مصنوعی</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> گواهینامه معتبر پایان دوره</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> پشتیبانی اختصاصی و رفع اشکال</li>
                  </ul>
                </div>
                <button onClick={() => showToast('ارتقا به طرح حرفه‌ای با موفقیت انجام شد!')} className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs transition-colors shadow-lg shadow-emerald-600/30">
                  خرید و ارتقای اشتراک
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">سازمانی</span>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-slate-900">۷۹۰,۰۰۰</span>
                      <span className="text-xs text-slate-500">تومان / ماهانه</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">مناسب تیم‌ها و شرکت‌های فناور</p>
                  </div>
                  <ul className="space-y-3 text-xs text-slate-700 pt-4 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> همه امکانات طرح حرفه‌ای</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> پنل مدیریت تیم و گزارش پیشرفت</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> مشاور اختصاصی یادگیری</li>
                  </ul>
                </div>
                <button onClick={() => showToast('درخواست خرید اشتراک سازمانی ثبت شد')} className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors">
                  خرید اشتراک سازمانی
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE VIEW */}
        {activeTab === 'profile' && user && (
          <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-2xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{user.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">عضویت از {new Date(user.registeredAt).toLocaleDateString('fa-IR')}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">شماره تماس</span>
                  <p className="text-sm font-bold text-slate-900" dir="ltr">{user.phone}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">ایمیل</span>
                  <p className="text-sm font-bold text-slate-900" dir="ltr">{user.email}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">نوع اشتراک فعلی</span>
                  <p className="text-sm font-bold text-emerald-600">{user.plan}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">زنجیره مطالعه مداوم</span>
                  <p className="text-sm font-bold text-amber-600">{user.streak} روز متوالی</p>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  onClick={() => {
                    const newName = prompt('نام جدید خود را وارد کنید:', user.name);
                    if (newName) {
                      db.update('user_profiles', user.id, { name: newName }).then(() => {
                        setUser({ ...user, name: newName });
                        showToast('نام پروفایل با موفقیت به‌روز شد.');
                      });
                    }
                  }}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs transition-colors flex items-center gap-2"
                >
                  <Edit3 className="w-4 h-4" />
                  ویرایش اطلاعات پروفایل
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} آکادمی هوش‌پلاس. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-900 cursor-pointer" onClick={() => setActiveTab('courses')}>دوره‌ها</span>
            <span className="hover:text-slate-900 cursor-pointer" onClick={() => setActiveTab('ai_prompts')}>هوش مصنوعی</span>
            <span className="hover:text-slate-900 cursor-pointer" onClick={() => setActiveTab('pricing')}>تعرفه‌ها</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FlameIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.29 1.5-3.2z"></path>
    </svg>
  );
}
