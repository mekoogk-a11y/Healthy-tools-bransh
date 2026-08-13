import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import {
  Search,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Layers,
  Check,
  Grid3X3,
  List,
  Flame,
  Tag,
  ArrowUpDown
} from 'lucide-react';

export const ProductsCatalog: React.FC = () => {
  const { products, categories, brands, filters, setFilters, resetFilters } = useStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewLayout, setViewLayout] = useState<'grid' | 'list'>('grid');

  // Extract unique materials and colors from existing products
  const materialsList = useMemo(() => {
    const list = Array.from(new Set(products.map((p) => p.material.split(' ')[0]))).filter(Boolean);
    return ['الكل', ...list];
  }, [products]);

  const brandsList = useMemo(() => {
    const list = Array.from(new Set(products.map((p) => p.brand))).filter(Boolean);
    return ['الكل', ...list];
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Search Query
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCat = item.categoryNameAr.toLowerCase().includes(query);
        const matchesBrand = item.brand.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesMaterial = item.material.toLowerCase().includes(query);
        if (!matchesName && !matchesCat && !matchesBrand && !matchesDesc && !matchesMaterial) {
          return false;
        }
      }

      // Category filter
      if (filters.selectedCategory !== 'all' && item.category !== filters.selectedCategory) {
        return false;
      }

      // Brand filter
      if (filters.selectedBrand !== 'all' && item.brand !== filters.selectedBrand) {
        return false;
      }

      // Material filter
      if (filters.selectedMaterial !== 'all' && !item.material.includes(filters.selectedMaterial)) {
        return false;
      }

      // Special Offer
      if (filters.onlyOffers && !item.isSpecialOffer) {
        return false;
      }

      // In Stock
      if (filters.onlyInStock && !item.inStock) {
        return false;
      }

      // Price range
      if (item.price < filters.minPrice || item.price > filters.maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case 'views':
          return b.viewCount - a.viewCount;
        case 'featured':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [products, filters]);

  return (
    <section className="py-12 bg-[#FAF5E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header & Search Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="text-right">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1E2D] bg-[#8B1E2D]/10 px-3 py-1 rounded-full mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>كتالوج المنتجات الرسمي</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
                معرض الأدوات الصحية وتجهيزات السباكة
              </h1>
              <p className="text-[#5E5852] text-sm mt-1">
                استعرض تشكيلة فاخرة وموثوقة من أرقى العلامات التجارية العالمية المعتمدة لدى الشُعبة.
              </p>
            </div>

            {/* Live Search Input */}
            <div className="w-full lg:w-96 relative">
              <input
                type="text"
                placeholder="ابحث بالاسم، الماركة، الخامة، أو الكود..."
                value={filters.searchQuery}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
                }
                className="w-full pl-4 pr-11 py-3 rounded-2xl bg-[#FAF5E8] border-2 border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-sm outline-none transition text-[#1E1B18]"
              />
              <Search className="w-5 h-5 text-[#8B1E2D] absolute right-4 top-1/2 -translate-y-1/2" />
              {filters.searchQuery && (
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#5E5852] hover:text-[#8B1E2D]"
                >
                  مسح
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Tabs Strip */}
          <div className="mt-6 pt-6 border-t border-[#F3EADB] flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setFilters((prev) => ({ ...prev, selectedCategory: 'all' }))}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                filters.selectedCategory === 'all'
                  ? 'bg-[#8B1E2D] text-white shadow-md'
                  : 'bg-[#FAF5E8] text-[#1E1B18] hover:bg-[#F3EADB]'
              }`}
            >
              جميع الأقسام ({products.length})
            </button>
            {categories.map((cat) => {
              const isSelected = filters.selectedCategory === cat.id;
              const count = products.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, selectedCategory: cat.id }))
                  }
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#8B1E2D] text-white shadow-md'
                      : 'bg-[#FAF5E8] text-[#1E1B18] hover:bg-[#F3EADB]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-amber-400 text-red-950' : 'bg-white/80 text-[#5E5852]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Main Layout (Sidebar + Results) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between bg-white p-4 rounded-2xl border border-[#C5A059]/30 shadow-sm">
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="flex items-center gap-2 bg-[#8B1E2D] text-white px-4 py-2 rounded-xl text-xs font-bold shadow"
            >
              <Filter className="w-4 h-4" />
              <span>فلاتر البحث والتصفية ({filteredProducts.length})</span>
            </button>

            <button
              onClick={resetFilters}
              className="text-xs font-bold text-[#8B1E2D] flex items-center gap-1 hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة الضبط</span>
            </button>
          </div>

          {/* Desktop Filter Sidebar */}
          <aside
            className={`lg:col-span-3 bg-white rounded-3xl p-6 border border-[#C5A059]/30 shadow-md space-y-6 ${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F3EADB]">
              <div className="flex items-center gap-2 text-[#8B1E2D] font-extrabold text-base">
                <SlidersHorizontal className="w-5 h-5 text-[#C5A059]" />
                <span>تصفية النتائج</span>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-[#5E5852] hover:text-[#8B1E2D] flex items-center gap-1 font-semibold"
                title="إعادة ضبط الفلاتر"
              >
                <RotateCcw className="w-3 h-3" />
                <span>مسح الفلاتر</span>
              </button>
            </div>

            {/* Quick Toggle Checkboxes */}
            <div className="space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={filters.onlyOffers}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, onlyOffers: e.target.checked }))
                  }
                  className="w-4 h-4 text-[#8B1E2D] rounded border-[#C5A059] focus:ring-[#8B1E2D]"
                />
                <span className="text-xs font-bold text-[#1E1B18] flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#8B1E2D]" />
                  <span>عروض وتخفيضات مميزة فقط</span>
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={filters.onlyInStock}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, onlyInStock: e.target.checked }))
                  }
                  className="w-4 h-4 text-[#8B1E2D] rounded border-[#C5A059] focus:ring-[#8B1E2D]"
                />
                <span className="text-xs font-bold text-[#1E1B18]">
                  متوفر للتسليم الفوري بالمستودع
                </span>
              </label>
            </div>

            {/* Project / Warranty Badges Filter */}
            <div className="pt-4 border-t border-[#F3EADB] space-y-2">
              <label className="text-xs font-extrabold text-[#8B1E2D] block mb-1">
                تغطية التوريد والخدمات
              </label>
              <div className="bg-[#FAF5E8] p-3 rounded-xl border border-[#C5A059]/30 text-xs text-[#5E5852] leading-relaxed">
                <span className="font-bold text-[#8B1E2D] block mb-1">📍 نطاق الخدمة:</span>
                تغطية شاملة لكل مدن الخرطوم (الخرطوم، أم درمان، بحري) وجميع ولايات السودان الـ 18 مع شحن فوري.
              </div>
            </div>

            {/* Brand Filter */}
            <div className="pt-4 border-t border-[#F3EADB]">
              <label className="text-xs font-extrabold text-[#8B1E2D] block mb-2">
                العلامة التجارية
              </label>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {brandsList.map((brandName) => {
                  const isSelected =
                    (brandName === 'الكل' && filters.selectedBrand === 'all') ||
                    filters.selectedBrand === brandName;
                  return (
                    <button
                      key={brandName}
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          selectedBrand: brandName === 'الكل' ? 'all' : brandName
                        }))
                      }
                      className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
                        isSelected
                          ? 'bg-[#8B1E2D] text-white'
                          : 'text-[#5E5852] hover:bg-[#FAF5E8]'
                      }`}
                    >
                      <span>{brandName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material Filter */}
            <div className="pt-4 border-t border-[#F3EADB]">
              <label className="text-xs font-extrabold text-[#8B1E2D] block mb-2">
                نوع الخامة والتصنيع
              </label>
              <div className="flex flex-wrap gap-1.5">
                {materialsList.map((mat) => {
                  const isSelected =
                    (mat === 'الكل' && filters.selectedMaterial === 'all') ||
                    filters.selectedMaterial === mat;
                  return (
                    <button
                      key={mat}
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          selectedMaterial: mat === 'الكل' ? 'all' : mat
                        }))
                      }
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        isSelected
                          ? 'bg-[#8B1E2D] text-white'
                          : 'bg-[#FAF5E8] text-[#5E5852] hover:bg-[#F3EADB]'
                      }`}
                    >
                      {mat}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Area: Results Grid / List */}
          <main className="lg:col-span-9">
            {/* Results bar and Sorting */}
            <div className="bg-white rounded-2xl p-4 border border-[#C5A059]/30 shadow-sm flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="text-sm font-bold text-[#1E1B18]">
                <span>تم العثور على </span>
                <span className="text-[#8B1E2D] font-extrabold">{filteredProducts.length}</span>
                <span> منتج مطابق</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort selector */}
                <div className="flex items-center gap-1.5 text-xs">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span className="font-bold text-[#5E5852]">ترتيب حسب:</span>
                  <select
                    value={filters.sortBy}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        sortBy: e.target.value as typeof filters.sortBy
                      }))
                    }
                    className="bg-[#FAF5E8] border border-[#C5A059]/40 rounded-xl px-3 py-1.5 text-xs font-bold text-[#1E1B18] outline-none cursor-pointer"
                  >
                    <option value="featured">المميزة أولاً</option>
                    <option value="newest">الأحدث وصولاً</option>
                    <option value="rating">الأعلى تقييماً</option>
                    <option value="views">الأكثر طلباً ومشاهدة</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#C5A059]/30 shadow-md">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF5E8] text-[#8B1E2D] flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#8B1E2D] mb-2 font-['Cairo',sans-serif]">
                  لم يتم العثور على منتجات مطابقة للبحث
                </h3>
                <p className="text-sm text-[#5E5852] max-w-md mx-auto mb-6">
                  جرب تغيير كلمات البحث أو إعادة ضبط خيارات التصفية لعرض التشكيلة الكاملة.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-[#8B1E2D] hover:bg-[#66101F] text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow transition"
                >
                  إعادة ضبط جميع الفلاتر
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};
