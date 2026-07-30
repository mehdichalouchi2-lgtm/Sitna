import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'عادل السبتي',
      role: 'صاحب مطعم فاخر بالمعاريف - الدار البيضاء',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      comment: 'خدمة احترافية وسريعة جداً. صاوبو لي موقع المطعم ف أقل من 3 أيام، الحجوزات د الكليان كتوصلني نيشان ف الواتساب، والزبناء عجبهم المنيو بزاف!',
      rating: 5,
      modelType: 'مطعم فاخر'
    },
    {
      name: 'د. سارة التازي',
      role: 'أخصائية طب وتجميل الأسنان - الرباط',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      comment: 'الموقع زاد من مصداقية العيادة بشكل كبير. المراجعين كيحجزو المواعد ديالهم أونلاين بكل سهولة، والألوان والديزاين كيعكس جودة الخدمة ديالنا.',
      rating: 5,
      modelType: 'عيادة أسنان'
    },
    {
      name: 'كريم البكاري',
      role: 'مدير وكالة تأجير السيارات - طنجة',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      comment: 'تبارك الله عليكم، موقع تأجير السيارات لي صاوبتو لينا زاد المبيعات والحجوزات ف المطار بنسبة 40%. الدعم الفني متواجد ديما كيساعدنا.',
      rating: 5,
      modelType: 'تأجير سيارات'
    }
  ];

  return (
    <div className="py-16 bg-slate-950 border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800/50">
            ⭐ +500 عميل راضٍ
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight">
            ماذا يقول عملاؤنا عن مواقِعنا؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            شهادات حقيقية من أصحاب مطاعم، أطباء، وشركات وثقوا ف خدماتنا لتطوير نشاطهم.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 flex flex-col justify-between hover:border-purple-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] bg-slate-950 text-purple-300 px-2 py-0.5 rounded border border-slate-800">
                    {rev.modelType}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                  <p className="text-[10px] text-slate-400">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
