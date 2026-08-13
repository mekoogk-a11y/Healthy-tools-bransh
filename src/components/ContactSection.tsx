import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Mail,
  Send,
  Sparkles,
  MapPin,
  Clock,
  ShieldCheck,
  Building,
  CheckCircle2,
  FileCheck,
  Phone,
  PhoneCall
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { submitInquiry } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: 'الخرطوم - الخرطوم',
    serviceType: 'استفسار عام وتوريد منتجات',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    submitInquiry({
      name: formData.name,
      email: formData.email,
      city: formData.city,
      serviceType: formData.serviceType,
      subject: formData.subject || `استفسار جديد من: ${formData.name}`,
      message: formData.message
    });

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      city: 'الخرطوم - الخرطوم',
      serviceType: 'استفسار عام وتوريد منتجات',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="py-16 bg-[#FAF5E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-4 py-1.5 rounded-full mb-3">
            <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>قنوات التواصل الرسمي</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
            تواصل مع إدارة شُعبة حرفي الأدوات الصحية
          </h1>
          <p className="text-[#5E5852] text-sm sm:text-base mt-2">
            يسعدنا استقبال استفساراتكم، طلبات عروض الأسعار، ودراسة جداول كميات المشاريع السكنية والتجارية.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6 text-right">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md space-y-6">
              <h2 className="text-xl font-bold text-[#8B1E2D] font-['Cairo',sans-serif] pb-3 border-b border-[#F3EADB]">
                معلومات المقر والتواصل
              </h2>

                {/* WhatsApp Direct Contact Block */}
                <div className="p-4 rounded-2xl bg-[#E8F8EE] border border-[#25D366]/40 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                    <svg className="w-6 h-6 fill-current text-slate-950" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.183 0 5.769-2.586 5.77-5.766.001-3.182-2.585-5.77-5.77-5.77zm3.392 8.232c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.12-.515-1.745-.724-2.887-2.484-2.975-2.6-.088-.116-.708-.94-.708-1.793s.446-1.273.606-1.446c.16-.174.348-.218.464-.218.116 0 .232.001.332.006.107.005.25.04.39.377.144.348.492 1.2.535 1.288.043.088.072.19.014.305-.058.116-.087.19-.174.29-.088.102-.185.228-.264.306-.088.087-.179.182-.077.357.102.174.453.747.973 1.21.67.596 1.233.78 1.408.868.174.087.276.073.377-.044.102-.116.436-.508.552-.682.116-.174.232-.145.39-.087.16.058 1.016.48 1.19.567.174.088.29.131.334.204.043.072.043.42-.101.825zM12.004 2C6.48 2 2 6.48 2 12c0 1.944.557 3.757 1.517 5.292L2 22l4.835-1.468C8.312 21.467 9.873 22 12.004 22 17.52 22 22 17.52 22 12S17.52 2 12.004 2zm0 18.182c-1.874 0-3.376-.566-4.757-1.444l-.341-.219-2.868.752.766-2.797-.234-.373C3.606 14.654 3.09 13.064 3.09 11.999c0-4.914 4.001-8.91 8.914-8.91 4.914 0 8.91 3.996 8.91 8.91 0 4.914-3.996 8.183-8.91 8.183z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold text-emerald-900 block">محادثة واتساب مباشرة</span>
                    <a
                      href="https://wa.me/249123706484"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-black text-[#1EBE5D] hover:underline font-['Cairo',sans-serif] dir-ltr inline-block mt-0.5"
                    >
                      012 370 6484
                    </a>
                    <span className="text-[11px] text-emerald-800/80 block">انقر لبدء المحادثة الفورية مع فريق الشُعبة</span>
                  </div>
                </div>

                {/* Mobile Call Direct Block */}
                <div className="p-4 rounded-2xl bg-[#FFF8E7] border border-amber-400/40 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-400 text-red-950 flex items-center justify-center shrink-0 shadow-md">
                    <Phone className="w-6 h-6 text-red-950" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold text-amber-950 block">اتصال موبايل مباشر</span>
                    <a
                      href="tel:0123706484"
                      className="text-lg font-black text-[#8B1E2D] hover:underline font-['Cairo',sans-serif] dir-ltr inline-block mt-0.5"
                    >
                      012 370 6484
                    </a>
                    <span className="text-[11px] text-amber-900/80 block">متاح للاتصال والاستفسار طوال أيام الأسبوع</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1E1B18]">نطاق التغطية والتوريد</h4>
                    <p className="text-xs text-[#5E5852] mt-1 leading-relaxed font-semibold text-[#8B1E2D]">
                      📍 خدماتنا وتوريداتنا في كل مدن الخرطوم (الخرطوم، أم درمان، بحري) وجميع ولايات السودان الـ 18
                    </p>
                  </div>
                </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#C5A059]/15 text-[#8B1E2D] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1E1B18]">المراسلات الإلكترونية</h4>
                  <p className="text-xs text-[#5E5852] mt-1">
                    قسم المبيعات والمشاريع: contact@sanitary-artisan.org
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1E1B18]">ساعات العمل والاستقبال</h4>
                  <p className="text-xs text-[#5E5852] mt-1">
                    السبت - الخميس: 8:00 صباحاً – 9:00 مساءً
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F3EADB] bg-[#FAF5E8]/60 p-4 rounded-2xl">
                <div className="flex items-center gap-2 text-[#8B1E2D] font-bold text-xs mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>خدمة عملاء ومتابعة مستمرة</span>
                </div>
                <p className="text-[11px] text-[#5E5852] leading-relaxed">
                  يتم الرد على جميع المراسلات وعروض الأسعار في غضون 24 ساعة من تاريخ الإرسال.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C5A059]/30 shadow-md">
              <h2 className="text-xl font-bold text-[#8B1E2D] font-['Cairo',sans-serif] mb-6">
                أرسل رسالتك أو طلب التسعير
              </h2>

              {submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 animate-in fade-in">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-sm block">تم استلام رسالتك بنجاح!</span>
                    <span className="text-xs text-emerald-700">
                      شكراً لتواصلك مع شُعبة حرفي، سيقوم ممثل الشُعبة بالرد عليك عبر بريدك الإلكتروني قريباً.
                    </span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-right">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                      الاسم الكامل أو اسم الشركة *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: م. فهد العتيبي"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                      البريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                      المدينة / الولاية (تغطية كل مدن الخرطوم وجميع ولايات السودان) *
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition cursor-pointer"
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
                    <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                      نوع الخدمة أو الطلب
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition cursor-pointer"
                    >
                      <option value="استفسار عام وتوريد منتجات">استفسار عام وتوريد منتجات</option>
                      <option value="طلب عرض سعر كميات لمشروع فيلا">طلب عرض سعر كميات لمشروع فيلا</option>
                      <option value="طلب تركيب أدوات صحية وشاسيهات">طلب تركيب أدوات صحية وشاسيهات</option>
                      <option value="تجهيز حمام بالكامل (Turnkey)">تجهيز حمام بالكامل (Turnkey)</option>
                      <option value="فحص وكشف تسريبات وصيانة">فحص وكشف تسريبات وصيانة</option>
                      <option value="توريد مشاريع كبرى ومقاولات">توريد مشاريع كبرى ومقاولات</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                    موضوع الرسالة
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: طلب تسعير 6 كبائن شاور وخلاطات دفن"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                    نص الرسالة أو تفاصيل المواصفات *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="يرجى كتابة تفاصيل طلبكم، الكميات التقديرية، أو أية مواصفات فنية خاصة..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-xl bg-[#FAF5E8] border border-[#C5A059]/40 focus:border-[#8B1E2D] focus:bg-white text-xs sm:text-sm outline-none transition"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#8B1E2D] hover:bg-[#66101F] text-white px-8 py-3.5 rounded-xl font-black text-sm shadow-lg hover:shadow-xl transition cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>إرسال الرسالة إلى الشُعبة</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
