import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  Layers,
  CheckCircle,
  Eye,
  UserCheck,
  BadgePercent,
  Award,
  Wrench,
  Flame
} from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const points = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-[#8B1E2D]" />,
      title: 'جودة عالية وموثوقة',
      description: 'جميع منتجاتنا معتمدة من كبرى المصانع العالمية وحاصلة على أعلى شهادات الجودة والأمان (SASO / ISO / DIN).'
    },
    {
      icon: <Sparkles className="w-7 h-7 text-[#C5A059]" />,
      title: 'منتجات عصرية وفاخرة',
      description: 'نواكب أحدث صيحات الديكور الحديث والمودرن، من مراحيض ذكية وأطقم ذهبية ومغاسل رخام كالاكاتا إيطالي.'
    },
    {
      icon: <Layers className="w-7 h-7 text-[#8B1E2D]" />,
      title: 'تنوع كبير وشامل',
      description: 'أكثر من 16 تصنيفاً يلبي كل مراحل التشطيب بدءاً من أول ماسورة في التأسيس وحتى آخر إكسسوار تجميلي.'
    },
    {
      icon: <CheckCircle className="w-7 h-7 text-[#C5A059]" />,
      title: 'حلول سباكة متكاملة',
      description: 'لا نكتفي بالبيع فقط، بل نقدم خدمات التوريد والتنفيذ والعزل واختبار الضغط تحت سقف واحد متكامل.'
    },
    {
      icon: <Eye className="w-7 h-7 text-[#8B1E2D]" />,
      title: 'اهتمام فائق بأدق التفاصيل',
      description: 'نحرص على دقة القياسات، جودة الحواف، مقاومة الطلاءات للبقع، وخلو الشبكات من أي تسريب خفي.'
    },
    {
      icon: <UserCheck className="w-7 h-7 text-[#C5A059]" />,
      title: 'خدمة عملاء احترافية',
      description: 'فريق هندسي متخصص يقدم المشورة الفنية الدقيقة لمساعدتك في اختيار أنسب الأطقم والمقاسات لمنزلك.'
    },
    {
      icon: <BadgePercent className="w-7 h-7 text-[#8B1E2D]" />,
      title: 'عروض أسعار تفضيلية للمشاريع',
      description: 'عروض أسعار رسمية وباقات جملة للفلل والمقاولات تغطي كل مدن الخرطوم وجميع ولايات السودان بأعلى جودة.'
    },
    {
      icon: <Award className="w-7 h-7 text-[#C5A059]" />,
      title: 'خبرة عريقة في الأعمال الصحية',
      description: 'تاريخ حافل ومئات المشاريع المنجزة بنجاح في الفلل السكنية والأبراج والفنادق والمجمعات التجارية.'
    }
  ];

  return (
    <section className="py-16 bg-[#FAF5E8] relative overflow-hidden border-b border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-4 py-1.5 rounded-full mb-3">
            <Award className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>معايير التميز والاحترافية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#8B1E2D] font-['Cairo',sans-serif]">
            لماذا يفضل العملاء شُعبة حرفي للأدوات الصحية؟
          </h2>
          <p className="text-[#5E5852] text-sm sm:text-base mt-3 leading-relaxed">
            لأننا نجمع بين الحرفية اليدوية العالية، والمنتجات العالمية الأصلية، والالتزام الصارم بأعلى معايير الأمان والسلامة في كل مشروع.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 border border-[#C5A059]/25 hover:border-[#8B1E2D] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FAF5E8] group-hover:bg-[#8B1E2D]/10 flex items-center justify-center mb-4 transition">
                {point.icon}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E1B18] group-hover:text-[#8B1E2D] transition font-['Cairo',sans-serif] mb-2">
                {point.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E5852] leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
