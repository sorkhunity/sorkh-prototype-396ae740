import React, { useState } from 'react';
import { X, User, Sparkles, Check, Phone, Mail, Calendar, Shield } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
  onSuccess: (userData: { name: string; age: string; contact: string }) => void;
}

export function AuthModal({ isOpen, onClose, mode: initialMode, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (mode === 'signup') {
      if (!age.trim() || isNaN(Number(age))) {
        setError('لطفاً سن خود را به عدد وارد کنید.');
        return;
      }
    }
    if (!contact.trim()) {
      setError('لطفاً ایمیل یا شماره تماس خود را وارد کنید.');
      return;
    }

    setError('');
    onSuccess({ name: name.trim(), age: age.trim() || '۱۶', contact: contact.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" dir="rtl">
      <div className="relative w-full max-w-md bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-[#F9E8C9]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 left-5 text-[#F9E8C9]/60 hover:text-white p-2 rounded-full hover:bg-[#98ABEE]/20 transition-all"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-[#98ABEE] flex items-center justify-center shadow-lg shadow-pink-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">
              {mode === 'signup' ? 'ثبت‌نام در بهشت پرامپت' : 'ورود به حساب کاربری'}
            </h2>
            <p className="text-xs text-[#F9E8C9]/70">
              {mode === 'signup' ? 'حساب خود را بسازید و از امکانات هوش مصنوعی لذت ببرید' : 'به حساب کاربری خود خوش آمدید'}
            </p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-[#1D24CA]/50 p-1 rounded-2xl mb-6 border border-[#98ABEE]/20">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'login' ? 'bg-[#98ABEE] text-[#201658] shadow' : 'text-[#F9E8C9]/70 hover:text-white'
            }`}
          >
            ورود
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setError(''); }}
            className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'signup' ? 'bg-[#98ABEE] text-[#201658] shadow' : 'text-[#F9E8C9]/70 hover:text-white'
            }`}
          >
            ثبت‌نام
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-200 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field */}
          <div>
            <label className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">نام و نام خانوادگی</label>
            <div className="relative">
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: راحیل احمدی"
                className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl pr-10 pl-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-pink-400 transition-all"
                required
              />
            </div>
          </div>

          {/* Age Field (Only in signup or both) */}
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">سن (سال)</label>
              <div className="relative">
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                  <Calendar className="w-4 h-4" />
                </span>
                <input
                  type="number"
                  min="5"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="مثلاً: ۱۶"
                  className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl pr-10 pl-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-pink-400 transition-all"
                  required
                />
              </div>
            </div>
          )}

          {/* Contact (Email or Phone) */}
          <div>
            <label className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">شماره تماس یا ایمیل</label>
            <div className="relative">
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="09123456789 یا email@site.com"
                className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl pr-10 pl-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-pink-400 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3.5 rounded-xl text-xs font-black shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>{mode === 'signup' ? 'تکمیل ثبت‌نام و شروع یادگیری' : 'ورود به حساب کاربری'}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[11px] text-[#F9E8C9]/60 flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5 text-pink-400" />
            <span>اطلاعات شما نزد ما کاملاً محفوظ و امن است.</span>
          </p>
        </div>

      </div>
    </div>
  );
}
