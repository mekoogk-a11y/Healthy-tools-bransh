import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import {
  Flame,
  Clock,
  Sparkles,
  Tag,
  Gift,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

export const SpecialOffersSection: React.FC = () => {
  const { products, setCurrentView, addToCart } = useStore();

  const offerProducts = products.filter((p) => p.isSpecialOffer);

  return (
    <section className="py-16 bg-gradient-to-b from-[#FAF5E8] to-[#F3EADB] relative overflow-hidden border-b border-[#C5A059]/30">
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#8B1E2D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-right">
            <div className="inline-flex items-center gap-2 text-xs font-black text-white bg-gradient-to-r from-[#8B1E2D] to-[#66101F] px-4 py-1.5 rounded-full mb-3 shadow-md">
              <Flame className="w-4 h-4 text-amber-300 animate-bounce" />
              <span>تخفيضات وباقات حصرية من الشُعبة</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
              عروض مميزة وحزم تجهيز الفلل
            </h2>
            <p className="text-[#5E5852] text-sm sm:text-base mt-2 max-w-2xl">
              اغتنم الفرصة مع باقات التوريد المخفضة للأدوات الصحية الأوروبية، أطقم الدش المطرية، ومستلزمات السباكة المعتمدة.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-[#C5A059]/40 flex items-center gap-2 text-xs font-bold text-[#8B1E2D]">
              <Clock className="w-4 h-4 text-[#C5A059] animate-spin" />
              <span>العروض متوفرة حتى نفاد الكمية المخصصة</span>
            </div>
          </div>
        </div>

        {/* Featured Special Bundle Showcase Card */}
        <div className="mb-12 bg-gradient-to-r from-[#66101F] via-[#8B1E2D] to-[#66101F] rounded-3xl p-6 sm:p-8 text-white shadow-2xl border-2 border-[#C5A059] relative overflow-hidden">
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4 text-right">
              <div className="inline-flex items-center gap-2 bg-amber-400 text-red-950 text-xs font-black px-3 py-1 rounded-full shadow">
                <Gift className="w-4 h-4" />
                <span>الباقة الملكية المتكاملة 2026</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-['Cairo',sans-serif] text-white">
                باقة تشطيب الحمام الماستر الملكي بالكامل (شامل التركيب والضمان)
              </h3>

              <p className="text-amber-100/90 text-sm leading-relaxed max-w-xl">
                تشمل: مرحاض ذكي إلكتروني + مغسلة رخام كالاكاتا + خلاط شلالي ذهبي + شاور مطري مخفي LED + طقم إكسسوارات كامل 6 قطع + شاسيه جيبريت المعلق.
              </p>

              <div className="flex flex-wrap gap-2 text-xs text-amber-200">
                <span className="bg-white/10 px-3 py-1 rounded-lg flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  معاينة هندسية مجانية
                </span>
                <span className="bg-white/10 px-3 py-1 rounded-lg flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  ضمان 10 سنوات
                </span>
                <span className="bg-white/10 px-3 py-1 rounded-lg flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  تركيب معتمد VIP
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div>
                  <span className="text-xs text-amber-200 block font-medium">حالة التسعير المعتمد:</span>
                  <span className="text-xl sm:text-2xl font-black text-amber-300 font-['Cairo',sans-serif]">
                    تسعير تفضيلي خاص للمشاريع والفلل
                  </span>
                  <span className="text-xs text-amber-100/80 block mt-0.5">
                    متاح للتوريد الفوري في كل مدن الخرطوم وجميع ولايات السودان
                  </span>
                </div>

                <button
                  onClick={() => {
                    const royalProd = products.find((p) => p.category === 'luxury_suites') || products[0];
                    addToCart(royalProd, 1, 'ذهبي ملكي', 'طلب باقة الحمام الماستر الملكي المخفضة');
                  }}
                  className="bg-amber-400 hover:bg-amber-300 text-red-950 px-6 py-3 rounded-xl font-black text-sm shadow-xl transition transform hover:scale-105 cursor-pointer"
                >
                  حجز الباقة وطلب عرض سعر
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-300/40">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
                  alt="باقة الحمام الماستر الملكي"
                  className="w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-[#8B1E2D] text-white text-xs font-black px-3 py-1 rounded-full shadow">
                  باقة متكاملة خاصة
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of Special Offer Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </div>
    </section>
  );
};
