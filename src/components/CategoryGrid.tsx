import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Droplet,
  Layers,
  CloudRain,
  Shield,
  Maximize2,
  Grid,
  Zap,
  Sliders,
  Compass,
  Minimize2,
  Wrench,
  Sun,
  Hammer,
  Home,
  Crown,
  ArrowLeft
} from 'lucide-react';

const categoryIconsMap: { [key: string]: React.ReactNode } = {
  toilets: <Sparkles className="w-6 h-6" />,
  basins: <Droplet className="w-6 h-6" />,
  mixers: <Layers className="w-6 h-6" />,
  showers: <CloudRain className="w-6 h-6" />,
  bathtubs: <Shield className="w-6 h-6" />,
  cabins: <Maximize2 className="w-6 h-6" />,
  accessories: <Grid className="w-6 h-6" />,
  pipes: <Zap className="w-6 h-6" />,
  fittings: <Sliders className="w-6 h-6" />,
  valves: <Compass className="w-6 h-6" />,
  drainage: <Minimize2 className="w-6 h-6" />,
  tools: <Wrench className="w-6 h-6" />,
  heaters: <Sun className="w-6 h-6" />,
  installation: <Wrench className="w-6 h-6" />,
  residential_plumbing: <Home className="w-6 h-6" />,
  luxury_suites: <Crown className="w-6 h-6" />
};

export const CategoryGrid: React.FC = () => {
  const { categories, filterProductsByCategory, setCurrentView } = useStore();

  return (
    <section className="py-16 bg-[#FAF5E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5A059] bg-[#C5A059]/10 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>أقسام وتصنيفات الشُعبة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
              تصفح تصنيفات الأدوات الصحية والسباكة
            </h2>
            <p className="text-[#5E5852] text-sm sm:text-base mt-2 max-w-2xl">
              16 قسماً تخصصياً شاملاً يغطي كافة احتياجات تجهيز الحمامات، أطقم البورسلين، إكسسوارات الذهب، وشبكات التغذية والصرف.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('products')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E2D] hover:text-[#66101F] bg-white px-5 py-2.5 rounded-xl border border-[#C5A059]/40 hover:border-[#8B1E2D] shadow-sm transition"
          >
            <span>عرض جميع المنتجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* 16 Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, idx) => {
            return (
              <div
                key={cat.id}
                onClick={() => filterProductsByCategory(cat.id)}
                className="group relative bg-white rounded-2xl p-4 sm:p-5 border border-[#C5A059]/25 hover:border-[#8B1E2D]/60 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Top index pill and Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FAF5E8] to-[#F3EADB] text-[#8B1E2D] group-hover:bg-[#8B1E2D] group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-sm">
                    {categoryIconsMap[cat.id] || <Droplet className="w-6 h-6" />}
                  </div>
                  <span className="text-[11px] font-bold text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-full">
                    {idx + 1}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E1B18] group-hover:text-[#8B1E2D] transition font-['Cairo',sans-serif] mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#5E5852] line-clamp-2 leading-relaxed mb-3">
                    {cat.description}
                  </p>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-[#F3EADB] flex items-center justify-between text-xs">
                  <span className="text-[#C5A059] font-bold">{cat.itemCount} منتج متوفر</span>
                  <span className="inline-flex items-center gap-1 text-[#8B1E2D] font-bold group-hover:translate-x-[-4px] transition-transform">
                    <span>استكشف</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Accent Hover Line */}
                <div className="absolute bottom-0 right-0 left-0 h-1 bg-[#8B1E2D] scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
