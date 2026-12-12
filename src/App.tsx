import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, Compass, Bookmark, Award, User, 
  ArrowLeft, CheckCircle2, Play, Flame, Star, ShieldAlert,
  LogOut, Settings, CreditCard, Heart, HelpCircle, X, Check,
  ChevronLeft, Send, Plus, Lock, Smartphone, Mail, UserCheck
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  lessonsCount: number;
  duration: string;
  progress: number;
  category: string;
}

interface PromptItem {
  id: string;
  rawIdea: string;
  englishPrompt: string;
  tags: string[];
  createdAt: string;
}

interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: string;
  plan: string;
  streak: number;
  role: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'wizard' | 'catalog' | 'gallery' | 'pricing' | 'admin'>('dashboard');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('prompt_heaven_user');
    if (saved) {
      try { return JSON.parse(saved); } catch { return null; }
    }
    return null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('prompt_heaven_registered_users');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [
      { id: '1', name: 'راحیل احمدی', phone: '09934814801', email: 'rahil@example.com', age: '16', plan: 'حرفه‌ای پرو', streak: 7, role: 'admin' },
      { id: '2', name: 'سارا رضایی', phone: '09123456789', email: 'sara@example.com', age: '17', plan: 'رایگان', streak: 3, role: 'member' },
      { id: '3', name: 'علی اکبری', phone: '09198765432', email: 'ali@example.com', age: '15', plan: 'ویژه', streak: 5, role: 'member' }
    ];
  });

  const [courses, setCourses] = useState<Course[]>([
    {
      id: 'c1',
      title: 'مبانی پرامپت‌نویسی خلاقانه',
      description: 'یادگیری ساختارهای پایه برای تولید تصاویر خیره‌کننده با هوش مصنوعی',
      coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
      lessonsCount: 6,
      duration: '۱۵ دقیقه',
      progress: 65,
      category: 'مقدماتی'
    },
    {
      id: 'c2',
      title: 'استایل گوچی و مد دیجیتال',
      description: 'تکنیک‌های پیشرفته برای القای استایل‌های مد روز و لوکس به پرامپت‌ها',
      coverImage: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
      lessonsCount: 8,
      duration: '۲۰ دقیقه',
      progress: 20,
      category: 'پیشرفته'
    },
    {
      id: 'c3',
      title: 'نورپردازی سینمایی و فضاسازی اصفهان',
      description: 'چگونه جزئیات معماری و نورپردازی حرفه‌ای را در تصاویر زنده کنیم',
      coverImage: '/__l5e/assets-v1/99b3bd2c-5232-42e4-9bee-e40f1a11d992/prototype-real-estate.jpg',
      lessonsCount: 5,
      duration: '۱۲ دقیقه',
      progress: 0,
      category: 'تخصصی'
    }
  ]);

  const [prompts, setPrompts] = useState<PromptItem[]>([
    {
      id: 'p1',
      rawIdea: 'گربه با لباس گوچی در اصفهان',
      englishPrompt: 'A cute cat wearing Gucci outfit in Isfahan, cinematic lighting, 8k, highly detailed',
      tags: ['گربه', 'گوچی', 'اصفهان', 'سینمایی'],
      createdAt: '۱۴۰۳/۰۹/۱۰'
    }
  ]);

  // Auth Form State
  const [phoneInput, setPhoneInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [ageInput, setAgeInput] = useState('16');
  const [emailInput, setEmailInput] = useState('');

  // Save registered users when updated
  useEffect(() => {
    localStorage.setItem('prompt_heaven_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const handleLoginOrRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;

    const cleanedPhone = phoneInput.trim();
    const isAdmin = cleanedPhone === '09934814801';

    // Find if user already exists
    let existing = registeredUsers.find(u => u.phone === cleanedPhone);
    let currentUser: UserProfile;

    if (existing) {
      currentUser = { ...existing, role: isAdmin ? 'admin' : existing.role };
    } else {
      currentUser = {
        id: Date.now().toString(),
        name: nameInput.trim() || (isAdmin ? 'مدیر سیستم (راحیل)' : 'کاربر جدید'),
        phone: cleanedPhone,
        email: emailInput.trim() || 'user@promptheaven.ir',
        age: ageInput || '16',
        plan: isAdmin ? 'حرفه‌ای پرو' : 'رایگان',
        streak: 1,
        role: isAdmin ? 'admin' : 'member'
      };
      setRegisteredUsers(prev => [currentUser, ...prev]);
    }

    setUserProfile(currentUser);
    localStorage.setItem('prompt_heaven_user', JSON.stringify(currentUser));
    setAuthModalOpen(false);

    // Reset form
    setPhoneInput('');
    setNameInput('');
    setEmailInput('');

    if (isAdmin) {
      setActiveTab('admin');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setUserProfile(null);
    localStorage.removeItem('prompt_heaven_user');
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F1F5F9] font-sans selection:bg-[#8B5CF6]/30 selection:text-white flex flex-col justify-between" dir="rtl">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#1E1B4B]/90 backdrop-blur-md border-b border-[#8B5CF6]/20 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B5CF6] to-[#1E1B4B] p-0.5 shadow-md flex items-center justify-center">
            <img 
              src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg" 
              alt="بهشت پرامپت" 
              className="w-full h-full object-cover rounded-2xl opacity-90"
            />
          </div>
          <div>
            <span className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              بهشت پرامپت <Sparkles className="w-4 h-4 text-[#8B5CF6] animate-pulse" />
            </span>
            <span className="text-[11px] text-[#F1F5F9]/60 block">دستیار جادویی هوش مصنوعی راحیل</span>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#1E1B4B]/60 p-1.5 rounded-2xl border border-[#8B5CF6]/20">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'dashboard' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F1F5F9]/70 hover:text-white'}`}
          >
            داشبورد
          </button>
          <button 
            onClick={() => setActiveTab('wizard')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'wizard' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F1F5F9]/70 hover:text-white'}`}
          >
            جادوگر پرامپت ✨
          </button>
          <button 
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'catalog' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F1F5F9]/70 hover:text-white'}`}
          >
            کاتالوگ دوره‌ها
          </button>
          <button 
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'gallery' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F1F5F9]/70 hover:text-white'}`}
          >
            گالری پرامپت‌ها
          </button>
          <button 
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'pricing' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F1F5F9]/70 hover:text-white'}`}
          >
            تعرفه و پلن‌ها
          </button>
          {userProfile?.role === 'admin' && (
            <button 
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'admin' ? 'bg-[#8B5CF6] text-white shadow-md' : 'text-[#F9E8C9] hover:text-white'}`}
            >
              🔒 پنل مدیریت
            </button>
          )}
        </nav>

        {/* Auth / Profile Area */}
        <div className="flex items-center gap-3">
          {userProfile ? (
            <div className="flex items-center gap-2 bg-[#1E1B4B]/80 border border-[#8B5CF6]/30 px-3 py-1.5 rounded-2xl">
              <div className="w-8 h-8 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6] flex items-center justify-center text-white font-bold text-xs">
                {userProfile.name.charAt(0)}
              </div>
              <div className="text-start hidden sm:block">
                <p className="text-xs font-bold text-white">{userProfile.name}</p>
                <p className="text-[10px] text-[#8B5CF6]">{userProfile.plan}</p>
              </div>
              <button 
                onClick={handleLogout}
                title="خروج از حساب"
                className="ms-2 text-[#F1F5F9]/60 hover:text-red-400 transition-colors p-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white shadow-md transition-all flex items-center gap-1.5"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>ورود / ثبت‌نام</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Welcome banner */}
            <div className="bg-gradient-to-r from-[#1E1B4B] via-[#8B5CF6]/20 to-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute -end-10 -bottom-10 w-64 h-64 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-4 max-w-2xl text-start">
                  <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-3 py-1 rounded-full text-white text-xs font-bold">
                    <Flame className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>استریک یادگیری: ۷ روز فعال 🔥</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-black text-white">
                    به دنیای جادویی <span className="text-[#8B5CF6]">بهشت پرامپت</span> خوش آمدید!
                  </h1>
                  <p className="text-[#F1F5F9]/80 text-sm leading-relaxed">
                    راحیل عزیز، ایده‌های ذهنی‌ات را به زیباترین پرامپت‌های انگلیسی و تصاویر خیره‌کننده تبدیل کن و مینی‌درس‌های هنری را دنبال کن.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button 
                      onClick={() => setActiveTab('wizard')}
                      className="px-6 py-3 rounded-2xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-bold text-sm shadow-xl transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>شروع جادوگر پرامپت</span>
                    </button>
                    <button 
                      onClick={() => setActiveTab('catalog')}
                      className="px-6 py-3 rounded-2xl bg-[#1E1B4B] border border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/10 text-white font-bold text-sm transition-all"
                    >
                      مشاهده دوره‌ها
                    </button>
                  </div>
                </div>
                <div className="w-full md:w-80 h-48 rounded-2xl overflow-hidden border border-[#8B5CF6]/30 shadow-2xl relative">
                  <img 
                    src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg" 
                    alt="بهشت پرامپت" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 start-3 text-white text-xs font-bold bg-[#1E1B4B]/80 px-3 py-1 rounded-xl backdrop-blur-md">
                    استودیو هنر و مد دیجیتال
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6]">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-white">۷ روز</p>
                  <p className="text-xs text-[#F1F5F9]/60">استریک یادگیری مداوم</p>
                </div>
              </div>

              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{prompts.length} پرامپت</p>
                  <p className="text-xs text-[#F1F5F9]/60">ایده‌های تبدیل‌شده</p>
                </div>
              </div>

              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{courses.filter(c => c.progress > 0).length} دوره</p>
                  <p className="text-xs text-[#F1F5F9]/60">در حال یادگیری</p>
                </div>
              </div>

              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6]">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{userProfile?.plan || 'رایگان'}</p>
                  <p className="text-xs text-[#F1F5F9]/60">سطح اشتراک فعلی</p>
                </div>
              </div>
            </div>

            {/* Courses Overview in Dashboard */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#8B5CF6]" />
                  <span>مینی‌درس‌های شما</span>
                </h2>
                <button 
                  onClick={() => setActiveTab('catalog')}
                  className="text-xs font-bold text-[#8B5CF6] hover:underline flex items-center gap-1"
                >
                  <span>مشاهده همه</span>
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.map(course => (
                  <div key={course.id} className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-5 shadow-xl space-y-4">
                    <div className="h-36 rounded-2xl overflow-hidden relative">
                      <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover opacity-90" />
                      <div className="absolute top-2 end-2 bg-[#1E1B4B]/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-[#8B5CF6] font-bold">
                        {course.category}
                      </div>
                    </div>
                    <div className="space-y-1 text-start">
                      <h3 className="font-bold text-white text-sm">{course.title}</h3>
                      <p className="text-xs text-[#F1F5F9]/60 line-clamp-1">{course.description}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-[#F1F5F9]/70">
                        <span>پیشرفت درس</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#8B5CF6]/20 overflow-hidden">
                        <div className="h-full bg-[#8B5CF6] rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chibi Pixel Cat Assistant Widget */}
            <div className="bg-gradient-to-r from-[#1E1B4B] via-[#8B5CF6]/10 to-[#1E1B4B] border border-[#8B5CF6]/40 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-[#8B5CF6]/20 border-2 border-[#8B5CF6] flex items-center justify-center p-2 shadow-xl animate-bounce">
                  <img 
                    src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg" 
                    alt="گربه چیبی پیکسلی" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="space-y-2 text-start flex-1">
                  <div className="inline-flex items-center gap-1.5 bg-[#8B5CF6] text-white text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                    <span>گربه چیبی پیکسلی (دستیار هوشمند راحیل)</span>
                  </div>
                  <h3 className="text-base font-black text-white">«میو! امروز چه پرامپت خفنی با استایل گوچی بسازیم؟»</h3>
                  <p className="text-xs text-[#F1F5F9]/80 leading-relaxed">
                    من همیشه هواتو دارم! کافیه ایدیه‌ت رو توی جادوگر پرامپت بنویسی تا بهترین کلمات کلیدی انگلیسی رو بهت پیشنهاد کنم.
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('wizard')}
                  className="px-5 py-2.5 rounded-2xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-bold text-xs shadow-lg transition-all"
                >
                  رفتن به جادوگر ✨
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wizard' && (
          <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <div className="bg-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-3 py-1 rounded-full text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>جادوگر هوش مصنوعی پرامپت</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white">تبدیل ایده‌های ذهنی به پرامپت مهندسی‌شده</h1>
                <p className="text-[#F1F5F9]/70 text-xs max-w-lg mx-auto">
                  ایده خام خود را به فارسی بنویسید (مثلاً: گربه با لباس گوچی در اصفهان) تا دستیار هوشمند پرامپت انگلیسی حرفه‌ای تولید کند.
                </p>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formElement = e.currentTarget;
                const inputEl = formElement.elements.namedItem('rawIdea') as HTMLTextAreaElement;
                const rawVal = inputEl?.value?.trim();
                if (!rawVal) return;

                const newPrompt: PromptItem = {
                  id: Date.now().toString(),
                  rawIdea: rawVal,
                  englishPrompt: `A magnificent ${rawVal}, cinematic lighting, 8k resolution, highly detailed, trending on ArtStation, photorealistic digital art`,
                  tags: rawVal.split(' ').slice(0, 4),
                  createdAt: new Date().toLocaleDateString('fa-IR')
                };

                setPrompts(prev => [newPrompt, ...prev]);
                inputEl.value = '';
              }} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white mb-2 text-start">ایده خام شما (فارسی):</label>
                  <textarea 
                    name="rawIdea"
                    rows={3}
                    placeholder="مثال: گربه با لباس گوچی در اصفهان..."
                    className="w-full bg-[#1E1B4B]/80 border border-[#8B5CF6]/40 rounded-2xl p-4 text-white placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm shadow-inner"
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>تبدیل جادویی به پرامپت انگلیسی</span>
                </button>
              </form>
            </div>

            {/* Generated results list */}
            <div className="space-y-4">
              <h2 className="text-lg font-black text-white text-start">پرامپت‌های اخیر شما</h2>
              <div className="space-y-4">
                {prompts.map(p => (
                  <div key={p.id} className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl space-y-4 text-start">
                    <div className="flex items-center justify-between text-xs text-[#F1F5F9]/60">
                      <span>ایده خام: {p.rawIdea}</span>
                      <span>{p.createdAt}</span>
                    </div>
                    <div className="bg-[#1E1B4B]/80 border border-[#8B5CF6]/30 p-4 rounded-2xl font-mono text-xs text-[#8B5CF6] select-all flex items-center justify-between">
                      <span>{p.englishPrompt}</span>
                      <button 
                        onClick={() => navigator.clipboard.writeText(p.englishPrompt)}
                        className="px-3 py-1 rounded-xl bg-[#8B5CF6] text-white text-[10px] font-bold shrink-0 ms-3"
                      >
                        کپی پرامپت
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t, idx) => (
                        <span key={idx} className="bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 text-white text-[11px] px-3 py-1 rounded-full font-bold">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-[#1E1B4B] via-[#8B5CF6]/20 to-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 max-w-2xl space-y-4 text-start">
                <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-3 py-1 rounded-full text-white text-xs font-bold">
                  <BookOpen className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>آکادمی هوش مصنوعی و هنر دیجیتال</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black">مینی‌درس‌های تخصصی <span className="text-[#8B5CF6]">بهشت پرامپت</span></h1>
                <p className="text-[#F1F5F9]/80 text-sm leading-relaxed">
                  از صفر تا صد ساخت پرامپت‌های خلاقانه و حرفه‌ای در کمتر از ۳ دقیقه برای هر درس. مناسب راحیل و تمامی نوجوانان هنرمند.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map(course => (
                <div key={course.id} className="bg-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="relative h-48 w-full overflow-hidden">
                      <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover opacity-90" />
                      <div className="absolute top-3 end-3 bg-[#1E1B4B]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs text-[#8B5CF6] font-bold">
                        {course.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-3 text-start">
                      <h3 className="text-lg font-bold text-white">{course.title}</h3>
                      <p className="text-[#F1F5F9]/70 text-xs leading-relaxed">{course.description}</p>
                    </div>
                  </div>
                  <div className="p-6 pt-0 flex items-center justify-between border-t border-[#8B5CF6]/20 mt-4">
                    <span className="text-xs text-[#F1F5F9]/60">{course.lessonsCount} درس • {course.duration}</span>
                    <button 
                      onClick={() => alert(`شروع مینی درس: ${course.title}`)}
                      className="px-4 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-bold shadow-md hover:bg-[#8B5CF6]/90 transition-all"
                    >
                      شروع یادگیری
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <div className="bg-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-3">
              <Bookmark className="w-10 h-10 text-[#8B5CF6] mx-auto" />
              <h1 className="text-2xl font-black text-white">گالری پرامپت‌های ذخیره‌شده</h1>
              <p className="text-xs text-[#F1F5F9]/70 max-w-md mx-auto">
                تمامی پرامپت‌هایی که ذخیره کرده‌اید در اینجا نگهداری می‌شوند تا همیشه به آن‌ها دسترسی داشته باشید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {prompts.map(p => (
                <div key={p.id} className="bg-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 shadow-xl space-y-4 text-start">
                  <div className="flex justify-between text-xs text-[#F1F5F9]/60">
                    <span className="font-bold text-white">{p.rawIdea}</span>
                    <span>{p.createdAt}</span>
                  </div>
                  <p className="font-mono text-xs text-[#8B5CF6] bg-[#1E1B4B]/80 p-3 rounded-xl border border-[#8B5CF6]/20">
                    {p.englishPrompt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t, idx) => (
                      <span key={idx} className="bg-[#8B5CF6]/20 text-white text-[10px] px-2.5 py-1 rounded-full font-bold">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-3 py-1 rounded-full text-white text-xs font-bold">
                <CreditCard className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>تعرفه و پلن‌های اشتراک</span>
              </div>
              <h1 className="text-3xl font-black text-white">پلن مناسب خود را انتخاب کنید</h1>
              <p className="text-xs text-[#F1F5F9]/70 max-w-md mx-auto">
                با خرید پلن‌های حرفه‌ای به تمامی مینی‌درس‌ها و قابلیت‌های نامحدود جادوگر پرامپت دسترسی پیدا کنید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6 text-start">
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-white">رایگان</h3>
                  <p className="text-2xl font-black text-[#8B5CF6]">۰ تومان</p>
                  <p className="text-xs text-[#F1F5F9]/60">مناسب شروع آشنایی با پلتفرم</p>
                  <ul className="space-y-2 text-xs text-[#F1F5F9]/80 pt-4 border-t border-[#8B5CF6]/20">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> ۳ پرامپت رایگان در روز</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> دسترسی به ۱ مینی‌درس</li>
                  </ul>
                </div>
                <button 
                  onClick={() => alert('پلن رایگان فعال است')}
                  className="w-full py-3 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white font-bold text-xs"
                >
                  پلن فعلی
                </button>
              </div>

              <div className="bg-gradient-to-b from-[#1E1B4B] to-[#8B5CF6]/20 border-2 border-[#8B5CF6] rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-6 text-start relative">
                <div className="absolute -top-3.5 start-1/2 -translate-x-1/2 bg-[#8B5CF6] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                  پیشنهاد ویژه راحیل ⭐
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-white">حرفه‌ای پرو</h3>
                  <p className="text-2xl font-black text-[#8B5CF6]">۲۹۹,۰۰۰ تومان <span className="text-xs text-[#F1F5F9]/60 font-normal">/ ماهانه</span></p>
                  <p className="text-xs text-[#F1F5F9]/60">کامل‌ترین امکانات برای ساخت پرامپت</p>
                  <ul className="space-y-2 text-xs text-[#F1F5F9]/80 pt-4 border-t border-[#8B5CF6]/30">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> پرامپت نامحدود جادوگر</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> دسترسی کامل به تمامی دوره‌ها</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> پشتیبانی گربه چیبی پیکسلی</li>
                  </ul>
                </div>
                <button 
                  onClick={() => {
                    if (!userProfile) {
                      setAuthModalOpen(true);
                    } else {
                      alert('پرداخت موفق! پلن حرفه‌ای پرو فعال شد.');
                      setUserProfile(prev => prev ? { ...prev, plan: 'حرفه‌ای پرو' } : null);
                    }
                  }}
                  className="w-full py-3 rounded-2xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-bold text-xs shadow-xl transition-all"
                >
                  خرید پلن پرو (۲۹۹,۰۰۰ تومان)
                </button>
              </div>

              <div className="bg-[#1E1B4B] border border-[#8B5CF6]/20 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6 text-start">
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-white">ویژه سازمان‌ها</h3>
                  <p className="text-2xl font-black text-[#8B5CF6]">۶۹۹,۰۰۰ تومان <span className="text-xs text-[#F1F5F9]/60 font-normal">/ ماهانه</span></p>
                  <p className="text-xs text-[#F1F5F9]/60">مناسب تیم‌ها و مدارس هوشمند</p>
                  <ul className="space-y-2 text-xs text-[#F1F5F9]/80 pt-4 border-t border-[#8B5CF6]/20">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> دسترسی گروهی و پنل مدیریت</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#8B5CF6]" /> گزارش پیشرفت اعضا</li>
                  </ul>
                </div>
                <button 
                  onClick={() => alert('خرید پلن ویژه')}
                  className="w-full py-3 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white font-bold text-xs"
                >
                  انتخاب پلیر ویژه
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
            {userProfile?.role === 'admin' ? (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#1E1B4B] via-[#8B5CF6]/20 to-[#1E1B4B] border border-[#8B5CF6]/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-2 text-start">
                    <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/30 px-3 py-1 rounded-full text-xs font-bold text-white">
                      <ShieldAlert className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      <span>پنل مدیریت اختصاصی (شماره مدیر: 09934814801)</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black">مدیریت کاربران و وضعیت دوره‌ها</h1>
                    <p className="text-xs text-[#F1F5F9]/80">لیست تمامی کاربرانی که در سایت ثبت‌نام کرده‌اند و در حال مشاهده دوره‌ها هستند.</p>
                  </div>
                  <div className="bg-[#1E1B4B]/80 px-4 py-3 rounded-2xl border border-[#8B5CF6]/30 text-center">
                    <p className="text-2xl font-black text-white">{registeredUsers.length}</p>
                    <p className="text-[11px] text-[#8B5CF6]">کاربر ثبت‌نامی کل</p>
                  </div>
                </div>

                <div className="bg-[#1E1B4B] border border-[#8B5CF6]/30 rounded-3xl p-6 shadow-2xl space-y-4">
                  <h2 className="text-lg font-black text-white text-start">فهرست کاربران ثبت‌نامی و پیشرفت</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs text-[#F1F5F9]">
                      <thead className="border-b border-[#8B5CF6]/30 text-[#8B5CF6]">
                        <tr>
                          <th className="py-3 px-4">نام کاربر</th>
                          <th className="py-3 px-4">شماره تماس</th>
                          <th className="py-3 px-4">ایمیل</th>
                          <th className="py-3 px-4">سن</th>
                          <th className="py-3 px-4">پلن اشتراک</th>
                          <th className="py-3 px-4">استریک</th>
                          <th className="py-3 px-4">نقش</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#8B5CF6]/10">
                        {registeredUsers.map((u) => (
                          <tr key={u.id} className="hover:bg-[#8B5CF6]/5 transition-colors">
                            <td className="py-3.5 px-4 font-bold text-white flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center text-white font-bold text-xs">
                                {u.name.charAt(0)}
                              </div>
                              {u.name}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[#8B5CF6]">{u.phone}</td>
                            <td className="py-3.5 px-4 text-[#F1F5F9]/70">{u.email}</td>
                            <td className="py-3.5 px-4">{u.age} سال</td>
                            <td className="py-3.5 px-4 font-bold text-white">
                              <span className="px-2.5 py-1 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[10px]">
                                {u.plan}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-orange-400">🔥 {u.streak} روز</td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${u.role === 'admin' ? 'bg-[#8B5CF6] text-white' : 'bg-[#1E1B4B] border border-[#8B5CF6]/40 text-[#F1F5F9]/80'}`}>
                                {u.role === 'admin' ? 'مدیر سیستم' : 'عضو'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 space-y-4 bg-[#1E1B4B] border border-red-500/30 rounded-3xl p-8">
                <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
                <h2 className="text-xl font-bold text-white">دسترسی غیرمجاز به پنل مدیریت</h2>
                <p className="text-xs text-[#F1F5F9]/70 max-w-md mx-auto">
                  پنل مدیریت صرفاً به شماره تماس مدیر (<span className="text-[#8B5CF6] font-mono">09934814801</span>) محدود است. لطفا با شماره مدیر وارد شوید.
                </p>
                <button 
                  onClick={() => {
                    setPhoneInput('09934814801');
                    setAuthModalOpen(true);
                  }}
                  className="px-6 py-2.5 rounded-2xl bg-[#8B5CF6] text-white text-xs font-bold shadow-lg"
                >
                  ورود با شماره مدیر
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1E1B4B] border-t border-[#8B5CF6]/20 py-8 px-4 sm:px-8 mt-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-white">بهشت پرامپت</span>
            <span className="text-xs text-[#F1F5F9]/60">© ۱۴۰۳ - تمامی حقوق محفوظ است.</span>
          </div>
          <div>
            <button
              onClick={() => {
                alert('خدمات سازمان‌ها و مدارس هوشمند: برای دریافت پکیج‌های گروهی با شماره 09934814801 تماس بگیرید.');
              }}
              className="px-4 py-2 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white text-xs font-bold hover:bg-[#8B5CF6]/30 transition-all"
            >
              خدمات سازمان‌ها
            </button>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E1B4B] border border-[#8B5CF6]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-6 animate-scale-up">
            <button 
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 end-4 text-[#F1F5F9]/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center mx-auto text-[#8B5CF6]">
                <Smartphone className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-black text-white">ورود یا ثبت‌نام در بهشت پرامپت</h2>
              <p className="text-xs text-[#F1F5F9]/70">
                شماره تماس خود را وارد کنید. (اگر شماره مدیر <span className="text-[#8B5CF6] font-mono">09934814801</span> را وارد کنید، وارد پنل مدیریت خواهید شد).
              </p>
            </div>

            <form onSubmit={handleLoginOrRegister} className="space-y-4">
              <div className="space-y-1 text-start">
                <label className="block text-xs font-bold text-white">شماره تماس (الزامی):</label>
                <input 
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="مثال: 09934814801"
                  className="w-full bg-[#1E1B4B]/80 border border-[#8B5CF6]/40 rounded-2xl p-3.5 text-white placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm"
                  required
                />
              </div>

              <div className="space-y-1 text-start">
                <label className="block text-xs font-bold text-white">نام و نام خانوادگی:</label>
                <input 
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="مثال: راحیل احمدی"
                  className="w-full bg-[#1E1B4B]/80 border border-[#8B5CF6]/40 rounded-2xl p-3.5 text-white placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm"
                />
              </div>

              <div className="space-y-1 text-start">
                <label className="block text-xs font-bold text-white">ایمیل یا شماره تماس تکمیلی:</label>
                <input 
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="rahil@example.com"
                  className="w-full bg-[#1E1B4B]/80 border border-[#8B5CF6]/40 rounded-2xl p-3.5 text-white placeholder-[#F1F5F9]/40 focus:outline-none focus:border-[#8B5CF6] text-sm"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-black text-sm shadow-xl transition-all"
              >
                تایید و ورود به حساب
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
