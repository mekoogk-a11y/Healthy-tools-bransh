import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import officialLogo from '../assets/images/sanitary_artisan_crest_1786646851871.jpg';
import appIconImg from '../assets/images/app_icon_sanitary_1786648983265.jpg';
import {
  Sparkles,
  Mail,
  ShieldCheck,
  Send,
  ArrowLeft,
  Award,
  Layers,
  Wrench,
  CheckCircle2,
  Mic,
  PhoneCall,
  Download,
  Smartphone
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, setFilters, setIsSudaneseModalOpen, setIsInstallModalOpen, showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    showToast('success', 'تم اشتراكك في النشرة الإخبارية والعروض بنجاح');
    setNewsletterEmail('');
  };

  const navTo = (view: 'home' | 'products' | 'services' | 'gallery' | 'offers' | 'about' | 'contact' | 'admin') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filterToCat = (catId: string) => {
    setFilters((prev) => ({ ...prev, selectedCategory: catId }));
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4A0A14] text-white pt-16 pb-8 border-t-4 border-[#C5A059] relative overflow-hidden text-right font-['Cairo',sans-serif]">
      {/* Background Subtle Luxury Patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B1E2D]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Col 1: Brand info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#C5A059] flex items-center justify-center p-1 shadow-md shrink-0">
                <img
                  src={officialLogo}
                  alt="شعار شُعبة حرفي الأدوات الصحية - ولاية الخرطوم"
                  className="w-full h-full object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">
                  شُعبة حرفي الأدوات الصحية
                </h3>
                <span className="text-xs text-amber-300 font-bold block">
                  Sanitary Ware Artisans Division
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed max-w-sm">
              المؤسسة المتخصصة والرائدة في توريد وتركيب وتجهيز أرقى الأدوات الصحية، السيراميك، كبائن الشاور، وأنظمة السباكة الحديثة والمعزولة للفلل والمشاريع الكبرى.
            </p>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-amber-400/30 text-xs space-y-2">
              <div className="text-amber-200">
                <span className="font-bold block text-white mb-0.5">📍 نطاق التغطية والشحن:</span>
                خدماتنا وتوريداتنا في كل مدن الخرطوم (الخرطوم، أم درمان، بحري) وجميع ولايات السودان الـ 18.
              </div>

              {/* Direct WhatsApp & Mobile Contact Cards */}
              <div className="pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://wa.me/249123706484"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 p-2 rounded-xl font-bold transition shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current text-slate-950 shrink-0" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
                  </svg>
                  <div>
                    <span className="text-[10px] block opacity-80 font-medium">واتساب مباشر</span>
                    <span className="text-xs font-black dir-ltr">012 370 6484</span>
                  </div>
                </a>

                <a
                  href="tel:0123706484"
                  className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-red-950 p-2 rounded-xl font-bold transition shadow-sm"
                >
                  <PhoneCall className="w-4 h-4 text-red-950 shrink-0" />
                  <div>
                    <span className="text-[10px] block opacity-80 font-medium">اتصال موبايل</span>
                    <span className="text-xs font-black dir-ltr">012 370 6484</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Download App & Audio Action Triggers */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => setIsInstallModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-3.5 py-2.5 rounded-xl font-extrabold text-xs shadow-lg transition cursor-pointer transform hover:scale-105 border border-emerald-300/40"
              >
                <Download className="w-4 h-4 text-slate-950 animate-bounce" />
                <span>تنزيل التطبيق للجوال 📲</span>
              </button>

              <button
                onClick={() => setIsSudaneseModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-400 text-red-950 px-3.5 py-2.5 rounded-xl font-black text-xs shadow-lg transition cursor-pointer transform hover:scale-105"
              >
                <Mic className="w-4 h-4" />
                <span>الإعلان الصوتي (سوداني) 🎙️</span>
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-black text-amber-300 pb-2 border-b border-white/10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>روابط سريعة</span>
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <button onClick={() => navTo('home')} className="hover:text-amber-300 transition">
                  الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => navTo('products')} className="hover:text-amber-300 transition">
                  كتالوج المنتجات
                </button>
              </li>
              <li>
                <button onClick={() => navTo('offers')} className="hover:text-amber-300 transition">
                  العروض المميزة والباقات
                </button>
              </li>
              <li>
                <button onClick={() => navTo('services')} className="hover:text-amber-300 transition">
                  خدمات السباكة والتركيب
                </button>
              </li>
              <li>
                <button onClick={() => navTo('gallery')} className="hover:text-amber-300 transition">
                  معرض المشاريع والأعمال
                </button>
              </li>
              <li>
                <button onClick={() => navTo('about')} className="hover:text-amber-300 transition">
                  من نحن ورؤيتنا
                </button>
              </li>
              <li>
                <button onClick={() => navTo('contact')} className="hover:text-amber-300 transition">
                  تواصل معنا وطلب تسعير
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Main Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black text-amber-300 pb-2 border-b border-white/10 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>أبرز أقسام الأدوات الصحية</span>
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-white/80">
              <button onClick={() => filterToCat('toilets')} className="text-right hover:text-amber-300">
                • المراحيض والشطافات
              </button>
              <button onClick={() => filterToCat('washbasins')} className="text-right hover:text-amber-300">
                • المغاسل والرخام
              </button>
              <button onClick={() => filterToCat('mixers')} className="text-right hover:text-amber-300">
                • الخلاطات والشورات
              </button>
              <button onClick={() => filterToCat('showers')} className="text-right hover:text-amber-300">
                • أنظمة الدش المطري
              </button>
              <button onClick={() => filterToCat('plumbing_pipes')} className="text-right hover:text-amber-300">
                • شبكات السباكة والمواسير
              </button>
              <button onClick={() => filterToCat('accessories')} className="text-right hover:text-amber-300">
                • إكسسوارات الحمامات
              </button>
              <button onClick={() => filterToCat('smart_bathrooms')} className="text-right hover:text-amber-300">
                • الحمامات الذكية
              </button>
              <button onClick={() => filterToCat('water_heaters')} className="text-right hover:text-amber-300">
                • السخانات والمضخات
              </button>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black text-amber-300 pb-2 border-b border-white/10 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>النشرة البريدية والعروض</span>
            </h4>
            <p className="text-xs text-amber-100/80 leading-relaxed">
              اشترك ليصلك جديد الكتالوجات وتخفيضات أطقم الفلل والأدوات الصحية فور إطلاقها.
            </p>

            <form onSubmit={handleNewsletter} className="space-y-2">
              <input
                type="email"
                required
                placeholder="أدخل بريدك الإلكتروني"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-white/10 border border-amber-300/30 text-xs text-white placeholder-white/50 outline-none focus:bg-white/20"
              />
              <button
                type="submit"
                className="w-full bg-[#8B1E2D] hover:bg-[#A32435] text-amber-300 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border border-amber-400/40"
              >
                <Send className="w-3.5 h-3.5" />
                <span>اشتراك في العروض</span>
              </button>
            </form>

            <div className="pt-2 text-[11px] text-amber-200/70 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>مراسلات رسمية آمنة وبدون إزعاج</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Designer credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-amber-100/80 border-t border-white/10 mt-2">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-right">
            <p className="font-bold text-white text-sm">
              جميع الحقوق محفوظة لشعبة حرفي الأدوات الصحية © {new Date().getFullYear()}
            </p>
            <span className="hidden sm:inline text-amber-400/50">•</span>
            <span className="text-amber-200/90 text-xs">
              تغطية شاملة لكل مدن الخرطوم وجميع ولايات السودان
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Designer Credit Badge */}
            <div className="inline-flex items-center gap-1.5 bg-[#8B1E2D] border border-amber-400/40 text-amber-200 px-3.5 py-1 rounded-full text-xs font-bold shadow-sm">
              <span>تصميم:</span>
              <span className="text-white font-black tracking-wide">كمال جعفر</span>
            </div>

            <button
              onClick={() => navTo('admin')}
              className="text-amber-300 hover:text-white transition font-semibold"
            >
              دخول الإدارة (CMS)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
