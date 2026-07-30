import React from 'react';
import { Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
  onOpenOrderModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToSection,
  onOpenOrderModal,
}) => {
  return (
    <footer id="contact" className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-xl">
                  <span className="text-cyan-400">W</span>
                  <span className="text-white">eb</span>
                </div>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                WebCrea
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              المنصة المغربية الأولى لاختيار وتخصيص تصاميم المواقع الإلكترونية الجاهزة والتفاعلية لجميع الأنشطة والخدمات.
            </p>
            <div className="text-xs text-slate-400 font-mono">
              Casablanca, Morocco 🇲🇦
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">روابط سريعة</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigateToSection('hero')} className="hover:text-purple-400 transition-colors">
                  الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('categories')} className="hover:text-purple-400 transition-colors">
                  مجالات النماذج (25 نموذج)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('models')} className="hover:text-purple-400 transition-colors">
                  معاينة النماذج الحية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('pricing')} className="hover:text-purple-400 transition-colors">
                  حاسبة التكلفة والأسعار
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">أبرز المجالات</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>مواقع المطاعم والمقاهي</li>
              <li>مواقع عيادات الأسنان والطب</li>
              <li>منصات العقارات والبناء</li>
              <li>مواقع تأجير ومعارض السيارات</li>
              <li>المتاجر الإلكترونية وصفحات COD</li>
            </ul>
          </div>

          {/* Col 4: Contact & Order */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white">تواصل معنا</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <a href="tel:+212600000000" className="flex items-center gap-2 hover:text-cyan-400">
                <Phone className="w-4 h-4 text-purple-400" />
                <span>+212 600 000 000</span>
              </a>
              <a href="mailto:contact@webcrea.ma" className="flex items-center gap-2 hover:text-cyan-400">
                <Mail className="w-4 h-4 text-purple-400" />
                <span>contact@webcrea.ma</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>المعاريف، الدار البيضاء - المغرب</span>
              </div>
            </div>

            <button
              onClick={onOpenOrderModal}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md"
            >
              اطلب موقعك الآن
            </button>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 WebCrea.ma - جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>مصمم بشغف لمساعدة المشروعات بالمغرب</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
