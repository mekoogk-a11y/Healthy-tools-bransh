import React from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, Globe2, ShieldCheck, Check } from 'lucide-react';

export const BrandsSection: React.FC = () => {
  const { brands, setFilters, setCurrentView } = useStore();

  const handleBrandClick = (brandName: string) => {
    setFilters((prev) => ({ ...prev, selectedBrand: brandName }));
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-[#F3EADB]/70 relative border-b border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-4 py-1.5 rounded-full mb-3">
            <Globe2 className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>شركاء الجودة والتميز</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
            العلامات التجارية العالمية المعتمدة
          </h2>
          <p className="text-[#5E5852] text-sm sm:text-base mt-2">
            نتعامل مباشرة مع أرقى وأعرق مصنعي الأدوات الصحية وأنظمة السباكة الألمانية، السويسرية، اليابانية والإيطالية.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {brands.map((b) => (
            <div
              key={b.id}
              onClick={() => handleBrandClick(b.name)}
              className="bg-white rounded-2xl p-5 border border-[#C5A059]/30 hover:border-[#8B1E2D] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group text-right"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black text-[#8B1E2D] bg-[#FAF5E8] px-2.5 py-0.5 rounded-md border border-[#C5A059]/30">
                    {b.country}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>

                <h3 className="text-lg font-black text-[#1E1B18] group-hover:text-[#8B1E2D] transition font-['Cairo',sans-serif]">
                  {b.name}
                </h3>
                <p className="text-xs text-[#C5A059] font-bold mt-0.5 font-mono">
                  {b.logo}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F3EADB]">
                <p className="text-[11px] text-[#5E5852] leading-tight mb-2">
                  {b.specialty}
                </p>
                <span className="text-[11px] font-bold text-[#8B1E2D] group-hover:underline">
                  استعراض منتجات الماركة ←
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
