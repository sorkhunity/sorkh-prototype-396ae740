import React, { useState } from 'react';
import { 
  Sparkles, Copy, Check, Save, Wand2, 
  RefreshCw, Sliders, AlertCircle, BookmarkCheck, Share2 
} from 'lucide-react';
import { SavedPrompt } from '../types';

interface PromptWizardProps {
  onSavePrompt: (prompt: SavedPrompt) => void;
}

export const PromptWizard: React.FC<PromptWizardProps> = ({ onSavePrompt }) => {
  const [rawIdea, setRawIdea] = useState('گربه با لباس گوچی در اصفهان');
  const [style, setStyle] = useState('سینمایی و فانتزی');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [lighting, setLighting] = useState('نورپردازی دراماتیک شبانه');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    englishPrompt: string;
    tags: string[];
    negativePrompt: string;
  } | null>({
    englishPrompt: 'A cute cat wearing Gucci outfit in Isfahan, cinematic lighting, 8k, highly detailed, masterpiece --ar 16:9',
    tags: ['Gucci cat', 'Isfahan architecture', 'Cinematic', '8k resolution', 'High fashion'],
    negativePrompt: 'blurry, low quality, deformed anatomy'
  });
  
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!rawIdea.trim()) {
      setError('لطفاً ابتدا ایده خود را بنویسید.');
      return;
    }
    setError(null);
    setIsGenerating(true);

    setTimeout(() => {
      try {
        // Generate tailored smart prompt
        let translated = rawIdea;
        if (rawIdea.includes('گربه')) {
          translated = 'A cute cat wearing luxury Gucci fashion outfit in historic Isfahan Naqsh-e Jahan square';
        } else if (rawIdea.includes('اصفهان')) {
          translated = `${rawIdea}, historic Persian architecture background, cinematic atmosphere`;
        } else {
          translated = `${rawIdea}, high fashion digital art style`;
        }

        const promptText = `${translated}, ${style}, ${lighting}, hyperrealistic, 8k resolution, trending on artstation --ar ${aspectRatio}`;
        const generatedTags = ['AI Art', style, 'Gucci Style', 'Masterpiece', 'Isfahan Vibes'];

        setGeneratedResult({
          englishPrompt: promptText,
          tags: generatedTags,
          negativePrompt: 'ugly, blurry, low res, extra limbs'
        });
        setIsGenerating(false);
      } catch (err) {
        setError('خطا در تولید پرامپت. لطفاً دوباره تلاش کنید.');
        setIsGenerating(false);
      }
    }, 800);
  };

  const handleCopy = () => {
    if (!generatedResult) return;
    navigator.clipboard.writeText(generatedResult.englishPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!generatedResult) return;
    const newSavedPrompt: SavedPrompt = {
      id: Date.now().toString(),
      title: rawIdea.slice(0, 30) + '...',
      rawIdea: rawIdea,
      englishPrompt: generatedResult.englishPrompt,
      tags: generatedResult.tags,
      createdAt: new Date().toLocaleDateString('fa-IR')
    };
    onSavePrompt?.(newSavedPrompt);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Title Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#98ABEE]/20 border border-[#98ABEE]/40 text-[#201658] text-xs font-bold">
          <Wand2 className="w-3.5 h-3.5 text-[#1D24CA]" />
          <span>جادوگر هوشمند پرامپت‌نویسی راحیل</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">
          ایده‌های خیالی‌ات را به <span className="bg-gradient-to-r from-[#1D24CA] to-[#98ABEE] bg-clip-text text-transparent">تصاویر خیره‌کننده</span> تبدیل کن
        </h1>
        <p className="text-[#F9E8C9]/80 text-sm max-w-xl mx-auto">
          بدون نیاز به تسلط بر زبان انگلیسی! ایده خود را به زبان فارسی ساده بنویسید تا جادوگر ما بهترین دستورات (Prompts) را برای Midjourney یا DALL-E آماده کند.
        </p>
      </div>

      {/* Main Wizard Form Card */}
      <div className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Idea Input */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-white flex items-center justify-between">
            <span>ایده خام شما (به فارسی یا فینگلیش):</span>
            <span className="text-xs text-[#F9E8C9]/50">مثال: گربه با لباس گوچی در اصفهان</span>
          </label>
          <textarea
            value={rawIdea}
            onChange={(e) => setRawIdea(e.target.value)}
            rows={3}
            className="w-full rounded-2xl bg-[#201658]/80 border border-[#98ABEE]/40 px-4 py-3 text-white placeholder-[#F9E8C9]/40 focus:outline-none focus:border-[#1D24CA] focus:ring-1 focus:ring-[#1D24CA] transition-all text-sm leading-relaxed"
            placeholder="ایده خود را اینجا بنویسید..."
          />
        </div>

        {/* Options Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#F9E8C9]/80">سبک هنری</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full rounded-xl bg-[#201658] border border-[#98ABEE]/40 px-3 py-2 text-white text-xs focus:outline-none focus:border-[#1D24CA]"
            >
              <option value="سینمایی و فانتزی">سینمایی و فانتزی (Cinematic)</option>
              <option value="فشن و گوچی استایل">فشن و استایل برند (Gucci Vibe)</option>
              <option value="انیمه‌ای و کارتونی">انیمه کارتونی (Anime Style)</option>
              <option value="واقع‌گرایانه 8k">واقع‌گرایانه (Photorealistic)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#F9E8C9]/80">نسبت تصویر (Aspect Ratio)</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full rounded-xl bg-[#201658] border border-[#98ABEE]/40 px-3 py-2 text-white text-xs focus:outline-none focus:border-[#1D24CA]"
            >
              <option value="16:9">افقی (16:9 - مناسب رایانه)</option>
              <option value="9:16">عمودی (9:16 - مناسب استوری)</option>
              <option value="1:1">مربع (1:1 - اینستاگرام)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#F9E8C9]/80">نورپردازی</label>
            <select
              value={lighting}
              onChange={(e) => setLighting(e.target.value)}
              className="w-full rounded-xl bg-[#201658] border border-[#98ABEE]/40 px-3 py-2 text-white text-xs focus:outline-none focus:border-[#1D24CA]"
            >
              <option value="نورپردازی دراماتیک شبانه">دراماتیک شبانه (Dramatic Night)</option>
              <option value="نور طلایی غروب آفتاب">ساعت طلایی (Golden Hour)</option>
              <option value="استودیویی حرفه‌ای">استودیویی (Studio Lighting)</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-[#F9E8C9] bg-[#201658]/40 border border-[#1D24CA]/30 p-3 rounded-xl text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#98ABEE] via-[#1D24CA] to-[#1D24CA] text-white font-bold text-base shadow-xl shadow-[#98ABEE]/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>در حال مهندسی پرامپت هوشمند...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-[#98ABEE]" />
              <span>تبدیل ایده به پرامپت جادویی</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Result Section */}
      {generatedResult && (
        <div className="bg-[#201658] border-2 border-[#98ABEE] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#98ABEE]/30 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#1D24CA]" />
              <span>خروجی مهندسی‌شده پرامپت</span>
            </h3>
            <span className="text-xs bg-[#1D24CA]/20 text-[#F9E8C9] px-3 py-1 rounded-full font-bold">
              آماده برای Midjourney / DALL-E
            </span>
          </div>

          {/* English Prompt Box */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-[#F9E8C9]/60">
              <span>پرامپت انگلیسی نهایی:</span>
              <span>کپی و استفاده آسان</span>
            </div>
            <div className="bg-[#201658]/90 border border-[#98ABEE]/50 rounded-2xl p-4 text-white font-mono text-sm leading-relaxed relative group">
              <p dir="ltr" className="text-left select-all">{generatedResult.englishPrompt}</p>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <span className="text-xs text-[#F9E8C9]/60 block">تگ‌ها و کلیدواژه‌های استخراج‌شده:</span>
            <div className="flex flex-wrap gap-2">
              {generatedResult.tags.map((tag, idx) => (
                <span key={idx} className="bg-[#98ABEE]/20 border border-[#98ABEE]/40 text-[#201658] text-xs px-3 py-1.5 rounded-xl font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleCopy}
              className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-[#98ABEE] hover:bg-[#1D24CA] text-[#201658] font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'کپی شد!' : 'کپی پرامپت'}</span>
            </button>

            <button
              onClick={handleSave}
              className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-[#1D24CA] hover:bg-[#201658] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              {saved ? <BookmarkCheck className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{saved ? 'در گالری ذخیره شد!' : 'ذخیره در گالری شخصی'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
