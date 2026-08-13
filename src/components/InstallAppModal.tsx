import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import appIconImg from '../assets/images/app_icon_sanitary_1786648983265.jpg';
import {
  Download,
  X,
  Smartphone,
  CheckCircle2,
  Share,
  PlusSquare,
  Monitor,
  Sparkles,
  Zap,
  ShieldCheck,
  PhoneCall,
  ArrowLeft
} from 'lucide-react';

export const InstallAppModal: React.FC = () => {
  const { isInstallModalOpen, setIsInstallModalOpen, triggerAppInstall } = useStore();
  const [activeTab, setActiveTab] = useState<'android' | 'ios' | 'pc'>('android');

  if (!isInstallModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#FAF5E8] rounded-3xl shadow-2xl border-2 border-[#C5A059] overflow-hidden my-8">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#8B1E2D] via-[#66101F] to-[#8B1E2D] text-white p-5 flex items-center justify-between border-b border-[#C5A059]/40">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-red-950 flex items-center justify-center font-black shadow">
              <Download className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-['Cairo',sans-serif]">
                تنزيل وتثبيت التطبيق على جهازك
              </h3>
              <p className="text-xs text-amber-200">
                تطبيق شُعبة حرفي الأدوات الصحية للأجهزة الذكية
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsInstallModalOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* App Icon Card Showcase */}
          <div className="bg-white p-5 rounded-2xl border border-[#C5A059]/30 shadow-md flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-right">
            <div className="relative group shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-[#8B1E2D] to-[#66101F] p-1.5 shadow-xl border-2 border-[#C5A059] overflow-hidden transform group-hover:scale-105 transition">
                <img
                  src={appIconImg}
                  alt="أيقونة تطبيق شُعبة حرفي الأدوات الصحية"
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-amber-400 text-red-950 px-2 py-0.5 rounded-full text-[10px] font-black border border-white shadow">
                تطبيق رسمي
              </div>
            </div>

            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <span className="text-lg sm:text-xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                  شُعبة حرفي الأدوات الصحية
                </span>
                <span className="bg-[#8B1E2D]/10 text-[#8B1E2D] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#8B1E2D]/20">
                  ولاية الخرطوم وكل الولايات
                </span>
              </div>
              <p className="text-xs text-[#5D554D] leading-relaxed">
                تطبيق عصري متكامل لتجهيز وتشطيب الحمامات، أحدث أطقم الأدوات الصحية، السيراميك، والسباكة المعتمدة.
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-[11px] text-[#C5A059] font-bold pt-1">
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  خفيف وسريع جداً
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  آمن ومعتمد 100%
                </span>
              </div>
            </div>
          </div>

          {/* Main Action Install Button */}
          <div className="space-y-2">
            <button
              onClick={() => triggerAppInstall()}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#8B1E2D] via-[#A32235] to-[#8B1E2D] hover:from-[#66101F] hover:to-[#66101F] text-white font-extrabold text-base py-4 rounded-2xl shadow-xl shadow-[#8B1E2D]/25 hover:shadow-2xl transition transform hover:scale-[1.02] active:scale-[0.99] cursor-pointer border-2 border-amber-400"
            >
              <Download className="w-6 h-6 animate-pulse text-amber-300" />
              <span>تثبيت التطبيق الآن على جهازك (مجانـاً)</span>
              <ArrowLeft className="w-5 h-5 text-amber-300" />
            </button>
            <p className="text-[11px] text-center text-[#7E7469]">
              يتم تثبيت التطبيق مباشرة على شاشة جوالك الرئيسية دون الحاجة لمتجر التطبيقات وبمساحة خفيفة جداً.
            </p>
          </div>

          {/* Installation Guides by OS Tab */}
          <div className="bg-[#FAF5E8] rounded-2xl border border-[#C5A059]/40 p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-3">
              <span className="text-xs font-bold text-[#1E1B18] flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#8B1E2D]" />
                طريقة التنزيل اليدوي حسب نوع جهازك:
              </span>
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#C5A059]/30">
                <button
                  onClick={() => setActiveTab('android')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    activeTab === 'android'
                      ? 'bg-[#8B1E2D] text-white shadow'
                      : 'text-[#5D554D] hover:text-black'
                  }`}
                >
                  أندرويد (Android)
                </button>
                <button
                  onClick={() => setActiveTab('ios')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    activeTab === 'ios'
                      ? 'bg-[#8B1E2D] text-white shadow'
                      : 'text-[#5D554D] hover:text-black'
                  }`}
                >
                  آيفون (iPhone / iOS)
                </button>
                <button
                  onClick={() => setActiveTab('pc')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    activeTab === 'pc'
                      ? 'bg-[#8B1E2D] text-white shadow'
                      : 'text-[#5D554D] hover:text-black'
                  }`}
                >
                  كمبيوتر (PC)
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            {activeTab === 'android' && (
              <div className="space-y-2.5 text-xs text-[#1E1B18]">
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-emerald-200">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    1
                  </div>
                  <p>
                    اضغط على زر <strong>«تثبيت التطبيق الآن»</strong> الكبير بالأعلى أو انقر على قائمة الخيارات (الثلاث نقاط <strong>⋮</strong>) في أعلى يمين متصفح Chrome.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-emerald-200">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    2
                  </div>
                  <p>
                    اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«إضافة إلى الشاشة الرئيسية (Install App)»</strong>.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-emerald-200">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    3
                  </div>
                  <p>
                    ستظهر أيقونة شُعبة حرفي الأدوات الصحية الفخمة على شاشتك لتفتح الموقع كتطبيق منفصل في أي وقت.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'ios' && (
              <div className="space-y-2.5 text-xs text-[#1E1B18]">
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-blue-200">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    1
                  </div>
                  <p className="flex items-center gap-1.5 flex-wrap">
                    افتح الموقع في متصفح <strong>Safari</strong>، ثم اضغط على زر المشاركة أسفل الشاشة
                    <Share className="w-4 h-4 text-blue-600 inline" />.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-blue-200">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    2
                  </div>
                  <p className="flex items-center gap-1.5 flex-wrap">
                    مرر للأسفل واختر <strong>«إضافة إلى الشاشة الرئيسية (Add to Home Screen)»</strong>
                    <PlusSquare className="w-4 h-4 text-blue-600 inline" />.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-blue-200">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    3
                  </div>
                  <p>
                    اضغط على <strong>«إضافة (Add)»</strong> في الزاوية العلوية، وسيتحول الموقع فوراً لتطبيق سريع بأيقونته الرسمية.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'pc' && (
              <div className="space-y-2.5 text-xs text-[#1E1B18]">
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-purple-200">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    1
                  </div>
                  <p className="flex items-center gap-1.5 flex-wrap">
                    في متصفح Chrome أو Edge، اضغط على أيقونة التثبيت
                    <Monitor className="w-4 h-4 text-purple-600 inline" /> الموجودة في أقصى شريط العنوان (URL).
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-purple-200">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold shrink-0 text-xs">
                    2
                  </div>
                  <p>
                    انقر على <strong>«تثبيت (Install)»</strong> لفتح التطبيق في نافذة مستقلة وسريعة على سطح المكتب.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* App Key Features */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30 text-center">
              <Sparkles className="w-5 h-5 text-[#C5A059] mx-auto mb-1" />
              <span className="text-xs font-bold text-[#1E1B18] block">طلب تسعير فوري</span>
              <span className="text-[10px] text-[#7E7469]">بضغطة واحدة للمشاريع</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30 text-center">
              <PhoneCall className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-xs font-bold text-[#1E1B18] block">واتساب وموبايل</span>
              <span className="text-[10px] text-[#7E7469]">012 370 6484</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#C5A059]/30 text-center col-span-2 sm:col-span-1">
              <CheckCircle2 className="w-5 h-5 text-[#8B1E2D] mx-auto mb-1" />
              <span className="text-xs font-bold text-[#1E1B18] block">تغطية الخرطوم وكل الولايات</span>
              <span className="text-[10px] text-[#7E7469]">توصيل وتركيب معتمد</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#F3EADB] p-4 px-6 border-t border-[#C5A059]/30 flex items-center justify-between text-xs text-[#5D554D]">
          <span>شُعبة حرفي الأدوات الصحية - تطبيق الويب التقدمي (PWA)</span>
          <button
            onClick={() => setIsInstallModalOpen(false)}
            className="text-[#8B1E2D] font-bold hover:underline"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
