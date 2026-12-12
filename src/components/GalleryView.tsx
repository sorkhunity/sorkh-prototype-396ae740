import React, { useState } from 'react';
import { Sparkles, Trash2, Copy, Check, ExternalLink, Filter, Search, Tag, Eye } from 'lucide-react';
import { SavedPrompt } from '../types';

interface GalleryViewProps {
  prompts: SavedPrompt[];
  onDeletePrompt: (id: string) => void;
  onSelectPrompt: (prompt: SavedPrompt) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ prompts = [], onDeletePrompt, onSelectPrompt }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = prompts.filter(p => 
    p.rawIdea.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.englishPrompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#201658] via-[#98ABEE]/30 to-[#201658] border border-[#98ABEE]/40 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-start">
          <span className="text-xs text-[#F9E8C9] font-bold bg-[#201658]/60 px-3 py-1 rounded-full border border-[#1D24CA]/30">آرشیو شخصی راحیل</span>
          <h2 className="text-2xl font-black text-white">گالری پرامپت‌های مهندسی‌شده</h2>
          <p className="text-xs sm:text-sm text-[#F9E8C9]/80 max-w-lg">
            تمامی پرامپت‌هایی که تا امروز با جادوگر بهشت پرامپت ساخته‌اید اینجا ذخیره شده‌اند تا هر زمان خواستید مجدداً استفاده کنید.
          </p>
        </div>
        <div className="bg-[#98ABEE]/20 border border-[#98ABEE]/40 p-4 rounded-2xl text-center min-w-[140px]">
          <span className="text-2xl font-black text-[#1D24CA] block">{prompts.length}</span>
          <span className="text-xs text-[#F9E8C9]/70">پرامپت ذخیره‌شده</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#201658] p-4 rounded-2xl border border-[#98ABEE]/30 shadow-md">
        <div className="relative w-full sm:w-80">
          <Search className="absolute right-3 top-3 w-4 h-4 text-[#F9E8C9]/50" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجو در ایده‌ها یا پرامپت‌ها..."
            className="w-full bg-[#98ABEE]/15 border border-[#98ABEE]/30 rounded-xl pr-10 pl-4 py-2 text-xs sm:text-sm text-[#201658] placeholder-[#F9E8C9]/40 focus:outline-none focus:border-[#1D24CA]"
          />
        </div>
        <div className="text-xs text-[#F9E8C9]/70 flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#1D24CA]" />
          <span>نمایش {filteredPrompts.length} از {prompts.length} پرامپت</span>
        </div>
      </div>

      {/* Prompts Grid */}
      {filteredPrompts.length === 0 ? (
        <div className="bg-[#201658] border border-[#98ABEE]/30 rounded-3xl p-12 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#98ABEE]/20 flex items-center justify-center mx-auto text-[#1D24CA]">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">پرامپتی یافت نشد</h3>
          <p className="text-xs text-[#F9E8C9]/70 max-w-md mx-auto">
            هنوز پرامپتی با این مشخصات ذخیره نکرده‌اید یا عبارت جستجوی شما مطابقت ندارد. از طریق جادوگر پرامپت ایده‌های خود را بسازید!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrompts.map((item) => (
            <div 
              key={item.id}
              className="bg-[#201658] border border-[#98ABEE]/40 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-[#1D24CA]/50 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#F9E8C9] bg-[#201658]/60 px-3 py-1 rounded-full border border-[#1D24CA]/30">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString('fa-IR') : 'امروز'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onDeletePrompt?.(item.id)}
                      title="حذف پرامپت"
                      className="text-[#F9E8C9]/50 hover:text-[#1D24CA] p-1.5 rounded-lg hover:bg-[#1D24CA]/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-[#F9E8C9]/60 font-bold">ایده خام راحیل:</span>
                  <p className="text-sm font-bold text-white">«{item.rawIdea}»</p>
                </div>

                <div className="bg-[#98ABEE]/15 border border-[#98ABEE]/30 p-3.5 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#98ABEE] font-bold">پرامپت مهندسی‌شده انگلیسی:</span>
                    <button
                      onClick={() => handleCopy(item.englishPrompt, item.id)}
                      className="text-xs text-[#F9E8C9] hover:text-[#98ABEE] flex items-center gap-1 font-bold bg-[#201658]/50 px-2.5 py-1 rounded-lg border border-[#1D24CA]/30"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D24CA]" />
                          <span>کپی شد!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>کپی متن</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-mono text-[#F9E8C9]/95 bg-[#201658]/80 p-3 rounded-xl border border-[#98ABEE]/20 select-all" dir="ltr">
                    {item.englishPrompt}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="text-[10px] bg-[#98ABEE]/20 border border-[#98ABEE]/30 text-[#201658] px-2.5 py-1 rounded-lg flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3 text-[#1D24CA]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#98ABEE]/20 flex items-center justify-between text-xs text-[#F9E8C9]/60">
                <span>دسته‌بندی: هوش مصنوعی و طراحی مد</span>
                <button
                  onClick={() => onSelectPrompt?.(item)}
                  className="text-[#1D24CA] hover:text-[#98ABEE] font-bold flex items-center gap-1"
                >
                  <span>مشاهده در جادوگر</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
