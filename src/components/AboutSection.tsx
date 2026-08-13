import React from 'react';
import {
  Award,
  Sparkles,
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  Users,
  Building2,
  Wrench
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutSection: React.FC = () => {
  const { setCurrentView } = useStore();

  return (
    <section className="py-16 bg-[#FAF5E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-4 py-1.5 rounded-full mb-3">
            <Award className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>عن شُعبة حرفي الأدوات الصحية</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
            صرح الحرفية والجودة في عالم الأدوات الصحية
          </h1>
          <p className="text-[#5E5852] text-sm sm:text-base mt-3 leading-relaxed">
            المرجع المهني والتجاري الأول لحرفيي ومهندسي الأدوات الصحية وتجهيزات الحمامات الفاخرة وشبكات السباكة الحديثة.
          </p>
        </div>

        {/* Story & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="inline-block border-r-4 border-[#8B1E2D] pr-4">
              <h2 className="text-2xl font-black text-[#8B1E2D] font-['Cairo',sans-serif]">
                من نحن وما الذي يُميزنا؟
              </h2>
              <span className="text-xs text-[#C5A059] font-bold">
                Sanitary Ware Artisans Guild & Division
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#5E5852] leading-relaxed">
              تأسست <strong>شُعبة حرفي الأدوات الصحية</strong> لتكون المظلة التخصصية التي تجمع بين أصالة الصنعة والحرفية المتقنة، وبين أحدث ما توصلت إليه التكنولوجيا العالمية في تجهيزات الحمامات، السيراميك الصحي، أنظمة الشطف الذكي، وشبكات البوليمر المعزولة.
            </p>

            <p className="text-sm sm:text-base text-[#5E5852] leading-relaxed">
              نعمل مع نخبة المصنعين الأوروبيين والعالميين، ونوفر للمهندسين والمقاولين وأصحاب الفلل حلولاً هندسية متكاملة تتجاوز مجرد البيع، لتشمل الفحص الفني، اختبارات الضغط، والتنفيذ المعتمد بضمانات رسمية.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-[#C5A059]/30">
                <span className="text-2xl font-black text-[#8B1E2D] block font-['Cairo',sans-serif]">+15</span>
                <span className="text-xs text-[#5E5852] font-semibold">عاماً من الخبرة والريادة</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-[#C5A059]/30">
                <span className="text-2xl font-black text-[#8B1E2D] block font-['Cairo',sans-serif]">+1,200</span>
                <span className="text-xs text-[#5E5852] font-semibold">مشروع فيلا وبرج منجز</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80"
                alt="تجهيزات حمامات فاخرة شُعبة حرفي"
                className="w-full h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 right-6 left-6 text-white text-right">
                <span className="bg-[#8B1E2D] text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">
                  معايير التميز الأوروبي
                </span>
                <h3 className="text-lg font-black font-['Cairo',sans-serif]">
                  ضمان استدامة وسلامة السباكة لسنوات طويلة
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission, Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 border border-[#C5A059]/30 shadow-md flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-2xl bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#8B1E2D] font-['Cairo',sans-serif] mb-3">
              رؤيتنا
            </h3>
            <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed">
              أن نكون المرجع الرائد والأول في الشرق الأوسط في تجارة وتجهيز وتطوير قطاع الأدوات الصحية والسباكة الحديثة، وتحويل الحمامات إلى مساحات راحة وفخامة تلبي طموحات عملائنا.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#C5A059]/30 shadow-md flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/15 text-[#8B1E2D] flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-[#C5A059]" />
            </div>
            <h3 className="text-xl font-bold text-[#8B1E2D] font-['Cairo',sans-serif] mb-3">
              رسالتنا
            </h3>
            <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed">
              تقديم منتجات أصلية معتمدة وخدمات تركيب هندسية متقنة تضمن عدم حدوث تسريبات، مع توفير أرقى التصاميم الديكورية بأسعار تنافسية وشفافية مطلقة.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#C5A059]/30 shadow-md flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-2xl bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#8B1E2D] font-['Cairo',sans-serif] mb-3">
              قيمنا الأساسية
            </h3>
            <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed">
              الأمانة المهنية، الدقة الهندسية، مواكبة الابتكار التكنولوجي، احترام مواعيد التسليم، والالتزام بتقديم خدمة عملاء ومتابعة ما بعد البيع من الطراز الأول.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#66101F] to-[#8B1E2D] rounded-3xl p-8 text-white text-center sm:flex sm:items-center sm:justify-between gap-6 shadow-xl">
          <div className="text-right mb-4 sm:mb-0">
            <h3 className="text-xl font-black font-['Cairo',sans-serif]">
              هل ترغب في استشارة هندسية لتجهيز مشروعك أو فيلتك؟
            </h3>
            <p className="text-xs sm:text-sm text-amber-200 mt-1">
              خبراء الشُعبة جاهزون لمراجعة مخططاتك ومطابقة أفضل المواصفات.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('contact')}
            className="bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition whitespace-nowrap cursor-pointer"
          >
            تواصل مع مهندسي الشُعبة
          </button>
        </div>
      </div>
    </section>
  );
};
