import React, { useState } from 'react';
import { X, Phone, User, Mail, Sparkles, Shield, Lock } from 'lucide-react';
import { UserProfile, PlanType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState<number>(16);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      setError('لطفا یک شماره تماس معتبر وارد کنید.');
      return;
    }

    if (!isLoginMode && !name.trim()) {
      setError('لطفا نام و نام خانوادگی خود را وارد کنید.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      try {
        const isAdmin = cleanPhone === '09934814801';
        const role = isAdmin ? 'admin' : 'user';

        // Load existing registered users
        const existingRaw = localStorage.getItem('behesht_registered_users');
        let users: UserProfile[] = [];
        if (existingRaw) {
          try {
            users = JSON.parse(existingRaw);
          } catch (err) {
            users = [];
          }
        }

        // Check if user already exists
        let existingUser = users.find((u) => u.phone === cleanPhone);

        let userProfile: UserProfile;
        if (existingUser) {
          existingUser.role = isAdmin ? 'admin' : existingUser.role;
          if (name.trim()) existingUser.name = name.trim();
          if (email.trim()) existingUser.email = email.trim();
          userProfile = existingUser;
        } else {
          userProfile = {
            id: 'user-' + Date.now(),
            name: name.trim() || (isAdmin ? 'راحیل احمدی (مدیر)' : 'کاربر بهشت پرامپت'),
            phone: cleanPhone,
            email: email.trim() || 'user@prompt.ir',
            age: Number(age) || 16,
            plan: (isAdmin ? 'vip' : 'free') as PlanType,
            streak: 7,
            role: role as any,
            registeredAt: new Date().toISOString(),
          };
          users.push(userProfile);
        }

        localStorage.setItem('behesht_registered_users', JSON.stringify(users));
        localStorage.setItem('behesht_current_user', JSON.stringify(userProfile));

        setIsLoading(false);
        onLoginSuccess?.(userProfile);
        onClose?.();
      } catch (err) {
        setIsLoading(false);
        setError('خطایی در ثبت‌نام رخ داد. لطفا دوباره تلاش کنید.');
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" dir="rtl">
      <div 
        className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl max-w-md w-full p-6 sm:p-8 text-white relative shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow effect */}
        <div className="absolute -top-20 -end-20 w-48 h-48 bg-[#1D24CA]/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center justify-between pb-6 border-b border-[#98ABEE]/20 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1D24CA] flex items-center justify-center text-white font-black shadow-md">
              <Sparkles className="w-5 h-5 text-[#98ABEE]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                {isLoginMode ? 'ورود به بهشت پرامپت' : 'ثبت‌نام دانش‌آموز جدید'}
              </h3>
              <p className="text-xs text-[#F9E8C9]/70">
                {isLoginMode ? 'جهت ورود شماره تماس خود را وارد کنید' : 'اطلاعات خود را برای شروع یادگیری وارد کنید'}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#1A1145] hover:bg-[#1D24CA] border border-[#98ABEE]/30 flex items-center justify-center text-[#98ABEE] hover:text-white transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <>
              <div className="space-y-1.5 text-start">
                <label className="text-xs font-bold text-[#98ABEE] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>نام و نام خانوادگی</span>
                </label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: راحیل احمدی"
                  className="w-full px-4 py-3 bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl text-white text-sm focus:outline-none focus:border-[#1D24CA] placeholder-[#F9E8C9]/40"
                  required={!isLoginMode}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5 text-start">
                  <label className="text-xs font-bold text-[#98ABEE]">سن (سال)</label>
                  <input 
                    type="number"
                    min={8}
                    max={30}
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl text-white text-sm focus:outline-none focus:border-[#1D24CA]"
                  />
                </div>

                <div className="space-y-1.5 text-start">
                  <label className="text-xs font-bold text-[#98ABEE] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>ایمیل (اختیاری)</span>
                  </label>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl text-white text-sm focus:outline-none focus:border-[#1D24CA] placeholder-[#F9E8C9]/40"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1.5 text-start">
            <label className="text-xs font-bold text-[#98ABEE] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>شماره تماس (نام کاربری)</span>
            </label>
            <input 
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="مثال: 09934814801"
              className="w-full px-4 py-3 bg-[#1A1145] border border-[#98ABEE]/30 rounded-2xl text-white font-mono text-sm focus:outline-none focus:border-[#1D24CA] placeholder-[#F9E8C9]/40"
              required
              autoFocus
            />
            <p className="text-[11px] text-[#F9E8C9]/60 px-1">
              * ورود با شماره <span className="text-[#98ABEE] font-bold">09934814801</span> شما را به پنل مدیریت ارشد هدایت می‌کند.
            </p>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-to-r from-[#1D24CA] to-[#98ABEE] text-[#201658] font-black rounded-2xl shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-[#201658] border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{isLoginMode ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و ورود'}</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#98ABEE]/20 text-center">
          <button 
            type="button"
            onClick={() => {
              setIsLoginMode(!isLoginMode);
              setError('');
            }}
            className="text-xs text-[#98ABEE] hover:text-white font-bold transition-colors"
          >
            {isLoginMode ? 'حساب کاربری ندارید؟ ثبت‌نام کنید' : 'قبلاً ثبت‌نام کرده‌اید؟ وارد شوید'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
