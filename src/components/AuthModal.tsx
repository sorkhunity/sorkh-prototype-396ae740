import React, { useState, useEffect, useRef } from 'react';
import { X, User, Sparkles, Check, Mail, Calendar, Shield, Loader2 } from 'lucide-react';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Focus management and Escape key dismissal
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      firstInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement?.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement?.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanContact = contact.trim();
    const cleanName = name.trim();

    if (mode === 'login') {
      if (!cleanContact) {
        setError('لطفاً شماره تماس یا ایمیل خود را وارد کنید.');
        return;
      }
      setError('');
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        onSuccess({ name: cleanName || (cleanContact === '09934814801' ? 'مدیر سیستم (راحیل)' : 'کاربر گرامی'), age: '۲۰', contact: cleanContact });
        onClose();
      }, 400);
      return;
    }

    if (!cleanName) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (!age.trim() || isNaN(Number(age))) {
      setError('لطفاً سن خود را به عدد وارد کنید.');
      return;
    }
    if (!cleanContact) {
      setError('لطفاً شماره تماس یا ایمیل خود را وارد کنید.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess({ name: cleanName, age: age.trim() || '۱۶', contact: cleanContact });
      onClose();
    }, 400);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" 
      dir="rtl"
      onClick={onClose}
    >
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'signup' ? 'ثبت‌نام در بهشت پرامپت' : 'ورود به حساب کاربری'}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-[#F9E8C9]"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 start-5 text-[#F9E8C9]/60 hover:text-white p-2 rounded-full hover:bg-[#98ABEE]/20 transition-all focus:outline-none focus:ring-2 focus:ring-[#98ABEE]"
          aria-label="بستن پنجره"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1D24CA] to-[#98ABEE] flex items-center justify-center shadow-lg shadow-[#1D24CA]/30">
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
          <div aria-live="polite" className="mb-4 p-3 rounded-xl bg-[#1D24CA]/25 border border-[#1D24CA]/40 text-[#98ABEE] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field */}
          <div>
            <label htmlFor="auth-name-input" className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">نام و نام خانوادگی</label>
            <div className="relative">
              <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                <User className="w-4 h-4" />
              </span>
              <input
                ref={firstInputRef}
                id="auth-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: راحیل احمدی"
                className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl ps-10 pe-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-[#1D24CA] transition-all"
                required
              />
            </div>
          </div>

          {/* Age Field */}
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-age-input" className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">سن (سال)</label>
              <div className="relative">
                <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                  <Calendar className="w-4 h-4" />
                </span>
                <input
                  id="auth-age-input"
                  type="number"
                  min="5"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="مثلاً: ۱۶"
                  className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl ps-10 pe-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-[#1D24CA] transition-all"
                  required
                />
              </div>
            </div>
          )}

          {/* Contact Field */}
          <div>
            <label htmlFor="auth-contact-input" className="block text-xs font-bold mb-1.5 text-[#F9E8C9]">شماره تماس یا ایمیل</label>
            <div className="relative">
              <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#98ABEE]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="auth-contact-input"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="09123456789 یا email@site.com"
                className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl ps-10 pe-4 py-3 text-xs text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-[#1D24CA] transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] hover:from-[#1D24CA] hover:to-[#201658] disabled:opacity-60 text-white py-3.5 rounded-xl text-xs font-black shadow-lg shadow-[#1D24CA]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>لطفاً صبر کنید...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>{mode === 'signup' ? 'تکمیل ثبت‌نام و شروع یادگیری' : 'ورود به حساب کاربری'}</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[11px] text-[#F9E8C9]/60 flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5 text-[#1D24CA]" />
            <span>اطلاعات شما نزد ما کاملاً محفوظ و امن است.</span>
          </p>
        </div>

      </div>
    </div>
  );
}
