import React, { useState } from 'react';
import { Sparkles, MessageCircle, Heart, Star, Sparkle, RefreshCw, Smile } from 'lucide-react';
import userImage2 from '../assets/user-image-c4369962c44a4827b81dbcb9caa4d458-1';

const CHIBI_TIPS = [
  "«میو! برای بهترین نتیجه در پرامپت‌نویسی، سوژه، سبک و نورپردازی را با جزئیات بنویس!»",
  "«هنگام ساخت تصویر با هوش مصنوعی، حتماً نسبت ابعاد (مثل 16:9 یا 1:1) را مشخص کن! پیکا پاو 🐾»",
  "«امروز استریکت رو حفظ کردی؟ هر روز یک پرامپت جدید کلی مهارتت رو بالا می‌بره!»",
  "«کلیدواژه‌های طلایی رو از بخش جادوگر انتخاب کن تا عکسات شبیه کارهای حرفه‌ای بشه!»",
  "«میو میو! عینک دودی سایبرپانک من چطوره؟ تو هم می‌تونی استایل گربه‌ایت رو کاستومایز کنی!»"
];

const HATS = [
  { id: 'none', label: 'بدون کلاه', icon: '🐾' },
  { id: 'cyber', label: 'عینک سایبرپانک', icon: '🕶️' },
  { id: 'crown', label: 'تاج سلطنتی', icon: '👑' },
  { id: 'wizard', label: 'کلاه جادوگری', icon: '🧙' },
  { id: 'headphones', label: 'هدفون گیمینگ', icon: '🎧' },
];

export const ChibiCatCustomizer: React.FC = () => {
  const [activeHat, setActiveHat] = useState('cyber');
  const [mood, setMood] = useState<'happy' | 'coding' | 'party' | 'sleepy'>('happy');
  const [tipIndex, setTipIndex] = useState(0);
  const [isWinking, setIsWinking] = useState(false);

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % CHIBI_TIPS.length);
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 800);
  };

  return (
    <div className="bg-gradient-to-br from-[#201658] via-[#1D24CA]/80 to-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#98ABEE]/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Chibi Cat Avatar & Interactive Area */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-[#98ABEE] to-[#1D24CA] rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>
            
            {/* Main image container */}
            <div className="relative bg-[#201658]/90 border-2 border-[#98ABEE]/50 rounded-3xl p-4 shadow-2xl flex flex-col items-center">
              <img 
                src={userImage2} 
                alt="گربه چبی پشتیبان پیکو" 
                className={`w-48 h-48 sm:w-56 sm:h-56 object-contain rounded-2xl transition-all duration-300 ${isWinking ? 'scale-105 rotate-2' : 'scale-100'}`}
              />
              
              {/* Badge Overlay */}
              <div className="absolute -top-3 -right-3 bg-[#1D24CA] text-[#F9E8C9] border border-[#98ABEE] text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                <Sparkle className="w-3.5 h-3.5" />
                <span>پیکو، دستیار هوشمند</span>
              </div>

              {/* Active Hat/Accessory Badge */}
              <div className="absolute -bottom-3 bg-[#201658] text-[#98ABEE] border border-[#98ABEE]/50 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                <span>استایل فعال:</span>
                <span className="text-[#F9E8C9]">{HATS.find(h => h.id === activeHat)?.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Speech Bubble & Interactive Controls */}
        <div className="md:col-span-7 space-y-6">
          <div className="flex items-center gap-2 text-[#98ABEE] text-xs font-bold tracking-wider uppercase">
            <Smile className="w-4 h-4 text-[#F9E8C9]" />
            <span>همراه صمیمی شما در یادگیری و ساخت پرامپت</span>
          </div>

          {/* Speech Bubble */}
          <div className="bg-[#1D24CA]/30 backdrop-blur-md border border-[#98ABEE]/30 rounded-2xl p-5 relative shadow-lg">
            <div className="absolute -top-2 right-8 w-4 h-4 bg-[#1D24CA]/40 rotate-45 border-t border-l border-[#98ABEE]/30"></div>
            <div className="flex items-start gap-3">
              <MessageCircle className="w-6 h-6 text-[#F9E8C9] shrink-0 mt-1" />
              <div className="flex-1 space-y-2">
                <p className="text-white text-sm sm:text-base leading-relaxed font-medium">
                  {CHIBI_TIPS[tipIndex]}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-xs text-[#98ABEE]">نکته روز هوش مصنوعی</span>
                  <button 
                    onClick={nextTip}
                    className="text-xs bg-white/10 hover:bg-white/20 text-[#F9E8C9] px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>نکته بعدی</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Accessory Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#98ABEE] block">انتخاب اکسسوری و استایل پیکو:</label>
            <div className="flex flex-wrap gap-2">
              {HATS.map((hat) => (
                <button
                  key={hat.id}
                  onClick={() => {
                    setActiveHat(hat.id);
                    setIsWinking(true);
                    setTimeout(() => setIsWinking(false), 600);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                    activeHat === hat.id 
                      ? 'bg-[#98ABEE] text-[#201658] border-white shadow-lg scale-105' 
                      : 'bg-black/30 text-white/80 border-white/15 hover:bg-white/10'
                  }`}
                >
                  <span>{hat.icon}</span>
                  <span>{hat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick React Action */}
          <div className="pt-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-[#F9E8C9]">
              <Star className="w-4 h-4 fill-[#F9E8C9]" />
              <span>آماده برای ساخت بهترین پرامپت‌های امروز؟</span>
            </div>
            <button
              onClick={() => {
                setIsWinking(true);
                setTimeout(() => setIsWinking(false), 1000);
              }}
              className="bg-[#F9E8C9] text-[#201658] hover:bg-white px-4 py-2 rounded-xl text-xs font-black shadow-md transition flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>تشکر از پیکو! ❤️</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
