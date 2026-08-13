import React, { useState } from 'react';
import { useStore, NavView } from '../context/StoreContext';
import officialLogo from '../assets/images/sanitary_artisan_crest_1786646851871.jpg';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Volume2,
  ShieldCheck,
  Wrench,
  Layers,
  PhoneCall,
  Settings,
  Flame,
  Download
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    cart,
    favorites,
    setIsCartOpen,
    setIsSudaneseModalOpen,
    setIsInstallModalOpen,
    setFilters
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const navLinks: { id: NavView; label: string; icon?: React.ReactNode; isBadge?: boolean }[] = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'products', label: 'تصفح المنتجات' },
    { id: 'offers', label: 'عروض مميزة', isBadge: true },
    { id: 'services', label: 'خدماتنا' },
    { id: 'gallery', label: 'معرض الأعمال' },
    { id: 'why-us', label: 'لماذا نحن؟' },
    { id: 'brands', label: 'العلامات التجارية' },
    { id: 'about', label: 'من نحن' },
    { id: 'contact', label: 'تواصل معنا' }
  ];

  const handleNavClick = (view: NavView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      setFilters((prev) => ({ ...prev, searchQuery: quickSearch }));
      setCurrentView('products');
      setQuickSearch('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5E8]/95 backdrop-blur-md border-b border-[#C5A059]/30 shadow-sm transition-all">
      {/* Top Banner with Sudanese Audio Teaser & Official Artisan Motto */}
      <div className="bg-[#66101F] text-[#F3EADB] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#8B1E2D] px-2.5 py-0.5 rounded-full text-amber-200 font-semibold border border-amber-300/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              الاعتماد الرسمي
            </span>
            <span className="hidden sm:inline text-amber-100/90">
              حلول عصرية لحمام أنيق وسباكة متكاملة بأعلى مقاييس الجودة
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* WhatsApp Direct Contact Button */}
            <a
              href="https://wa.me/249123706484"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-black px-3 py-1 rounded-full shadow-sm hover:shadow transition transform hover:scale-105 cursor-pointer text-xs"
              title="تواصل معنا عبر الواتساب: 012 370 6484"
            >
              <svg className="w-3.5 h-3.5 fill-current text-slate-950" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
              </svg>
              <span>واتساب: 012 370 6484</span>
            </a>

            {/* Mobile Phone Call Button */}
            <a
              href="tel:0123706484"
              className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-red-950 font-black px-3 py-1 rounded-full shadow-sm hover:shadow transition transform hover:scale-105 cursor-pointer text-xs"
              title="اتصال موبايل مباشر: 012 370 6484"
            >
              <PhoneCall className="w-3.5 h-3.5 text-red-950" />
              <span>موبايل: 012 370 6484</span>
            </a>

            {/* Download App / PWA Button trigger */}
            <button
              onClick={() => setIsInstallModalOpen(true)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-3 py-1 rounded-full shadow-sm hover:shadow transition transform hover:scale-105 cursor-pointer text-xs border border-white/30 animate-pulse"
              title="تنزيل وتثبيت تطبيق شُعبة حرفي الأدوات الصحية"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تنزيل التطبيق 📲</span>
            </button>

            {/* Sudanese Voiceover Button trigger */}
            <button
              onClick={() => setIsSudaneseModalOpen(true)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-3 py-1 rounded-full shadow-sm hover:shadow transition transform hover:scale-105 cursor-pointer text-xs"
              title="استمع للإعلان الصوتي الحماسي بالعامية السودانية"
            >
              <Volume2 className="w-3.5 h-3.5 animate-pulse text-red-950" />
              <span className="hidden md:inline">الإعلان الصوتي الحماسي</span>
            </button>

            <button
              onClick={() => handleNavClick('admin')}
              className={`flex items-center gap-1 text-xs px-2.5 py-0.5 rounded transition ${
                currentView === 'admin'
                  ? 'bg-amber-400 text-red-950 font-bold'
                  : 'text-amber-200/80 hover:text-amber-100 hover:bg-[#8B1E2D]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">لوحة التحكم</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo & Name */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1 shadow-md border-2 border-[#C5A059] flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105 shrink-0">
              <img
                src={officialLogo}
                alt="شعار شُعبة حرفي الأدوات الصحية - ولاية الخرطوم"
                className="w-full h-full object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl md:text-2xl font-black tracking-tight text-[#8B1E2D] group-hover:text-[#66101F] transition font-['Cairo',sans-serif]">
                  شُعبة حرفي الأدوات الصحية
                </span>
              </div>
              <span className="text-xs text-[#C5A059] font-bold tracking-wider flex items-center gap-1">
                <span>ولاية الخرطوم</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                <span className="text-[#8B1E2D]">تأسيس وتجهيز معتمد</span>
              </span>
            </div>
          </div>

          {/* Quick Search on Desktop */}
          <div className="hidden lg:flex flex-1 max-w-xs mx-4">
            <form onSubmit={handleQuickSearch} className="w-full relative">
              <input
                type="text"
                placeholder="ابحث عن خلاط، مرحاض، مواسير..."
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                className="w-full pl-4 pr-10 py-2 rounded-full text-sm bg-white/90 border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:ring-2 focus:ring-[#8B1E2D]/20 outline-none transition text-[#1E1B18]"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B1E2D] hover:text-[#66101F]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1 ${
                    isActive
                      ? 'text-[#8B1E2D] bg-[#8B1E2D]/10 font-bold'
                      : 'text-[#1E1B18] hover:text-[#8B1E2D] hover:bg-[#8B1E2D]/5'
                  }`}
                >
                  {link.isBadge && (
                    <Flame className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
                  )}
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#8B1E2D] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2">
            {/* Wishlist / Favorites */}
            <button
              onClick={() => {
                setFilters((prev) => ({ ...prev, selectedCategory: 'all' }));
                setCurrentView('products');
              }}
              className="relative p-2.5 rounded-full hover:bg-[#8B1E2D]/10 text-[#8B1E2D] transition cursor-pointer"
              title="قائمة المفضلة"
            >
              <Heart
                className={`w-5 h-5 ${favorites.length > 0 ? 'fill-[#8B1E2D]' : ''}`}
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B1E2D] text-white text-xs font-bold rounded-full flex items-center justify-center shadow">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Download App Quick Button */}
            <button
              onClick={() => setIsInstallModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl font-bold shadow-sm hover:shadow transition transform hover:scale-[1.02] cursor-pointer text-xs border border-emerald-400/40"
              title="تنزيل التطبيق وتثبيته على هاتفك"
            >
              <Download className="w-4 h-4 text-emerald-200" />
              <span>تثبيت التطبيق</span>
            </button>

            {/* RFQ / Quotation Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-gradient-to-r from-[#8B1E2D] to-[#66101F] hover:from-[#66101F] hover:to-[#4A0E17] text-white px-3.5 py-2 rounded-xl font-bold shadow-md hover:shadow-lg transition transform hover:scale-[1.02] cursor-pointer text-sm"
              title="قائمة طلب عرض السعر"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">طلب عرض سعر</span>
              <span className="bg-amber-400 text-[#66101F] text-xs px-2 py-0.5 rounded-full font-extrabold">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </button>

            {/* Mobile Hamburger Menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-[#8B1E2D] hover:bg-[#8B1E2D]/10 transition"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FAF5E8] border-b border-[#C5A059]/40 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top duration-300">
          <form onSubmit={handleQuickSearch} className="mb-4 relative">
            <input
              type="text"
              placeholder="ابحث عن منتج أو أداة صحية..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 rounded-xl text-sm bg-white border border-[#C5A059] focus:border-[#8B1E2D] outline-none"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B1E2D]"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`p-2.5 rounded-lg text-sm font-semibold text-right transition flex items-center justify-between ${
                    isActive
                      ? 'bg-[#8B1E2D] text-white font-bold'
                      : 'bg-white/80 text-[#1E1B18] hover:bg-[#8B1E2D]/10'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.isBadge && <Flame className="w-4 h-4 text-amber-500" />}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#C5A059]/30 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/249123706484"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-black py-2.5 rounded-xl shadow text-xs"
              >
                <svg className="w-4 h-4 fill-current text-slate-950" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
                </svg>
                <span>واتساب 012 370 6484</span>
              </a>
              <a
                href="tel:0123706484"
                className="flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-red-950 font-black py-2.5 rounded-xl shadow text-xs"
              >
                <PhoneCall className="w-4 h-4 text-red-950" />
                <span>موبايل 012 370 6484</span>
              </a>
            </div>

            <button
              onClick={() => {
                setIsInstallModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold py-2.5 rounded-xl shadow text-sm border border-emerald-400/40"
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>تنزيل وتثبيت التطبيق على جهازك 📲</span>
            </button>

            <button
              onClick={() => {
                setIsSudaneseModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-2.5 rounded-xl shadow text-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>استمع للإعلان الصوتي الحماسي (سوداني)</span>
            </button>

            <button
              onClick={() => handleNavClick('admin')}
              className="w-full flex items-center justify-center gap-2 bg-[#8B1E2D]/10 text-[#8B1E2D] font-bold py-2 rounded-xl text-sm"
            >
              <Settings className="w-4 h-4" />
              <span>لوحة التحكم والإدارة</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
