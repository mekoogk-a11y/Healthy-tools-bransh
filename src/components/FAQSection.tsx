import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  HelpCircle,
  ChevronDown,
  Sparkles,
  Search,
  MessageSquare
} from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { faqs, setCurrentView } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('الكل');

  const categories = ['الكل', 'عام', 'منتجات', 'تركيب وصيانة', 'عروض ومشاريع'];

  const filteredFaqs = faqs.filter((f) => {
    if (selectedCat !== 'الكل' && f.category !== selectedCat) return false;
    if (faqSearch.trim()) {
      const q = faqSearch.toLowerCase();
      return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <section className="py-16 bg-[#FAF5E8] relative border-b border-[#C5A059]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-3 py-1 rounded-full mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>إجابات واضحة ومباشرة</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
            الأسئلة الشائعة حول الأدوات الصحية والخدمات
          </h2>
          <p className="text-[#5E5852] text-sm mt-2">
            كل ما تود معرفته عن منتجاتنا، مواعيد التوريد، خدمات التركيب وضمانات السباكة.
          </p>
        </div>

        {/* Search & Tabs */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث في الأسئلة الشائعة..."
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full pl-4 pr-11 py-3 rounded-2xl bg-white border border-[#C5A059]/40 focus:border-[#8B1E2D] text-sm outline-none shadow-sm"
            />
            <Search className="w-5 h-5 text-[#8B1E2D] absolute right-4 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCat === c
                    ? 'bg-[#8B1E2D] text-white'
                    : 'bg-white text-[#1E1B18] border border-[#C5A059]/30 hover:bg-[#F3EADB]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-sm text-[#5E5852] bg-white rounded-2xl border border-[#C5A059]/30">
              لم يتم العثور على سؤال مطابق لبحثك.
            </div>
          ) : (
            filteredFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#C5A059]/30 overflow-hidden shadow-sm transition"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-right flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#1E1B18] hover:text-[#8B1E2D] transition cursor-pointer"
                  >
                    <span className="font-['Cairo',sans-serif]">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8B1E2D] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5E5852] leading-relaxed border-t border-[#F3EADB] bg-[#FAF5E8]/40 animate-in fade-in duration-200">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* CTA box */}
        <div className="mt-8 bg-gradient-to-r from-[#8B1E2D] to-[#66101F] rounded-2xl p-6 text-white text-center sm:flex sm:items-center sm:justify-between gap-4 shadow-md">
          <div className="text-right mb-4 sm:mb-0">
            <h4 className="text-base font-bold font-['Cairo',sans-serif]">
              لديك سؤال أو استفسار فني خاص بمشروعك؟
            </h4>
            <p className="text-xs text-amber-200 mt-1">
              فريقنا الهندسي جاهز لتقديم المشورة ودراسة جداول الكميات.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('contact')}
            className="bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs px-5 py-2.5 rounded-xl shadow transition whitespace-nowrap cursor-pointer"
          >
            تواصل معنا عبر النموذج
          </button>
        </div>
      </div>
    </section>
  );
};
