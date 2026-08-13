import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory, ServiceItem, GalleryProject, FAQItem } from '../types';
import {
  Settings,
  Package,
  Layers,
  Wrench,
  Image,
  Globe2,
  HelpCircle,
  Inbox,
  Plus,
  Edit2,
  Trash2,
  Check,
  RotateCcw,
  Sparkles,
  Tag,
  Eye,
  CheckCircle2,
  Clock,
  ShieldAlert
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    categories,
    services,
    gallery,
    brands,
    faqs,
    inquiries,
    addProduct,
    updateProduct,
    deleteProduct,
    addService,
    deleteService,
    addGalleryItem,
    deleteGalleryItem,
    addFAQ,
    deleteFAQ,
    updateInquiryStatus,
    resetAllDataToDefaults,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    'products' | 'services' | 'gallery' | 'faqs' | 'inquiries' | 'settings'
  >('products');

  // Product Form Modal state
  const [isEditingProduct, setIsEditingProduct] = useState<boolean>(false);
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState<Partial<Product>>({
    name: '',
    category: 'toilets',
    categoryNameAr: 'المراحيض',
    price: 1500,
    originalPrice: 1800,
    isSpecialOffer: false,
    offerDiscountPercent: 15,
    isFeatured: true,
    isNew: false,
    images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'],
    description: '',
    material: 'نانو سيراميك مقاوم للبكتيريا',
    dimensions: '60 × 40 × 50 سم',
    color: 'أبيض / ذهبي',
    finish: 'لامع عالي الصقل',
    brand: 'شُعبة حرفي آرتيزان',
    inStock: true,
    stockCount: 20,
    warranty: '5 سنوات معتمدة',
    rating: 5.0,
    reviewsCount: 10,
    viewCount: 100,
    sku: `SAN-AUTO-${Math.floor(Math.random() * 900 + 100)}`,
    applications: ['الحمامات الفاخرة', 'الفلل والمشاريع'],
    fullSpecs: { 'الضمان': '5 سنوات شامل' }
  });

  // Service Form state
  const [srvForm, setSrvForm] = useState<Partial<ServiceItem>>({
    title: '',
    icon: 'Sparkles',
    description: '',
    features: ['طاقم فني معتمد', 'ضمان شامل لمنع التسريب'],
    timeEstimate: 'نفس اليوم',
    warranty: 'ضمان سنة'
  });

  // FAQ Form state
  const [faqForm, setFaqForm] = useState<Partial<FAQItem>>({
    question: '',
    answer: '',
    category: 'عام'
  });

  // Open Edit Product
  const handleOpenEditProduct = (p: Product) => {
    setEditingProdId(p.id);
    setProdForm(p);
    setIsEditingProduct(true);
  };

  const handleOpenAddProduct = () => {
    setEditingProdId(null);
    setProdForm({
      name: '',
      category: 'toilets',
      categoryNameAr: 'المراحيض',
      price: 1200,
      originalPrice: 1500,
      isSpecialOffer: false,
      offerDiscountPercent: 10,
      isFeatured: false,
      isNew: true,
      images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'],
      description: 'منتج فاخر عالي الجودة معتمد ومطابق لأعلى المواصفات القياسية.',
      material: 'نحاس إيطالي / بورسلين نقي',
      dimensions: 'قياسي',
      color: 'ذهبي / أبيض',
      finish: 'مقاوم للصدأ',
      brand: 'GROHE / Artisan',
      inStock: true,
      stockCount: 15,
      warranty: '5 سنوات معتمدة',
      rating: 4.9,
      reviewsCount: 12,
      viewCount: 150,
      sku: `SAN-${Math.floor(Math.random() * 9000 + 1000)}`,
      applications: ['الفلل', 'الحمامات الحديثة'],
      fullSpecs: { 'المعيار': 'SASO / ISO 9001' }
    });
    setIsEditingProduct(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name) return;

    const matchedCat = categories.find((c) => c.id === prodForm.category);
    const categoryNameAr = matchedCat ? matchedCat.name : 'أدوات صحية';

    if (editingProdId) {
      updateProduct({
        ...(prodForm as Product),
        id: editingProdId,
        categoryNameAr
      });
    } else {
      addProduct({
        ...(prodForm as Omit<Product, 'id'>),
        categoryNameAr
      });
    }

    setIsEditingProduct(false);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvForm.title || !srvForm.description) return;
    addService(srvForm as Omit<ServiceItem, 'id'>);
    setSrvForm({
      title: '',
      icon: 'Sparkles',
      description: '',
      features: ['طاقم فني معتمد'],
      timeEstimate: 'نفس اليوم',
      warranty: 'ضمان سنة'
    });
  };

  const handleSaveFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqForm.question || !faqForm.answer) return;
    addFAQ(faqForm as Omit<FAQItem, 'id'>);
    setFaqForm({ question: '', answer: '', category: 'عام' });
  };

  return (
    <section className="py-12 bg-[#FAF5E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="bg-gradient-to-r from-[#66101F] via-[#8B1E2D] to-[#66101F] rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-2 border-[#C5A059]/40">
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-400 text-red-950 text-xs font-black px-3 py-1 rounded-full shadow">
                نظام إدارة المحتوى CMS
              </span>
              <span className="text-xs text-amber-200">التحكم في المتجر والمعرض</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-['Cairo',sans-serif]">
              لوحة تحكم شُعبة حرفي الأدوات الصحية
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-1">
              إدارة المنتجات، الأسعار، العروض، الخدمات، طلبات التسعير الواردة، وقاعدة البيانات بالكامل.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleOpenAddProduct}
              className="bg-amber-400 hover:bg-amber-300 text-red-950 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm shadow-md flex items-center gap-2 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة منتج جديد</span>
            </button>

            <button
              onClick={() => {
                if (window.confirm('هل أنت متأكد من استعادة البيانات الافتراضية للنظام؟')) {
                  resetAllDataToDefaults();
                }
              }}
              className="bg-white/15 hover:bg-white/25 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer border border-white/20"
              title="استعادة البيانات الأصلية"
            >
              <RotateCcw className="w-4 h-4 text-amber-300" />
              <span>استعادة الافتراضي</span>
            </button>
          </div>
        </div>

        {/* Dashboard Nav Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          {[
            { id: 'products', label: `المنتجات (${products.length})`, icon: <Package className="w-4 h-4" /> },
            { id: 'inquiries', label: `طلبات التسعير الواردة (${inquiries.length})`, icon: <Inbox className="w-4 h-4" /> },
            { id: 'services', label: `الخدمات (${services.length})`, icon: <Wrench className="w-4 h-4" /> },
            { id: 'gallery', label: `معرض الأعمال (${gallery.length})`, icon: <Image className="w-4 h-4" /> },
            { id: 'faqs', label: `الأسئلة الشائعة (${faqs.length})`, icon: <HelpCircle className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#8B1E2D] text-white shadow-lg'
                  : 'bg-white text-[#1E1B18] border border-[#C5A059]/30 hover:bg-[#F3EADB]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Products Management */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                قائمة جميع المنتجات والأصناف ({products.length})
              </h2>
              <button
                onClick={handleOpenAddProduct}
                className="bg-[#8B1E2D] hover:bg-[#66101F] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>منتج جديد</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-[#FAF5E8] text-[#8B1E2D] border-b border-[#C5A059]/30">
                    <th className="p-3">الصورة</th>
                    <th className="p-3">اسم المنتج</th>
                    <th className="p-3">القسم</th>
                    <th className="p-3">الماركة</th>
                    <th className="p-3">السعر</th>
                    <th className="p-3">عرض خاص</th>
                    <th className="p-3">الحالة</th>
                    <th className="p-3 text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EADB]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF5E8]/50 transition">
                      <td className="p-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 rounded-lg object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </td>
                      <td className="p-3 font-bold text-[#1E1B18] max-w-xs truncate">
                        {p.name}
                        <span className="block text-[10px] text-[#5E5852] font-normal">{p.sku}</span>
                      </td>
                      <td className="p-3 font-semibold text-[#5E5852]">{p.categoryNameAr}</td>
                      <td className="p-3 font-bold text-[#C5A059]">{p.brand}</td>
                      <td className="p-3 font-black text-[#8B1E2D]">
                        {p.price.toLocaleString()} ر.س
                      </td>
                      <td className="p-3">
                        {p.isSpecialOffer ? (
                          <span className="bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                            خصم {p.offerDiscountPercent}%
                          </span>
                        ) : (
                          <span className="text-[#5E5852]">عادي</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full text-[10px]">
                          متوفر ({p.stockCount})
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleOpenEditProduct(p)}
                            className="p-2 rounded-lg bg-[#FAF5E8] hover:bg-[#8B1E2D] text-[#8B1E2D] hover:text-white transition"
                            title="تعديل المنتج"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`هل أنت متأكد من حذف المنتج: ${p.name}؟`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition"
                            title="حذف المنتج"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Inquiries & RFQs Inbox */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md space-y-6">
            <h2 className="text-lg font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
              طلبات عروض الأسعار والرسائل الواردة ({inquiries.length})
            </h2>

            {inquiries.length === 0 ? (
              <div className="text-center py-12 text-sm text-[#5E5852]">
                لا توجد طلبات تسعير واردة حالياً.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-2xl border border-[#C5A059]/30 bg-[#FAF5E8]/40 space-y-3 text-right"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3EADB] pb-3">
                      <div>
                        <span className="font-black text-sm text-[#8B1E2D] block">{inq.name}</span>
                        <span className="text-xs text-[#5E5852]">{inq.email} • {inq.city}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#5E5852] font-semibold">{inq.date}</span>
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(inq.id, e.target.value as typeof inq.status)
                          }
                          className="text-xs font-bold p-1.5 rounded-lg border border-[#C5A059] bg-white"
                        >
                          <option value="جديد">جديد</option>
                          <option value="قيد المراجعة">قيد المراجعة</option>
                          <option value="تم التواصل">تم التواصل</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-xs">
                      <span className="font-bold text-[#1E1B18] block mb-1">الموضوع: {inq.subject}</span>
                      <p className="text-[#5E5852] bg-white p-3 rounded-xl border border-[#C5A059]/20 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>

                    {inq.selectedProducts && inq.selectedProducts.length > 0 && (
                      <div className="pt-2">
                        <span className="text-[11px] font-bold text-[#8B1E2D] block mb-1">الأصناف المطلوبة للتسعير:</span>
                        <div className="flex flex-wrap gap-2">
                          {inq.selectedProducts.map((sp, idx) => (
                            <span
                              key={idx}
                              className="bg-white px-2.5 py-1 rounded-lg border border-[#C5A059]/40 text-[11px] font-semibold"
                            >
                              {sp.name} (عدد: {sp.quantity})
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Services Management */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#C5A059]/30 shadow-md">
              <h3 className="text-base font-black text-[#8B1E2D] mb-4">إضافة خدمة جديدة</h3>
              <form onSubmit={handleSaveService} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">عنوان الخدمة *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: تركيب خلاطات ذكية"
                    value={srvForm.title}
                    onChange={(e) => setSrvForm({ ...srvForm, title: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وصف الخدمة *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="تفاصيل الخدمة المقدمة..."
                    value={srvForm.description}
                    onChange={(e) => setSrvForm({ ...srvForm, description: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">الضمان</label>
                  <input
                    type="text"
                    value={srvForm.warranty}
                    onChange={(e) => setSrvForm({ ...srvForm, warranty: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#8B1E2D] hover:bg-[#66101F] text-white py-2.5 rounded-xl font-bold"
                >
                  حفظ الخدمة
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#C5A059]/30 shadow-md space-y-3">
              <h3 className="text-base font-black text-[#8B1E2D] mb-4">الخدمات المفعلة ({services.length})</h3>
              {services.map((s) => (
                <div
                  key={s.id}
                  className="p-3.5 rounded-xl border border-[#F3EADB] bg-[#FAF5E8]/30 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-black text-[#1E1B18] block">{s.title}</span>
                    <span className="text-[#5E5852] line-clamp-1">{s.description}</span>
                  </div>
                  <button
                    onClick={() => deleteService(s.id)}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="حذف الخدمة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Gallery Management */}
        {activeTab === 'gallery' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                مشاريع معرض الأعمال ({gallery.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gallery.map((g) => (
                <div key={g.id} className="rounded-2xl border border-[#C5A059]/30 overflow-hidden bg-white p-3 space-y-2 text-xs">
                  <img src={g.image} alt={g.title} className="w-full h-36 object-cover rounded-xl" referrerPolicy="no-referrer" />
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#8B1E2D]">{g.category}</span>
                    <span className="text-[#5E5852]">{g.location}</span>
                  </div>
                  <h4 className="font-bold text-[#1E1B18] truncate">{g.title}</h4>
                  <button
                    onClick={() => deleteGalleryItem(g.id)}
                    className="w-full py-1.5 bg-red-50 text-red-700 font-bold rounded-lg hover:bg-red-100 transition"
                  >
                    حذف المشروع
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: FAQ Management */}
        {activeTab === 'faqs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#C5A059]/30 shadow-md">
              <h3 className="text-base font-black text-[#8B1E2D] mb-4">إضافة سؤال شائع</h3>
              <form onSubmit={handleSaveFAQ} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">السؤال *</label>
                  <input
                    type="text"
                    required
                    placeholder="نص السؤال..."
                    value={faqForm.question}
                    onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">الإجابة *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="نص الإجابة..."
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#FAF5E8] border border-[#C5A059]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#8B1E2D] hover:bg-[#66101F] text-white py-2.5 rounded-xl font-bold"
                >
                  حفظ السؤال
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#C5A059]/30 shadow-md space-y-3">
              <h3 className="text-base font-black text-[#8B1E2D] mb-4">الأسئلة الشائعة ({faqs.length})</h3>
              {faqs.map((f) => (
                <div key={f.id} className="p-3.5 rounded-xl border border-[#F3EADB] bg-[#FAF5E8]/30 flex items-start justify-between gap-3 text-xs">
                  <div>
                    <span className="font-black text-[#1E1B18] block">{f.question}</span>
                    <span className="text-[#5E5852] line-clamp-2 mt-1">{f.answer}</span>
                  </div>
                  <button
                    onClick={() => deleteFAQ(f.id)}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="حذف السؤال"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Add / Edit Modal */}
      {isEditingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF5E8] w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C5A059] max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#C5A059]/40">
              <h3 className="text-lg font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                {editingProdId ? 'تعديل بيانات المنتج' : 'إضافة منتج صحي جديد'}
              </h3>
              <button
                onClick={() => setIsEditingProduct(false)}
                className="text-[#5E5852] hover:text-[#8B1E2D] font-bold text-sm"
              >
                إلغاء
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs sm:text-sm text-right">
              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">اسم المنتج باللغة العربية *</label>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">القسم والتصنيف</label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value as ProductCategory })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">السعر التقديري (ر.س) *</label>
                  <input
                    type="number"
                    required
                    value={prodForm.price}
                    onChange={(e) => setProdForm({ ...prodForm, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">السعر الأصلي قبل الخصم</label>
                  <input
                    type="number"
                    value={prodForm.originalPrice || ''}
                    onChange={(e) => setProdForm({ ...prodForm, originalPrice: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">العلامة التجارية / الماركة</label>
                  <input
                    type="text"
                    value={prodForm.brand}
                    onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">الخامة والتصنيع</label>
                  <input
                    type="text"
                    value={prodForm.material}
                    onChange={(e) => setProdForm({ ...prodForm, material: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E1B18] mb-1">الأبعاد والمقاسات</label>
                  <input
                    type="text"
                    value={prodForm.dimensions}
                    onChange={(e) => setProdForm({ ...prodForm, dimensions: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">رابط صورة المنتج (URL)</label>
                <input
                  type="text"
                  value={prodForm.images?.[0] || ''}
                  onChange={(e) => setProdForm({ ...prodForm, images: [e.target.value] })}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">وصف المنتج</label>
                <textarea
                  rows={3}
                  value={prodForm.description}
                  onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodForm.isSpecialOffer}
                    onChange={(e) => setProdForm({ ...prodForm, isSpecialOffer: e.target.checked })}
                    className="w-4 h-4 text-[#8B1E2D]"
                  />
                  <span className="font-bold">عرض خاص وتخفيض</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodForm.isFeatured}
                    onChange={(e) => setProdForm({ ...prodForm, isFeatured: e.target.checked })}
                    className="w-4 h-4 text-[#8B1E2D]"
                  />
                  <span className="font-bold">منتج مميز في الرئيسية</span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#C5A059]/30 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditingProduct(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#5E5852]"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-xl text-xs font-bold bg-[#8B1E2D] hover:bg-[#66101F] text-white shadow-md"
                >
                  حفظ ونشر التغييرات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
