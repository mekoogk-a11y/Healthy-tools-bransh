import React from 'react';
import { useStore } from '../context/StoreContext';
import officialLogo from '../assets/images/sanitary_artisan_crest_1786646851871.jpg';
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  Award,
  CheckCircle2,
  Volume2,
  Droplet,
  Layers,
  Wrench,
  PhoneCall,
  Download
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentView, setIsCartOpen, setIsSudaneseModalOpen, setIsInstallModalOpen, filterProductsByCategory } = useStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5E8] via-[#F3EADB] to-[#FAF5E8] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#C5A059]/30">
      {/* Decorative background grid and lighting circles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#8B1E2D] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left / Main Text Column (RTL Start) */}
          <div className="lg:col-span-7 flex flex-col items-start text-right">
            {/* Division Seal Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-[#8B1E2D]/10 border border-[#8B1E2D]/20 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B1E2D] animate-ping" />
              <span className="text-xs sm:text-sm font-bold text-[#8B1E2D] tracking-wide">
                الجهة التخصصية الرائدة في تجهيزات الحمامات والسباكة الحديثة
              </span>
              <span className="bg-amber-400 text-red-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                تغطية كل مدن الخرطوم وجميع ولايات السودان 🇸🇩
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#8B1E2D] tracking-tight leading-[1.2] font-['Cairo',sans-serif] mb-4">
              شُعبة حرفي <br className="hidden sm:inline" />
              <span className="text-[#66101F] relative">
                الأدوات الصحية
                <span className="absolute -bottom-2 right-0 left-0 h-1.5 bg-gradient-to-r from-[#C5A059] to-transparent rounded-full" />
              </span>
            </h1>

            {/* Slogan */}
            <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#C5A059] mb-4 font-['Cairo',sans-serif] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#C5A059] shrink-0" />
              <span>«حلول عصرية لحمام أنيق وسباكة متكاملة»</span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#5E5852] leading-relaxed max-w-2xl mb-8 font-medium">
              الوجهة التجارية الأولى والموثوقة لتوريد وتركيب أحدث الأدوات الصحية، المراحيض الذكية، المغاسل الرخامية، خلاطات الذهب والكروم، شاورات الاستحمام المطرية، ومستلزمات السباكة المتطورة للفلل والقصور والمشاريع السكنية.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-6">
              <button
                onClick={() => setCurrentView('products')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 bg-[#8B1E2D] hover:bg-[#66101F] text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-[#8B1E2D]/25 hover:shadow-xl transition transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>تصفح المنتجات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* Direct WhatsApp Contact Button */}
              <a
                href="https://wa.me/249123706484"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 px-5 py-3.5 rounded-xl font-black text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
                title="تواصل معنا عبر واتساب 012 370 6484"
              >
                <svg className="w-5 h-5 fill-current text-slate-950 shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
                </svg>
                <span>واتساب: 012 370 6484</span>
              </a>

              {/* Direct Mobile Call Button */}
              <a
                href="tel:0123706484"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-red-950 px-5 py-3.5 rounded-xl font-black text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
                title="اتصال مباشر: 012 370 6484"
              >
                <PhoneCall className="w-4 h-4 text-red-950" />
                <span>موبايل: 012 370 6484</span>
              </a>

              {/* Download App Hero CTA */}
              <button
                onClick={() => setIsInstallModalOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-3.5 rounded-xl font-extrabold text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 border border-emerald-300/40 cursor-pointer"
                title="تنزيل وتثبيت التطبيق على جهازك"
              >
                <Download className="w-4 h-4 animate-bounce" />
                <span>تنزيل التطبيق 📲</span>
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C5A059] to-[#E7C97C] hover:from-[#B89347] hover:to-[#D8B966] text-[#4A0E17] px-5 py-3.5 rounded-xl font-black text-sm shadow hover:shadow-md transition cursor-pointer"
              >
                <span>طلب تسعير فوري (RFQ)</span>
              </button>
            </div>

            {/* Key Trust Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-6 border-t border-[#C5A059]/30">
              <div className="flex flex-col items-start bg-white/70 p-3 rounded-xl border border-[#C5A059]/20">
                <span className="text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">+500</span>
                <span className="text-xs text-[#5E5852] font-semibold">منتج أصلي معتمد</span>
              </div>
              <div className="flex flex-col items-start bg-white/70 p-3 rounded-xl border border-[#C5A059]/20">
                <span className="text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">16</span>
                <span className="text-xs text-[#5E5852] font-semibold">تصنيف تخصصي متكامل</span>
              </div>
              <div className="flex flex-col items-start bg-white/70 p-3 rounded-xl border border-[#C5A059]/20">
                <span className="text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">100%</span>
                <span className="text-xs text-[#5E5852] font-semibold">ضمان ضد التسريب</span>
              </div>
              <div className="flex flex-col items-start bg-white/70 p-3 rounded-xl border border-[#C5A059]/20">
                <span className="text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">VIP</span>
                <span className="text-xs text-[#5E5852] font-semibold">خدمة مشاريع وفلل</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Luxury Image + Official Crest */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* Main Visual Card */}
            <div className="relative w-full max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              {/* Luxury Bathroom Hero Photo */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85"
                  alt="تجهيزات حمام عصري فاخر من شُعبة حرفي الأدوات الصحية"
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Floating Official Division Crest Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border-2 border-[#C5A059] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white p-0.5 border border-[#C5A059]/40 flex items-center justify-center overflow-hidden shadow shrink-0">
                    <img
                      src={officialLogo}
                      alt="شعار شُعبة حرفي الأدوات الصحية"
                      className="w-full h-full object-contain mix-blend-multiply"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-black text-[#8B1E2D]">شُعبة حرفي الأدوات الصحية</span>
                    <span className="text-[10px] text-[#C5A059] font-extrabold">ولاية الخرطوم - معتمد</span>
                  </div>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 right-4 left-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-[#8B1E2D] text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
                      تشطيبات ملكية 2026
                    </span>
                    <span className="text-xs text-amber-200 font-medium">مغاسل رخام وخلاطات PVD ذهب</span>
                  </div>
                  <p className="text-sm font-semibold text-white/95 line-clamp-1">
                    تنفيذ متكامل بأيدي حرفيين ومهندسين متخصصين
                  </p>
                </div>
              </div>

              {/* Quick Category Chips Strip under Hero */}
              <div className="p-4 bg-gradient-to-r from-[#FAF5E8] to-[#F3EADB] border-t border-[#C5A059]/30 flex items-center justify-between gap-2 overflow-x-auto">
                <button
                  onClick={() => filterProductsByCategory('toilets')}
                  className="px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-[#8B1E2D] border border-[#C5A059]/40 hover:bg-[#8B1E2D] hover:text-white transition whitespace-nowrap"
                >
                  المراحيض الذكية
                </button>
                <button
                  onClick={() => filterProductsByCategory('mixers')}
                  className="px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-[#8B1E2D] border border-[#C5A059]/40 hover:bg-[#8B1E2D] hover:text-white transition whitespace-nowrap"
                >
                  خلاطات الذهب
                </button>
                <button
                  onClick={() => filterProductsByCategory('showers')}
                  className="px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-[#8B1E2D] border border-[#C5A059]/40 hover:bg-[#8B1E2D] hover:text-white transition whitespace-nowrap"
                >
                  أنظمة الدش
                </button>
                <button
                  onClick={() => filterProductsByCategory('pipes')}
                  className="px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-[#8B1E2D] border border-[#C5A059]/40 hover:bg-[#8B1E2D] hover:text-white transition whitespace-nowrap"
                >
                  مواسير PPR
                </button>
              </div>
            </div>

            {/* Interactive Audio Callout under Hero Image */}
            <div
              onClick={() => setIsSudaneseModalOpen(true)}
              className="mt-4 w-full max-w-md lg:max-w-none bg-gradient-to-r from-[#8B1E2D] to-[#66101F] text-white p-3.5 rounded-2xl shadow-md flex items-center justify-between cursor-pointer hover:shadow-lg transition border border-[#C5A059]/50 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center shadow font-bold group-hover:scale-110 transition">
                  <Volume2 className="w-5 h-5 text-red-950" />
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-300 block">
                    استمع الآن للتسجيل الإعلاني:
                  </span>
                  <span className="text-sm font-black text-white">
                    صوت إعلاني حماسي بالعامية السودانية 🎙️
                  </span>
                </div>
              </div>
              <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full text-amber-200 font-bold">
                تشغيل
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
