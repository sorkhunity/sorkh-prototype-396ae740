import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, BookOpen, Flame, Award, Trash2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AdminPanelProps {
  currentUser: UserProfile;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser = {} as UserProfile }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);

  const loadUsers = () => {
    try {
      const raw = localStorage.getItem('behesht_registered_users');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUsers(parsed);
      } else {
        // Default initial registered users including Rahil
        const initial: UserProfile[] = [
          {
            id: 'rahil-1',
            name: 'راحیل احمدی',
            phone: '09934814801',
            email: 'rahil@prompt.ir',
            age: '16',
            plan: 'حرفه‌ای پرو (راحیل)',
            streak: 7,
            role: 'admin',
            createdAt: new Date().toISOString()
          },
          {
            id: 'user-2',
            name: 'سارا رضایی',
            phone: '09123456789',
            email: 'sara@gmail.com',
            age: '17',
            plan: 'رایگان',
            streak: 3,
            role: 'member',
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
          },
          {
            id: 'user-3',
            name: 'علی محمدی',
            phone: '09351234567',
            email: 'ali@yahoo.com',
            age: '15',
            plan: 'ویژه',
            streak: 5,
            role: 'member',
            createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
          }
        ];
        setUsers(initial);
        localStorage.setItem('behesht_registered_users', JSON.stringify(initial));
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const clearUsers = () => {
    if (window.confirm('آیا مطمئن هستید که می‌خواهید لیست کاربران را بازنشانی کنید؟')) {
      localStorage.removeItem('behesht_registered_users');
      loadUsers();
    }
  };

  // Security guard check
  if (currentUser.phone !== '09934814801' && currentUser.role !== 'admin') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6" dir="rtl">
        <div className="bg-[#201658] border border-rose-500/40 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-2xl text-white">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black">دسترسی غیرمجاز</h2>
          <p className="text-sm text-[#F9E8C9]/70">
            پنل مدیریت منحصراً به شماره تلفن مدیر سیستم (<span className="text-[#98ABEE] font-bold">09934814801</span>) اختصاص دارد. شما با شماره دیگری وارد شده‌اید.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16" dir="rtl">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#201658] via-[#1D24CA]/80 to-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -start-10 -bottom-10 w-64 h-64 bg-[#98ABEE]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#98ABEE]/30 border border-[#98ABEE]/50 px-3 py-1 rounded-full text-[#F9E8C9] text-xs font-bold">
              <ShieldAlert className="w-3.5 h-3.5 text-[#98ABEE]" />
              <span>پنل مدیریت انحصاری (شماره: 09934814801)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black">
              مدیریت کاربران و دوره‌ها
            </h1>
            <p className="text-[#F9E8C9]/80 text-sm leading-relaxed">
              در این پنل می‌توانید لیست تمامی دانش‌آموزان و نوجوانانی که در سایت ثبت‌نام کرده‌اند و در حال مشاهده دوره‌ها هستند را به همراه پیشرفت مشاهده کنید.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={loadUsers}
              className="px-4 py-3 bg-[#98ABEE]/20 hover:bg-[#98ABEE]/30 border border-[#98ABEE]/40 rounded-2xl text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
              بروزرسانی لیست
            </button>
            <button 
              onClick={clearUsers}
              className="px-4 py-3 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 rounded-2xl text-rose-200 font-bold text-xs flex items-center gap-2 transition-colors shadow-md"
            >
              <Trash2 className="w-4 h-4" />
              بازنشانی داده‌ها
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#98ABEE]">
            <span className="text-xs font-bold">کل کاربران ثبت‌نامی</span>
            <Users className="w-5 h-5 text-[#1D24CA]" />
          </div>
          <div className="text-3xl font-black">{users.length} نفر</div>
          <p className="text-xs text-[#F9E8C9]/60">فعال در پلتفرم بهشت پرامپت</p>
        </div>

        <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#98ABEE]">
            <span className="text-xs font-bold">در حال مشاهده دوره‌ها</span>
            <BookOpen className="w-5 h-5 text-[#1D24CA]" />
          </div>
          <div className="text-3xl font-black">{Math.max(1, users.length)} درس‌خوان</div>
          <p className="text-xs text-[#F9E8C9]/60">میانگین پیشرفت: ۶۸٪</p>
        </div>

        <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-6 text-white space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#98ABEE]">
            <span className="text-xs font-bold">دسترسی مدیر کل</span>
            <Award className="w-5 h-5 text-[#1D24CA]" />
          </div>
          <div className="text-xl font-black text-[#F9E8C9]">09934814801</div>
          <p className="text-xs text-[#F9E8C9]/60">سطح دسترسی: ادمین ارشد</p>
        </div>
      </div>

      {/* Users Table / List */}
      <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-[#98ABEE]/20 flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#98ABEE]" />
            لیست کاربران و وضعیت دوره‌ها
          </h2>
          <span className="text-xs bg-[#98ABEE]/20 text-[#98ABEE] px-3 py-1 rounded-full font-bold">
            {users.length} کاربر ثبت‌شده
          </span>
        </div>

        {users.length === 0 ? (
          <div className="p-12 text-center text-[#F9E8C9]/60 space-y-3">
            <Users className="w-12 h-12 mx-auto opacity-40 text-[#98ABEE]" />
            <p>هنوز کاربری ثبت‌نام نکرده است.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm text-white">
              <thead className="bg-[#1A1145] text-[#98ABEE] text-xs uppercase border-b border-[#98ABEE]/20">
                <tr>
                  <th className="px-6 py-4 font-bold">نام و سن</th>
                  <th className="px-6 py-4 font-bold">شماره تماس</th>
                  <th className="px-6 py-4 font-bold">ایمیل</th>
                  <th className="px-6 py-4 font-bold">پلن اشتراک</th>
                  <th className="px-6 py-4 font-bold">استریک (روز)</th>
                  <th className="px-6 py-4 font-bold">وضعیت دوره‌ها</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#98ABEE]/10">
                {users.map((u, idx) => (
                  <tr key={u.id || idx} className="hover:bg-[#1A1145]/50 transition-colors">
                    <td className="px-6 py-4 font-bold flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#1D24CA] text-white flex items-center justify-center font-black text-xs">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <div>{u.name}</div>
                        <div className="text-[11px] text-[#F9E8C9]/60">سن: {u.age || '۱۶'} سال</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-[#98ABEE]">{u.phone}</td>
                    <td className="px-6 py-4 text-[#F9E8C9]/80 text-xs">{u.email || '-'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${u.phone === '09934814801' ? 'bg-[#1D24CA] text-white' : 'bg-[#98ABEE]/20 text-[#98ABEE]'}`}>
                        {u.plan || 'رایگان'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Flame className="w-4 h-4 fill-amber-400" />
                        <span>{u.streak || 7} روز</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full w-fit">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>در حال یادگیری (پیشرفت: ۶۵٪)</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
