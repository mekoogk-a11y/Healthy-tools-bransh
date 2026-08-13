import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Shield,
  Droplet,
  Zap,
  Search,
  Layout,
  Truck,
  FileText,
  Clock,
  CheckCircle2,
  Calendar,
  ArrowLeft
} from 'lucide-react';
import { ServiceItem } from '../types';

const serviceIcons: { [key: string]: React.ReactNode } = {
  Sparkles: <Sparkles className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Droplet: <Droplet className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Search: <Search className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  Truck: <Truck className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />
};

export const ServicesSection: React.FC = () => {
  const { services, setCurrentView, submitInquiry } = useStore();
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<ServiceItem | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCity, setClientCity] = useState('الخرطوم - مدينة الخرطوم');
  const [clientNotes, setClientNotes] = useState('');

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceForBooking || !clientName || !clientEmail) return;

    submitInquiry({
      name: clientName,
      email: clientEmail,
      city: clientCity,
      serviceType: selectedServiceForBooking.title,
      subject: `طلب حجز خدمة: ${selectedServiceForBooking.title}`,
      message: clientNotes || `طلب حجز فني واستشارة لخدمة ${selectedServiceForBooking.title}`
    });

    setSelectedServiceForBooking(null);
    setClientName('');
    setClientEmail('');
    setClientNotes('');
  };

  return (
    <section className="py-16 bg-[#FAF5E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-4 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>خدمات السباكة والتركيبات الاحترافية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
            خدمات متكاملة بأيدي أمهر الحرفيين والمهندسين
          </h2>
          <div className="my-3 inline-block bg-gradient-to-r from-[#8B1E2D] to-[#66101F] text-amber-300 font-bold px-5 py-2 rounded-2xl shadow text-xs sm:text-sm">
            📍 خدماتنا وتوريداتنا تغطي كل مدن الخرطوم وجميع ولايات السودان الـ 18
          </div>
          <p className="text-[#5E5852] text-sm sm:text-base mt-2 leading-relaxed">
            نقدم حلولاً هندسية دقيقة لتأسيس وصيانة وتجهيز الحمامات وشبكات السباكة للمنازل والفلل والمشاريع الكبرى في كل مدن الخرطوم (الخرطوم، أم درمان، بحري، شرق النيل) وكافة ولايات السودان مع التزام صارم بالمواعيد وضمانات معتمدة.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((srv) => {
            return (
              <div
                key={srv.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#C5A059]/30 hover:border-[#8B1E2D] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon & Time */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B1E2D] to-[#66101F] text-amber-300 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      {serviceIcons[srv.icon] || <Sparkles className="w-6 h-6" />}
                    </div>
                    <span className="text-[11px] font-bold text-[#5E5852] bg-[#FAF5E8] px-3 py-1 rounded-full border border-[#C5A059]/30 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#C5A059]" />
                      {srv.timeEstimate}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#1E1B18] group-hover:text-[#8B1E2D] transition font-['Cairo',sans-serif] mb-2.5">
                    {srv.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-1.5 mb-6">
                    {srv.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#1E1B18]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="font-semibold">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer and Booking Button */}
                <div className="pt-4 border-t border-[#F3EADB] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#8B1E2D] bg-[#8B1E2D]/10 px-2.5 py-1 rounded-lg">
                    {srv.warranty}
                  </span>

                  <button
                    onClick={() => setSelectedServiceForBooking(srv)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#8B1E2D] hover:bg-[#66101F] px-4 py-2 rounded-xl shadow transition cursor-pointer"
                  >
                    <span>طلب الخدمة</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Booking Service Modal */}
      {selectedServiceForBooking && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF5E8] w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C5A059]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                حجز خدمة: {selectedServiceForBooking.title}
              </h3>
              <button
                onClick={() => setSelectedServiceForBooking(null)}
                className="text-[#5E5852] hover:text-[#8B1E2D] font-bold text-sm"
              >
                إلغاء
              </button>
            </div>

            <form onSubmit={handleBookService} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسمك أو اسم المؤسسة"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">البريد الإلكتروني *</label>
                <input
                  type="email"
                  required
                  placeholder="example@domain.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1E1B18] mb-1">
                  المدينة / الولاية (تغطية كل مدن الخرطوم وجميع ولايات السودان) *
                </label>
                <select
                  value={clientCity}
                  onChange={(e) => setClientCity(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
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
                <label className="block font-bold text-[#1E1B18] mb-1">تفاصيل وملاحظات الطلب</label>
                <textarea
                  rows={3}
                  placeholder="مثلاً: عدد الحمامات، نوع الأطقم، موعد الزيارة المفضل..."
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#C5A059] outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedServiceForBooking(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#5E5852] hover:bg-white"
                >
                  إغلاق
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#8B1E2D] hover:bg-[#66101F] text-white shadow"
                >
                  تأكيد إرسال طلب الحجز
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
