import React, { useState } from 'react';
import { Phone, Sparkles, LayoutGrid, DollarSign, MessageSquare, Menu, X, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  onOpenOrderModal: () => void;
  onOpenAIAdvisor: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenOrderModal,
  onOpenAIAdvisor,
  onNavigateToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigateToSection('hero')}>
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-2xl tracking-tighter">
              <span className="text-cyan-400">W</span>
              <span className="text-white">eb</span>
            </div>
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              WebCrea
            </span>
            <span className="hidden sm:inline-block text-[10px] font-semibold text-purple-400 bg-purple-950/80 border border-purple-800/60 px-2 py-0.5 rounded-full mr-2">
              منصة النماذج
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button 
            onClick={() => onNavigateToSection('hero')}
            className="hover:text-cyan-400 transition-colors py-1 border-b-2 border-cyan-400 font-bold text-white"
          >
            الرئيسية
          </button>
          <button 
            onClick={() => onNavigateToSection('categories')}
            className="hover:text-cyan-400 transition-colors py-1 flex items-center gap-1.5"
          >
            <LayoutGrid className="w-4 h-4 text-purple-400" />
            مجالاتنا
          </button>
          <button 
            onClick={() => onNavigateToSection('models')}
            className="hover:text-cyan-400 transition-colors py-1"
          >
            نماذج الأعمال
          </button>
          <button 
            onClick={() => onNavigateToSection('pricing')}
            className="hover:text-cyan-400 transition-colors py-1 flex items-center gap-1.5"
          >
            <DollarSign className="w-4 h-4 text-emerald-400" />
            حاسبة الأسعار
          </button>
          <button 
            onClick={() => onNavigateToSection('contact')}
            className="hover:text-cyan-400 transition-colors py-1"
          >
            تواصل معنا
          </button>
        </nav>

        {/* Actions & Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* AI Advisor Trigger */}
          <button
            onClick={onOpenAIAdvisor}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-purple-300 hover:text-white hover:bg-purple-900/40 hover:border-purple-400 transition-all text-xs font-semibold shadow-inner"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>مساعد اختيار التيمبلات</span>
          </button>

          {/* Direct Phone/WhatsApp Icon */}
          <a
            href="https://wa.me/212600000000?text=مرحباً،%20أريد%20الاستفسار%20عن%20إنشاء%20موقع%20إلكتروني"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 flex items-center justify-center transition-all"
            title="تواصل معنا عبر الهاتف / الواتساب"
          >
            <Phone className="w-4 h-4" />
          </a>

          {/* Primary CTA */}
          <button
            onClick={onOpenOrderModal}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>اطلب موقعك الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3 font-medium text-slate-200">
            <button
              onClick={() => { onNavigateToSection('hero'); setMobileMenuOpen(false); }}
              className="text-right py-2 px-3 rounded-lg bg-slate-900/60 font-bold text-cyan-400"
            >
              الرئيسية
            </button>
            <button
              onClick={() => { onNavigateToSection('categories'); setMobileMenuOpen(false); }}
              className="text-right py-2 px-3 rounded-lg hover:bg-slate-900 flex items-center justify-between"
            >
              <span>مجالاتنا والمجالات</span>
              <LayoutGrid className="w-4 h-4 text-purple-400" />
            </button>
            <button
              onClick={() => { onNavigateToSection('models'); setMobileMenuOpen(false); }}
              className="text-right py-2 px-3 rounded-lg hover:bg-slate-900"
            >
              نماذج الأعمال (25 نموذج)
            </button>
            <button
              onClick={() => { onNavigateToSection('pricing'); setMobileMenuOpen(false); }}
              className="text-right py-2 px-3 rounded-lg hover:bg-slate-900"
            >
              حاسبة التكلفة والأسعار
            </button>
            <button
              onClick={() => { onNavigateToSection('contact'); setMobileMenuOpen(false); }}
              className="text-right py-2 px-3 rounded-lg hover:bg-slate-900"
            >
              تواصل معنا
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <button
              onClick={() => { onOpenAIAdvisor(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200 font-bold text-sm"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              مساعد اختيار التيمبلات الذكي
            </button>

            <button
              onClick={() => { onOpenOrderModal(); setMobileMenuOpen(false); }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <span>اطلب موقعك الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
