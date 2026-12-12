import React, { useState } from 'react';
import { X, Phone, User, Mail, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile, isAdmin: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('راحیل احمدی');
  const [age, setAge] = useState('16');
  const [email, setEmail] = useState('rahil@prompt.ir');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.trim();
    if (!cleanPhone) {
      setError('لطفا شماره تلفن خود را وارد کنید');
      return;
    }

    const isAdmin = cleanPhone === '09934814801';

    const userProfile: UserProfile = {
      id: isAdmin ? 'admin-09934814801' : `user-${Date.now()}`,
      name: isAdmin ? 'مدیر سیستم (بهشت پرامپت)' : (name.trim() || 'کاربر مهمان'),
      phone: cleanPhone,
      email: email.trim() || 'user@prompt.ir',
      age: age.trim() || '16',
      plan: isAdmin ? 'پرو ویژه' : 'رایگان',
      streak: 7,
      role: isAdmin ? 'admin' : 'member',
      createdAt: new Date().toISOString()
    };

    // Save registered users list in localStorage for Admin Panel
    try {
      const existingRaw = localStorage.getItem('behesht_registered_users');
      const users: UserProfile[] = existingRaw ? JSON.parse(existingRaw) : [];
      if (!users.some(u => u.phone === cleanPhone)) {
        users.push(userProfile);
        localStorage.setItem('behesht_registered_users', JSON.stringify(users));
      }
    } catch (err) {
      console.error('Failed to save user', err);
    }

    onLogin?.(userProfile, isAdmin);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" dir="rtl">
      <div 
        role="dialog" 
        aria-modal="true" 
        aria-label="ورود و ثبت نام"
        className="bg-[#201658] border border-[#98ABEE]/40 w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative text-white space-y-6 animate-in fade-in zoom-in duration-200"
      >
        <button 
          onClick={onClose}
          aria-label="بستن"
          className="absolute start-6 top-6 w-9 h-9 rounded-xl bg-[#98ABEE]/10 hover:bg-[#98ABEE]/20 flex items-center justify-center text-[#98ABEE] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#1D24CA]/30 border border-[#98ABEE]/40 flex items-center justify-center mx-auto text-[#98ABEE]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black">
            {isRegister ? 'ثبت‌نام در بهشت پرامپت' : 'ورود به حساب کاربری'}
          </h2>
          <p className="text-xs text-[#F9E8C9]/70">
            با وارد کردن شماره تلفن خود به دنیای هوش مصنوعی و دوره‌ها متصل شوید. (مدیر با شماره 09934814801 وارد پنل مدیریت می‌شود)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#F9E8C9] mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#1D24CA]" />
              شماره تلفن همراه (اجباری)
            </label>
            <input 
              type="text" 
              required
              placeholder="مثال: 09934814801 یا 09123456789"
              value={phone}
              onChange={(e) => { setPhone(e.target.value); setError(''); }}
              className="w-full bg-[#1A1145] border border-[#98ABEE]/40 rounded-xl px-4 py-3 text-white placeholder-[#F9E8C9]/30 text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
            />
          </div>

          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#1D24CA]" />
                  نام و نام خانوادگی
                </label>
                <input 
                  type="text" 
                  placeholder="مثال: راحیل احمدی"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1A1145] border border-[#98ABEE]/40 rounded-xl px-4 py-3 text-white placeholder-[#F9E8C9]/30 text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#F9E8C9] mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1D24CA]" />
                    سن
                  </label>
                  <input 
                    type="number" 
                    min="10" 
                    max="99"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-[#1A1145] border border-[#98ABEE]/40 rounded-xl px-4 py-3 text-white placeholder-[#F9E8C9]/30 text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#F9E8C9] mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#1D24CA]" />
                    ایمیل (اختیاری)
                  </label>
                  <input 
                    type="email" 
                    placeholder="rahil@prompt.ir"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1A1145] border border-[#98ABEE]/40 rounded-xl px-4 py-3 text-white placeholder-[#F9E8C9]/30 text-sm focus:outline-none focus:border-[#1D24CA] transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          {error && (
            <p className="text-xs text-rose-400 font-bold bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-xl">
              {error}
            </p>
          )}

          <button 
            type="submit"
            className="w-full min-h-12 bg-gradient-to-r from-[#1D24CA] to-[#98ABEE] text-[#201658] font-black rounded-xl shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 text-sm"
          >
            <Sparkles className="w-4 h-4" />
            {isRegister ? 'تکمیل ثبت‌نام و ورود' : 'ورود به حساب کاربری'}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-[#98ABEE]/20">
          <button 
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-[#98ABEE] hover:underline font-bold"
          >
            {isRegister ? 'حساب کاربری دارید؟ ورود کنید' : 'حساب ندارید؟ همین حالا ثبت‌نام کنید'}
          </button>
        </div>
      </div>
    </div>
  );
};
