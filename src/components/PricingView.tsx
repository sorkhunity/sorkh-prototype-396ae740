import React, { useState } from 'react';
import { Check, Sparkles, Shield, Zap, Crown, Building2, Award, ArrowRight } from 'lucide-react';

interface PricingViewProps {
  currentPlan: string;
  onSelectPlan: (planName: string, price: number) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ currentPlan, onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [successModal, setSuccessModal] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      name: 'رایگان',
      priceMonthly: 0,
      priceYearly: 0,
      badge: 'شروع مسیر',
      description: 'مناسب برای آشنایی با محیط بهشت پرامپت و تست جادوگر',
      features: [
        '۵ پرامپت روزانه در جادوگر',
        'دسترسی به ۳ مینی‌درس مقدماتی',
        'ذخیره تا ۱۰ پرامپت در گالری',
        'پشتیبانی کامیونیتی'
      ],
      popular: false,
      cta: 'پلن فعلی شما'
    },
    {
      id: 'pro',
      name: 'حرفه‌ای پرو (راحیل)',
      priceMonthly: 299000,
      priceYearly: 2800000,
      badge: 'پیشنهاد ویژه راحیل ⭐',
      description: 'مناسب برای علاقه‌مندان به طراحی مد و استایل گوچی با هوش مصنوعی',
      features: [
        'پرامپت نامحدود در جادوگر پیشرفته',
        'دسترسی کامل به تمامی ۱۲ مینی‌درس',
        'ذخیره نامحدود پرامپت در گالری شخصی',
        'موتور هوش مصنوعی اختصاصی مد و استایل',
        'گواهینامه پایان دوره دیجیتال'
      ],
      popular: true,
      cta: 'انتخاب پلیر پرو'
    },
    {
      id: 'vip',
      name: 'ویژه (VIP)',
      priceMonthly: 699000,
      priceYearly: 6500000,
      badge: 'پیشرفته',
      description: 'برای طراحان حرفه‌ای و تولیدکنندگان محتوای دیجیتال',
      features: [
        'همه امکانات پلن پرو',
        'مشاوره اختصاصی هفتگی با متخصصین AI',
        'خروجی‌های رزولوشن بالا (4K & Cinematic)',
        'پشتیبانی اختصاصی VIP'
      ],
      popular: false,
      cta: 'خرید پلن ویژه'
    },
    {
      id: 'enterprise',
      name: 'سازمانی',
      priceMonthly: 2990000,
      priceYearly: 28000000,
      badge: 'تیمی',
      description: 'مخصوص آموزشگاه‌ها، آژانس‌ها و تیم‌های طراحی',
      features: [
        'پنل مدیریت چندکاربره تیمی',
        'آموزش اختصاصی درون‌سازمانی',
        'API اختصاصی اتصال به ابزارها',
        'مدیر اکانت اختصاصی ۲۴ ساعته'
      ],
      popular: false,
      cta: 'تماس با فروش'
    }
  ];

  const handleBuy = (plan: typeof plans[0]) => {
    const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
    onSelectPlan?.(plan.name, price);
    setSuccessModal(plan.name);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs text-[#F9E8C9] font-bold bg-[#201658]/60 px-4 py-1.5 rounded-full border border-[#1D24CA]/30">
          سرمایه‌گذاری روی آینده هوش مصنوعی
        </span>
        <h2 className="text-3xl font-black text-white">تعرفه‌ها و اشتراک‌های بهشت پرامپت</h2>
        <p className="text-xs sm:text-sm text-[#F9E8C9]/80">
          با انتخاب پلن مناسب، قفل تمام آموزش‌های تخصصی مد و استایل و جادوگر نامحدود پرامپت را باز کنید.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              billingCycle === 'monthly' 
                ? 'bg-[#98ABEE] text-[#201658] shadow-lg' 
                : 'bg-[#201658] text-[#F9E8C9]/70 border border-[#98ABEE]/30'
            }`}
          >
            پرداخت ماهانه
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              billingCycle === 'yearly' 
                ? 'bg-[#98ABEE] text-[#201658] shadow-lg' 
                : 'bg-[#201658] text-[#F9E8C9]/70 border border-[#98ABEE]/30'
            }`}
          >
            <span>پرداخت سالانه</span>
            <span className="bg-[#1D24CA] text-white text-[10px] px-2 py-0.5 rounded-full">۲۰٪ تخفیف</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => {
          const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
          return (
            <div
              key={plan.id}
              className={`relative bg-[#201658] rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                plan.popular 
                  ? 'border-[#1D24CA] shadow-2xl shadow-[#1D24CA]/20 scale-105 z-10' 
                  : 'border-[#98ABEE]/40 hover:border-[#98ABEE]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 right-1/2 translate-x-1/2 bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] text-white text-[11px] font-black px-4 py-1 rounded-full shadow-md">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] text-[#F9E8C9] font-bold bg-[#201658]/60 px-2.5 py-1 rounded-lg border border-[#1D24CA]/30">
                    {plan.badge}
                  </span>
                  <h3 className="text-lg font-black text-white mt-2">{plan.name}</h3>
                  <p className="text-[11px] text-[#F9E8C9]/70 mt-1 min-h-[32px]">{plan.description}</p>
                </div>

                <div className="py-3 border-y border-[#98ABEE]/20">
                  {price === 0 ? (
                    <div className="text-2xl font-black text-white">رایگان</div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-white">{(price ?? 0).toLocaleString('fa-IR')}</span>
                      <span className="text-xs text-[#F9E8C9]/60">تومان / {billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'}</span>
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#F9E8C9]/90">
                      <Check className="w-4 h-4 text-[#1D24CA] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => handleBuy(plan)}
                  className={`w-full py-3 rounded-2xl text-xs font-black transition-all shadow-lg ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] hover:from-[#1D24CA] hover:to-[#201658] text-white shadow-[#1D24CA]/30'
                      : 'bg-[#98ABEE] hover:bg-[#1D24CA] text-[#201658] shadow-[#1D24CA]/20'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Credit Packs Banner */}
      <div className="bg-[#201658] border border-[#98ABEE]/40 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-start">
          <span className="text-xs text-[#F9E8C9] font-bold bg-[#201658]/60 px-3 py-1 rounded-full border border-[#1D24CA]/30">بسته اقتصادی</span>
          <h3 className="text-xl font-black text-white">بسته اعتبار ۵۰ عددی پرامپت</h3>
          <p className="text-xs sm:text-sm text-[#F9E8C9]/80 max-w-md">
            نیاز به دسترسی موقت بدون خرید اشتراک ماهانه دارید؟ بسته ۵۰ تایی پرامپت جادوگر را فقط با ۵۰,۰۰۰ تومان دریافت کنید.
          </p>
        </div>
        <button
          onClick={() => {
            onSelectPlan?.('بسته اعتبار ۵۰ تایی', 50000);
            setSuccessModal('بسته اعتبار ۵۰ تایی');
          }}
          className="bg-[#1D24CA] hover:bg-[#1D24CA] text-white px-6 py-3 rounded-2xl text-xs font-black shadow-lg shadow-[#1D24CA]/30 transition-all shrink-0"
        >
          خرید بسته ۵۰ تایی (۵۰,۰۰۰ تومان)
        </button>
      </div>

      {/* Success Payment Modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#201658] border border-[#1D24CA]/50 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 bg-[#1D24CA]/20 text-[#F9E8C9] rounded-full flex items-center justify-center mx-auto border border-[#1D24CA]/40">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-xs text-[#F9E8C9] font-bold bg-[#201658]/60 px-3 py-1 rounded-full border border-[#1D24CA]/30">پرداخت موفق درگاه شبیه‌ساز</span>
              <h3 className="text-xl font-black text-white">تبریک راحیل عزیز! 🎉</h3>
              <p className="text-xs sm:text-sm text-[#F9E8C9]/80">
                اشتراک <span className="text-[#1D24CA] font-bold">{successModal}</span> با موفقیت برای شما فعال شد و تمامی امکانات ویژه باز شد.
              </p>
            </div>
            <div className="bg-[#98ABEE]/15 border border-[#98ABEE]/30 p-4 rounded-2xl text-start space-y-1 text-xs">
              <div className="flex justify-between text-[#F9E8C9]/70">
                <span>کد پیگیری تراکنش:</span>
                <span className="font-mono text-white">BP-98421076</span>
              </div>
              <div className="flex justify-between text-[#F9E8C9]/70">
                <span>تاریخ فعال‌سازی:</span>
                <span className="text-white">امروز (۱۴۰۳/۱۲/۱۵)</span>
              </div>
            </div>
            <button
              onClick={() => setSuccessModal(null)}
              className="w-full bg-gradient-to-r from-[#1D24CA] to-[#1D24CA] text-white py-3 rounded-2xl text-xs font-black shadow-lg shadow-[#1D24CA]/30 hover:opacity-95 transition-all"
            >
              بازگشت به داشبورد و شروع یادگیری
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
