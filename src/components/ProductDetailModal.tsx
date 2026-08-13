import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Heart,
  ShoppingBag,
  Star,
  CheckCircle2,
  Shield,
  Maximize2,
  Tag,
  Share2,
  Info,
  Layers,
  Sparkles,
  ArrowRight,
  Droplet
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    toggleFavorite,
    isFavorite,
    addToCart,
    products
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColorTab, setSelectedColorTab] = useState('');
  const [isZoomed, setIsZoomed] = useState(false);

  if (!selectedProduct) return null;

  const favorited = isFavorite(selectedProduct.id);

  // Related products from same category
  const relatedProducts = products
    .filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id)
    .slice(0, 3);

  const handleClose = () => {
    setSelectedProduct(null);
    setActiveImageIndex(0);
    setQuantity(1);
    setIsZoomed(false);
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedColorTab || selectedProduct.color);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative bg-[#FAF5E8] w-full max-w-5xl rounded-3xl shadow-2xl border-2 border-[#C5A059]/50 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="bg-[#66101F] text-white px-6 py-3.5 flex items-center justify-between border-b border-[#C5A059]/40">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full">
              {selectedProduct.categoryNameAr}
            </span>
            <span className="text-xs text-amber-200 font-semibold hidden sm:inline">
              كود الصنف: {selectedProduct.sku}
            </span>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Image with Zoom Toggle */}
              <div
                onClick={() => setIsZoomed(!isZoomed)}
                className={`relative rounded-2xl overflow-hidden bg-white border-2 border-[#C5A059]/30 shadow-md cursor-zoom-in transition-all ${
                  isZoomed ? 'scale-105 z-10' : ''
                }`}
              >
                <div className="aspect-[4/3] relative">
                  <img
                    src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {selectedProduct.isSpecialOffer && (
                    <span className="absolute top-4 right-4 bg-[#8B1E2D] text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">
                      عرض خاص للمشاريع والفلل
                    </span>
                  )}
                  <button
                    className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white p-2 rounded-xl text-xs flex items-center gap-1 hover:bg-black"
                    title="تكبير الصورة"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>تكبير</span>
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              {selectedProduct.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                        activeImageIndex === idx
                          ? 'border-[#8B1E2D] ring-2 ring-[#8B1E2D]/30 scale-105'
                          : 'border-[#C5A059]/40 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt="زاوية المنتج"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Features Strip */}
              <div className="grid grid-cols-2 gap-3 bg-white p-4 rounded-2xl border border-[#C5A059]/30 text-xs">
                <div className="flex items-center gap-2 text-[#1E1B18]">
                  <Shield className="w-4 h-4 text-[#8B1E2D] shrink-0" />
                  <span className="font-semibold">{selectedProduct.warranty}</span>
                </div>
                <div className="flex items-center gap-2 text-[#1E1B18]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold">مطابق للمواصفات القياسية</span>
                </div>
              </div>
            </div>

            {/* Details & Specs Column */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#5E5852] mb-1">
                  <span className="bg-[#8B1E2D]/10 text-[#8B1E2D] font-bold px-2.5 py-0.5 rounded-full">
                    ماركة: {selectedProduct.brand}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{selectedProduct.rating} / 5.0</span>
                    <span className="text-[#5E5852]">({selectedProduct.reviewsCount} تقييم مهندسين)</span>
                  </div>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif] leading-snug mt-2">
                  {selectedProduct.name}
                </h1>
                {selectedProduct.nameEn && (
                  <span className="text-xs text-[#5E5852] font-semibold block mt-0.5">
                    {selectedProduct.nameEn}
                  </span>
                )}
              </div>

              {/* Price / RFQ Banner */}
              <div className="bg-white p-4 rounded-2xl border border-[#C5A059]/30 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-[#5E5852] block font-medium">
                    حالة التسعير والتوريد:
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xl sm:text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                      متاح لطلب عرض السعر الرسمي
                    </span>
                  </div>
                  <span className="text-xs text-[#C5A059] font-bold block mt-1">
                    تغطية التوريد: متوفر في كل مدن الخرطوم وجميع ولايات السودان
                  </span>
                </div>

                <div className="text-left shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full font-bold border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    جاهز للتوريد والشحن الفوري
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold text-[#1E1B18] mb-1.5 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-[#C5A059]" />
                  <span>الوصف والخصائص:</span>
                </h3>
                <p className="text-sm text-[#5E5852] leading-relaxed bg-white/70 p-3.5 rounded-xl border border-[#C5A059]/20">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30">
                  <span className="text-[#5E5852] block mb-0.5">الخامة الرئيسية:</span>
                  <span className="font-bold text-[#8B1E2D]">{selectedProduct.material}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30">
                  <span className="text-[#5E5852] block mb-0.5">الأبعاد والمقاسات:</span>
                  <span className="font-bold text-[#8B1E2D]">{selectedProduct.dimensions}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30">
                  <span className="text-[#5E5852] block mb-0.5">اللون والتشطيب:</span>
                  <span className="font-bold text-[#8B1E2D]">{selectedProduct.color} - {selectedProduct.finish}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30">
                  <span className="text-[#5E5852] block mb-0.5">الضمان المعتمد:</span>
                  <span className="font-bold text-[#8B1E2D]">{selectedProduct.warranty}</span>
                </div>
              </div>

              {/* Applications / Suitable for */}
              {selectedProduct.applications && selectedProduct.applications.length > 0 && (
                <div>
                  <span className="text-xs font-bold text-[#1E1B18] block mb-2">
                    الاستخدامات والتطبيقات الموصى بها:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.applications.map((app, i) => (
                      <span
                        key={i}
                        className="bg-[#8B1E2D]/10 text-[#8B1E2D] text-xs font-bold px-3 py-1 rounded-lg border border-[#8B1E2D]/20"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Specifications Table */}
              {selectedProduct.fullSpecs && Object.keys(selectedProduct.fullSpecs).length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#1E1B18] flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#C5A059]" />
                    <span>المواصفات الفنية والهندسية:</span>
                  </h3>
                  <div className="bg-white rounded-2xl border border-[#C5A059]/30 overflow-hidden text-xs">
                    {Object.entries(selectedProduct.fullSpecs).map(([key, val], i) => (
                      <div
                        key={key}
                        className={`grid grid-cols-3 p-2.5 ${
                          i % 2 === 0 ? 'bg-[#FAF5E8]/60' : 'bg-white'
                        }`}
                      >
                        <span className="font-bold text-[#5E5852] col-span-1">{key}</span>
                        <span className="text-[#1E1B18] font-semibold col-span-2">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Actions Bar */}
              <div className="pt-4 border-t border-[#C5A059]/30 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-[#1E1B18]">الكمية المطلوبة:</span>
                  <div className="flex items-center border-2 border-[#C5A059] rounded-xl bg-white overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 text-sm font-bold text-[#8B1E2D] hover:bg-[#FAF5E8]"
                    >
                      -
                    </button>
                    <span className="px-4 py-1.5 text-sm font-black text-[#1E1B18]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1.5 text-sm font-bold text-[#8B1E2D] hover:bg-[#FAF5E8]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#8B1E2D] hover:bg-[#66101F] text-white py-3.5 px-6 rounded-2xl font-black text-sm shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-5 h-5 text-amber-300" />
                    <span>إضافة إلى قائمة طلب عرض السعر ({quantity} قطعة)</span>
                  </button>

                  <button
                    onClick={() => toggleFavorite(selectedProduct.id)}
                    className={`p-3.5 rounded-2xl border-2 transition flex items-center justify-center cursor-pointer ${
                      favorited
                        ? 'border-[#8B1E2D] bg-[#8B1E2D] text-white'
                        : 'border-[#C5A059] bg-white text-[#8B1E2D] hover:bg-[#FAF5E8]'
                    }`}
                    title={favorited ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                  >
                    <Heart className={`w-5 h-5 ${favorited ? 'fill-white' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products Carousel */}
          {relatedProducts.length > 0 && (
            <div className="pt-8 border-t border-[#C5A059]/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base sm:text-lg font-bold text-[#8B1E2D] font-['Cairo',sans-serif] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                  <span>منتجات مشابهة قد تهمك في هذا القسم</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProducts.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      setSelectedProduct(rel);
                      setActiveImageIndex(0);
                    }}
                    className="bg-white p-3 rounded-2xl border border-[#C5A059]/30 hover:border-[#8B1E2D] cursor-pointer transition flex items-center gap-3 group"
                  >
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-[#1E1B18] group-hover:text-[#8B1E2D] truncate">
                        {rel.name}
                      </h4>
                      <span className="text-xs font-bold text-[#8B1E2D] block mt-1">
                        طلب عرض سعر
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
