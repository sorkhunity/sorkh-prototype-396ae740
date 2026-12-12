import React, { useState } from 'react';
import { X, User, Phone, Mail, Sparkles, ShieldCheck } from 'lucide-react';
import { UserProfile, PlanType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('16');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      setError('لطفا شماره تماس خود را وارد کنید.');
      return;
    }

    const cleanPhone = phone.trim();
    const isAdmin = cleanPhone === '09934814801';

    const userProfile: UserProfile = {
      id: isAdmin ? 'admin-rahil' : `user-${Date.now()}`,
      name: name.trim() || (isAdmin ? 'راحیل احمدی (مدیر)' : 'کاربر گرامی'),
      phone: cleanPhone,
      email: email.trim() || 'user@prompt.ir',
      age: parseInt(age) || 16,
      plan: isAdmin ? ('vip' as PlanType) : ('free' as PlanType),
      streak: isAdmin ? 7 : 1,
      role: isAdmin ? 'admin' : 'member',
      registeredAt: new Date().toISOString(),
      currentCourse: 'مقدمه‌ای بر مهندسی پرامپت',
      courseProgress: 15
    };

    // Save to localStorage registered users list so admin panel can see it
    try {
      const existingRaw = localStorage.getItem('behesht_registered_users');
      const existingList: UserProfile[] = existingRaw ? JSON.parse(existingRaw) : [];
      const index = existingList.findIndex(u => u.phone === cleanPhone);
      if (index >= 0) {
        existingList[index] = { ...existingList[index], ...userProfile };
      } else {
        existingList.push(userProfile);
      }
      localStorage.setItem('behesht_registered_users', JSON.stringify(existingList));
    } catch (err) {
      console.error(err);
    }

    onLogin?.(userProfile);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" dir="rtl">
      <div 
        className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl max-w-md w-full p-6 sm:p-8 text-white relative shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-5 start-5 w-10 h-10 rounded-full bg-[#1A1145] hover:bg-[#1D24CA] border border-[#98ABEE]/30 flex items-center justify-center text-[#98ABEE] hover:text-white transition-colors"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 text-center pt-2">
          <div className="inline-flex items-center gap-1.5 bg-[#1D24CA]/30 border border-[#98ABEE]/40 px-3 py-1 rounded-full text-[#98ABEE] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isRegister ? 'ثبت‌نام در بهشت پرامپت' : 'ورود به حساب کاربری'}</span>
          </div>
          <h2 className="text-2xl font-black">
            {isRegister ? 'ساخت حساب جدید' : 'خوش آمدید'}
          </h2>
          <p className="text-xs text-[#F9E8C9]/70">
            برای ورود مدیر سیستم، شماره تماس <span className="text-[#98ABEE] font-bold">09934814801</span> را وارد کنید.
          </p>
        </div>

        {error && (
          <div className="bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs p-3 rounded-2xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#F9E8C9] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#98ABEE]" />
                <span>نام و نام خانوادگی</span>
              </label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: راحیل احمدی" 
                className="w-full bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#F9E8C9] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#98ABEE]" />
              <span>شماره تماس (اجباری)</span>
            </label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="مثال: 09934814801" 
              required
              className="w-full bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#1D24CA] transition-colors font-mono"
            />
          </div>

          {isRegister && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#F9E8C9] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#98ABEE]" />
                  <span>ایمیل (اختیاری)</span>
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahil@prompt.ir" 
                  className="w-full bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#F9E8C9]">سن</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="10" 
                  max="30"
                  className="w-full bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#1D24CA] transition-colors font-mono"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-[#1D24CA] to-[#98ABEE] text-[#201658] font-black rounded-2xl shadow-lg hover:opacity-95 transition-opacity text-sm flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isRegister ? 'تکمیل ثبت‌نام' : 'ورود به حساب کاربری'}</span>
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-[#98ABEE] hover:underline font-bold"
          >
            {isRegister ? 'قبلاً حساب ساخته‌اید؟ وارد شوید' : 'حساب کاربری ندارید؟ ثبت‌نام کنید'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
