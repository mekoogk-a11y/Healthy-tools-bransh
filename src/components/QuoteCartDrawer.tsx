import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Trash2,
  Send,
  ShoppingBag,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const QuoteCartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    submitInquiry
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCity, setCustomerCity] = useState('الخرطوم');
  const [projectNote, setProjectNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isCartOpen) return null;

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || cart.length === 0) return;

    submitInquiry({
      name: customerName,
      email: customerEmail,
      city: customerCity,
      serviceType: 'طلب عرض سعر منتجات وباقات',
      subject: `طلب تسعير عدد (${cart.length}) أصناف بإجمالي (${totalItemsCount}) قطعة - ${customerCity}`,
      message: `الملاحظات: ${projectNote || 'طلب تسعير رسمي للمنتجات المحددة في القائمة.'}`,
      selectedProducts: cart.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        quantity: item.quantity
      }))
    });

    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      setSubmitted(false);
      setIsCartOpen(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
      <div className="w-full max-w-lg bg-[#FAF5E8] h-full shadow-2xl border-r border-[#C5A059]/40 flex flex-col justify-between animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="bg-[#66101F] text-white p-5 flex items-center justify-between border-b border-[#C5A059]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-red-950 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black font-['Cairo',sans-serif]">
                قائمة طلب عرض السعر (RFQ)
              </h2>
              <span className="text-xs text-amber-200">
                {cart.length} أصناف محددة للتسعير والتوريد
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {submitted ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-emerald-300 shadow-md space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-black text-emerald-900 font-['Cairo',sans-serif]">
                تم إرسال طلب عرض السعر بنجاح!
              </h3>
              <p className="text-xs text-[#5E5852] leading-relaxed">
                شكراً لاختيارك شُعبة حرفي للأدوات الصحية. سيقوم مهندسو التوريد بدراسة طلبك وموافاتك بالتسعير المعتمد والتخفيضات الخاصة عبر بريدك الإلكتروني.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#C5A059]/30 shadow-sm space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FAF5E8] text-[#8B1E2D] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#8B1E2D] font-['Cairo',sans-serif]">
                قائمة التسعير فارغة حالياً
              </h3>
              <p className="text-xs text-[#5E5852]">
                تصفح الكتالوج وأضف المنتجات أو الأطقم التي ترغب في الحصول على عرض سعر وتوريد لها.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-white p-3.5 rounded-2xl border border-[#C5A059]/30 shadow-sm flex items-center gap-3"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0 text-right">
                      <h4 className="text-xs font-bold text-[#1E1B18] line-clamp-1">
                        {item.product.name}
                      </h4>
                      <span className="text-[11px] text-[#C5A059] font-bold block mt-0.5">
                        {item.product.brand} • {item.selectedColor || item.product.color}
                      </span>
                      <span className="text-xs font-bold text-[#8B1E2D] block mt-1">
                        مطلوب للتسعير والتوريد ({item.quantity} قطعة)
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center border border-[#C5A059] rounded-lg bg-[#FAF5E8] text-xs">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 font-bold hover:bg-white text-[#8B1E2D]"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 font-bold hover:bg-white text-[#8B1E2D]"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-700 hover:text-red-900 text-xs p-1"
                        title="حذف الصنف"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Summary */}
              <div className="bg-white p-4 rounded-2xl border border-[#C5A059]/30 shadow-sm flex items-center justify-between text-sm">
                <span className="font-bold text-[#5E5852]">إجمالي الأصناف المطلوبة:</span>
                <span className="text-base font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                  {cart.length} أصناف ({totalItemsCount} قطعة)
                </span>
              </div>

              {/* Customer Quick RFQ Form */}
              <form onSubmit={handleSubmitQuote} className="bg-white p-5 rounded-3xl border border-[#C5A059]/40 shadow-md space-y-3 text-right">
                <h3 className="text-xs font-black text-[#8B1E2D] mb-1">
                  بيانات إرسال طلب التسعير الرسمي (سودان):
                </h3>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="الاسم الكامل أو اسم المؤسسة *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 text-xs outline-none focus:border-[#8B1E2D]"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="البريد الإلكتروني *"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 text-xs outline-none focus:border-[#8B1E2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#5E5852] mb-1">
                    المدينة / الولاية (تغطية كل مدن الخرطوم وجميع ولايات السودان):
                  </label>
                  <select
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 text-xs outline-none focus:border-[#8B1E2D]"
                  >
                    <option value="الخرطوم - الخرطوم">الخرطوم - مدينة الخرطوم</option>
                    <option value="الخرطوم - أم درمان">الخرطوم - مدينة أم درمان</option>
                    <option value="الخرطوم - بحري">الخرطوم - مدينة بحري</option>
                    <option value="الخرطوم - شرق النيل">الخرطوم - شرق النيل</option>
                    <option value="ولاية البحر الأحمر - بورتسودان">ولاية البحر الأحمر - بورتسودان</option>
                    <option value="ولاية نهر النيل - عطبرة والدامر وشندي">ولاية نهر النيل - عطبرة / الدامر / شندي</option>
                    <option value="الولاية الشمالية - دنقلا ومروي">الولاية الشمالية - دنقلا / مروي</option>
                    <option value="ولاية الجزيرة - ود مدني والمناقل">ولاية الجزيرة - ود مدني / المناقل</option>
                    <option value="ولاية كسلا - كسلا وحلفا">ولاية كسلا - كسلا / حلفا الجديدة</option>
                    <option value="ولاية القضارف - القضارف">ولاية القضارف - مدينة القضارف</option>
                    <option value="ولاية سنار - سنار وسنجة">ولاية سنار - سنار / سنجة</option>
                    <option value="ولاية النيل الأبيض - كوستي وربك">ولاية النيل الأبيض - كوستي / ربك / الدويم</option>
                    <option value="ولاية النيل الأزرق - الدمازين">ولاية النيل الأزرق - الدمازين</option>
                    <option value="ولايات كردفان - الأبيض والنهود وكادوقلي">ولايات كردفان - الأبيض / النهود / كادوقلي</option>
                    <option value="ولايات دارفور - الفاشر ونيالا والجنينة والضعين">ولايات دارفور - الفاشر / نيالا / الجنينة / زالنجي / الضعين</option>
                    <option value="جميع ولايات ومدن السودان">جميع ولايات ومدن السودان الـ 18</option>
                  </select>
                </div>

                <div>
                  <textarea
                    rows={2}
                    placeholder="ملاحظات إضافية أو موقع المشروع والتسليم المطلوب..."
                    value={projectNote}
                    onChange={(e) => setProjectNote(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 text-xs outline-none focus:border-[#8B1E2D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#8B1E2D] hover:bg-[#66101F] text-white py-3 rounded-xl font-black text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>إرسال طلب التسعير المعتمد الآن</span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Footer Notes */}
        <div className="p-4 bg-[#F3EADB] border-t border-[#C5A059]/30 text-center text-[11px] text-[#5E5852]">
          <span className="flex items-center justify-center gap-1 font-semibold text-[#8B1E2D]">
            <ShieldCheck className="w-3.5 h-3.5" />
            خدماتنا وتوريداتنا تغطي كل مدن الخرطوم وجميع ولايات السودان
          </span>
        </div>
      </div>
    </div>
  );
};
