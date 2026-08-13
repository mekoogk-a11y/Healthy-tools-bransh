import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { GalleryProject } from '../types';
import {
  Sparkles,
  Maximize2,
  X,
  MapPin,
  Calendar,
  Building,
  ArrowLeft,
  Eye
} from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { gallery } = useStore();
  const [activeFilter, setActiveFilter] = useState<string>('الكل');
  const [lightboxItem, setLightboxItem] = useState<GalleryProject | null>(null);

  const categories = ['الكل', 'حمامات فاخرة', 'مشاريع تجارية', 'أعمال سباكة', 'مغاسل'];

  const filteredGallery = activeFilter === 'الكل'
    ? gallery
    : gallery.filter((item) => item.category === activeFilter);

  return (
    <section className="py-16 bg-[#FAF5E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>أعمال وإنجازات الشُعبة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
              معرض مشاريع وتجهيزات الحمامات
            </h2>
            <p className="text-[#5E5852] text-sm mt-1 max-w-xl">
              نماذج واقعية من أعمال التجهيز والتركيب والتأسيس في القصور والفلل والمشاريع التجارية المنجزة.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#8B1E2D] text-white shadow-md'
                    : 'bg-white text-[#1E1B18] hover:bg-[#F3EADB] border border-[#C5A059]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group bg-white rounded-3xl overflow-hidden border border-[#C5A059]/30 hover:border-[#8B1E2D] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col"
            >
              {/* Image with zoom on hover */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <span className="bg-[#8B1E2D] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {item.category}
                  </span>
                  <span className="bg-white/90 backdrop-blur-md text-[#1E1B18] text-xs font-bold px-2.5 py-1 rounded-full shadow">
                    {item.clientType}
                  </span>
                </div>

                {/* Hover Eye Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white/95 text-[#8B1E2D] font-bold text-xs px-4 py-2 rounded-xl shadow-xl flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    <span>عرض تفاصيل المشروع</span>
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 right-4 left-4 text-white">
                  <h3 className="text-lg font-black font-['Cairo',sans-serif] leading-tight mb-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-amber-200">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="flex items-center justify-between text-xs font-bold text-[#8B1E2D] pt-2 border-t border-[#F3EADB]">
                  <span>تنفيذ وإشراف الشُعبة المعتمد</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform">
                    <span>معاينة الصور</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative bg-[#FAF5E8] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C5A059]">
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#8B1E2D] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {lightboxItem.category}
                </span>
                <span className="text-xs text-[#5E5852] font-semibold">
                  {lightboxItem.location} • {lightboxItem.year}
                </span>
              </div>
              <h3 className="text-xl font-black text-[#8B1E2D] font-['Cairo',sans-serif] mb-2">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#5E5852] leading-relaxed">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
