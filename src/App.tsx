import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductsCatalog } from './components/ProductsCatalog';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { GallerySection } from './components/GallerySection';
import { BrandsSection } from './components/BrandsSection';
import { FAQSection } from './components/FAQSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteCartDrawer } from './components/QuoteCartDrawer';
import { SudaneseAdStudio } from './components/SudaneseAdStudio';
import { InstallAppModal } from './components/InstallAppModal';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import {
  Sparkles,
  ArrowLeft,
  Flame,
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  Mic,
  FileSpreadsheet,
  Download
} from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentView, setCurrentView, products, toasts, dismissToast, setIsSudaneseModalOpen, setIsInstallModalOpen } = useStore();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5E8] text-[#1E1B18] selection:bg-[#8B1E2D] selection:text-white" dir="rtl">
      {/* Toast Notifications Overlay */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto p-4 rounded-2xl shadow-xl border flex items-start justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300 ${
              t.type === 'success'
                ? 'bg-emerald-900 text-white border-emerald-500'
                : t.type === 'warning'
                ? 'bg-amber-900 text-white border-amber-500'
                : 'bg-[#66101F] text-white border-amber-400'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {t.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : t.type === 'warning' ? (
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              )}
              <div className="text-right">
                <span className="font-bold text-xs block">{t.title}</span>
                {t.message && <span className="text-[11px] opacity-90 block mt-0.5">{t.message}</span>}
              </div>
            </div>

            <button
              onClick={() => dismissToast(t.id)}
              className="text-white/70 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Main Navbar */}
      <Navbar />

      {/* Floating Action Buttons: WhatsApp & Sudanese Audio Promo */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        {/* Floating WhatsApp Quick Action */}
        <a
          href="https://wa.me/249123706484"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 px-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-500/50 border-2 border-white cursor-pointer transform hover:scale-105 transition-all duration-300"
          title="تواصل معنا عبر واتساب 012 370 6484"
        >
          <div className="w-7 h-7 rounded-full bg-white text-emerald-600 flex items-center justify-center font-bold shadow">
            <svg className="w-4 h-4 fill-current text-emerald-600" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
            </svg>
          </div>
          <span className="text-xs font-black font-['Cairo',sans-serif] hidden sm:inline text-slate-950">
            واتساب 012 370 6484
          </span>
        </a>

        {/* Floating Download App Badge */}
        <button
          onClick={() => setIsInstallModalOpen(true)}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-600/50 border-2 border-emerald-300 cursor-pointer transform hover:scale-105 transition-all duration-300"
          title="تنزيل وتثبيت التطبيق على جوالك"
        >
          <div className="w-7 h-7 rounded-full bg-white text-emerald-700 flex items-center justify-center font-bold animate-bounce shadow">
            <Download className="w-4 h-4" />
          </div>
          <span className="text-xs font-black font-['Cairo',sans-serif] hidden sm:inline text-emerald-100">
            تنزيل التطبيق 📲
          </span>
        </button>

        {/* Floating Sudanese Audio Promo Badge */}
        <button
          onClick={() => setIsSudaneseModalOpen(true)}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-[#8B1E2D] to-[#66101F] text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-[#8B1E2D]/50 border-2 border-amber-400 cursor-pointer transform hover:scale-105 transition-all duration-300"
          title="استمع للإعلان الصوتي الحماسي بالعامية السودانية"
        >
          <div className="w-7 h-7 rounded-full bg-amber-400 text-red-950 flex items-center justify-center font-bold animate-pulse">
            <Mic className="w-4 h-4" />
          </div>
          <span className="text-xs font-black font-['Cairo',sans-serif] hidden sm:inline text-amber-200">
            الإعلان الصوتي الحماسي 🎙️
          </span>
        </button>
      </div>

      {/* View Rendering */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroSection />
            <CategoryGrid />

            {/* Featured Luxury Products Section */}
            <section className="py-16 bg-[#FAF5E8] border-b border-[#C5A059]/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-3 py-1 rounded-full mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>مختارات المعرض الملكية</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
                      أبرز منتجات وتجهيزات الحمامات الفاخرة
                    </h2>
                    <p className="text-[#5E5852] text-sm mt-1">
                      تشكيلات راقية تجمع بين الإبداع الجمالي والصلابة الهندسية المعتمدة.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentView('products');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#8B1E2D] hover:text-[#66101F] bg-white px-5 py-2.5 rounded-xl border border-[#C5A059]/40 shadow-sm hover:shadow transition"
                  >
                    <span>استعراض كافة المنتجات ({products.length})</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProducts.map((prod) => (
                    <ProductCard key={prod.id} product={prod} />
                  ))}
                </div>
              </div>
            </section>

            <SpecialOffersSection />
            <ServicesSection />
            <WhyUsSection />
            <GallerySection />
            <BrandsSection />
            <FAQSection />
          </>
        )}

        {currentView === 'products' && <ProductsCatalog />}
        {currentView === 'offers' && <SpecialOffersSection />}
        {currentView === 'services' && <ServicesSection />}
        {currentView === 'gallery' && <GallerySection />}
        {currentView === 'about' && <AboutSection />}
        {currentView === 'contact' && <ContactSection />}
        {currentView === 'admin' && <AdminDashboard />}
      </main>

      {/* Global Modals & Drawers */}
      <ProductDetailModal />
      <QuoteCartDrawer />
      <SudaneseAdStudio />
      <InstallAppModal />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
