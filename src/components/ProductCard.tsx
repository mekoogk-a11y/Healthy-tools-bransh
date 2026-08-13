import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  CheckCircle2,
  Tag,
  Shield
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOpenDetail?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const { toggleFavorite, isFavorite, addToCart, setSelectedProduct } = useStore();
  const favorited = isFavorite(product.id);

  const handleDetail = () => {
    if (onOpenDetail) {
      onOpenDetail(product);
    } else {
      setSelectedProduct(product);
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#C5A059]/25 hover:border-[#8B1E2D]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Product Image Container */}
      <div className="relative aspect-[4/3] bg-[#F3EADB] overflow-hidden">
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'}
          alt={product.name}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-108"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition" />

        {/* Badges on Top */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
          {product.isSpecialOffer && (
            <span className="bg-[#8B1E2D] text-white text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-full shadow flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>عرض خاص للمشاريع</span>
            </span>
          )}
          {product.isNew && (
            <span className="bg-amber-400 text-red-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
              وصل حديثاً
            </span>
          )}
        </div>

        {/* Wishlist Button on Top Left */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition shadow ${
            favorited
              ? 'bg-[#8B1E2D] text-white'
              : 'bg-white/80 text-[#8B1E2D] hover:bg-white'
          }`}
          title={favorited ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          aria-label="المفضلة"
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <button
          onClick={handleDetail}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[#66101F]/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-1.5 hover:bg-[#8B1E2D] whitespace-nowrap cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>معاينة وتفاصيل المواصفات</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Category & Brand */}
          <div className="flex items-center justify-between text-xs text-[#5E5852] mb-1.5 font-medium">
            <span className="text-[#C5A059] font-bold">{product.categoryNameAr}</span>
            <span className="bg-[#FAF5E8] px-2 py-0.5 rounded text-[11px] font-bold text-[#8B1E2D]">
              {product.brand}
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={handleDetail}
            className="text-sm sm:text-base font-bold text-[#1E1B18] group-hover:text-[#8B1E2D] transition font-['Cairo',sans-serif] line-clamp-2 cursor-pointer leading-snug mb-2"
          >
            {product.name}
          </h3>

          {/* Short Specs Pills */}
          <div className="flex flex-wrap gap-1.5 mb-3 text-[11px]">
            <span className="bg-[#F3EADB] text-[#5E5852] px-2 py-0.5 rounded font-medium">
              الخامة: {product.material.slice(0, 18)}
            </span>
            <span className="bg-[#FAF5E8] text-[#8B1E2D] px-2 py-0.5 rounded font-medium border border-[#C5A059]/30">
              {product.color}
            </span>
          </div>
        </div>

        {/* Pricing / RFQ & Actions Bottom Area */}
        <div className="pt-3 border-t border-[#F3EADB]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] text-[#5E5852] block font-semibold">حالة التوريد:</span>
              <span className="text-xs sm:text-sm font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                متاح لطلب عرض السعر
              </span>
            </div>

            {/* Rating / In Stock badge */}
            <div className="text-left flex flex-col items-end">
              <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-[10px] text-[#5E5852]">({product.reviewsCount})</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                متوفر للتوريد الفوري
              </span>
            </div>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDetail}
              className="py-2 px-3 rounded-xl border border-[#C5A059] text-[#8B1E2D] hover:bg-[#FAF5E8] text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>المواصفات</span>
            </button>

            <button
              onClick={() => addToCart(product, 1)}
              className="py-2 px-3 rounded-xl bg-[#8B1E2D] hover:bg-[#66101F] text-white text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm hover:shadow cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
              <span>طلب تسعير</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
