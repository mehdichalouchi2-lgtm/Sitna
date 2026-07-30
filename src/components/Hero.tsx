import React, { useState } from 'react';
import { Search, ChevronDown, ShieldCheck, Smartphone, Headphones, CheckCircle2, ArrowLeft, Play, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { CategoryId } from '../types';

interface HeroProps {
  onSearch: (query: string, categoryId?: CategoryId) => void;
  onOpenOrderModal: () => void;
  onOpenAIAdvisor: () => void;
  onSelectCategory: (catId: CategoryId) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSearch,
  onOpenOrderModal,
  onOpenAIAdvisor,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleStartSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategory !== 'all') {
      onSelectCategory(selectedCategory as CategoryId);
    }
    onSearch(searchQuery, selectedCategory !== 'all' ? (selectedCategory as CategoryId) : undefined);
    // Scroll to models section
    const el = document.getElementById('models-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="hero" className="relative overflow-hidden bg-slate-950 text-white pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-slate-800/80">
      
      {/* Background Neon Lights & Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] opacity-70"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
        
        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Controls (Arabic Right-Aligned in RTL) */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-right">
            
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-semibold shadow-inner">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>منصة تصاميم المواقع الإلكترونية المباشرة بالمغرب</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black tracking-tight leading-[1.25] text-white">
              نصنع لك موقعًا احترافيًا <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
                لمجالك... بطريقتك
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              نصمم مواقع عصريّة، سريعة وآمنة تناسب جميع المجالات وتساعدك على التميز وزيادة عملاءك ومبيعاتك بكل سهولة وبدون تعقيد.
            </p>

            {/* Trust Badges Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-300 pt-2">
              <div className="flex items-center gap-2 bg-slate-900/70 border border-slate-800 px-3 py-2 rounded-lg">
                <Headphones className="w-4 h-4 text-cyan-400" />
                <span>دعم فني 24/7</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/70 border border-slate-800 px-3 py-2 rounded-lg">
                <Smartphone className="w-4 h-4 text-purple-400" />
                <span>متجاوب مع جميع الأجهزة</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/70 border border-slate-800 px-3 py-2 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>آمن وسريع</span>
              </div>
            </div>

            {/* Search & Domain Filter Bar Card */}
            <form onSubmit={handleStartSearch} className="bg-slate-900/90 backdrop-blur-xl p-2.5 rounded-2xl border border-slate-700/80 shadow-2xl shadow-purple-950/50 space-y-2 sm:space-y-0 sm:flex sm:items-center gap-2">
              
              {/* Keyword Search Input */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن مجال موقعك (مثال: مطعم، أسنان، سيارات...)"
                  className="w-full pl-3 pr-11 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Category Select Dropdown */}
              <div className="relative sm:w-48">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm appearance-none focus:outline-none focus:border-purple-500 cursor-pointer pr-4 pl-8"
                >
                  <option value="all">اختر التصميم المفضل</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.titleAr} ({cat.count})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Start Button */}
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-600/40 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>ابدأ الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>

            {/* Trust Bottom Note */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-medium text-slate-400 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>أكثر من +500 عميل راضٍ على جودة خدماتنا وسرعة التنفيذ</span>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenAIAdvisor}
                className="px-5 py-2.5 rounded-xl bg-slate-900 border border-purple-500/40 hover:bg-purple-950/60 text-purple-200 font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>جرب مساعد الذكاء الاصطناعي لاختيار النموذج</span>
              </button>

              <button
                type="button"
                onClick={onOpenOrderModal}
                className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm"
              >
                طلب استشارة مجانية
              </button>
            </div>
          </div>

          {/* Right Column: Multi-Device Showcase Graphics Mockup (Laptop + Mobile + Tablet) */}
          <div className="lg:col-span-6 relative flex justify-center items-center mt-6 lg:mt-0">
            
            {/* Ambient Background Aura */}
            <div className="absolute w-[90%] h-[90%] bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 rounded-3xl blur-2xl transform rotate-3"></div>

            {/* Device Composition Group */}
            <div className="relative w-full max-w-lg lg:max-w-xl">
              
              {/* Laptop Frame (Main Center Device) */}
              <div className="relative bg-slate-900 rounded-2xl p-2.5 border border-slate-700 shadow-2xl shadow-slate-950 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Screen bezel */}
                <div className="relative aspect-[16/10] bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                  {/* Browser Header Bar */}
                  <div className="h-6 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                      https://webcrea.ma/demo-luxury-restaurant
                    </div>
                    <div className="w-4"></div>
                  </div>

                  {/* Laptop Mockup Image */}
                  <img
                    src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
                    alt="Luxury Restaurant Website Model"
                    className="w-full h-full object-cover"
                  />

                  {/* Live Interactive Overlay Badge */}
                  <div className="absolute bottom-4 right-4 bg-slate-950/90 backdrop-blur-md border border-purple-500/40 px-3.5 py-2 rounded-xl text-right shadow-lg">
                    <p className="text-[11px] font-bold text-white">مطعم فاخر ... تجربة طعام لا تُنسى</p>
                    <p className="text-[9px] text-purple-300 font-medium">نموذج حي جاهز للتعديل خلال 48 ساعة</p>
                  </div>
                </div>
                {/* Laptop Base Stand Notch */}
                <div className="w-24 h-1.5 bg-slate-800 mx-auto mt-1 rounded-b-md"></div>
              </div>

              {/* Mobile Phone Device (Floating Right Front) */}
              <div className="absolute -bottom-6 -left-4 sm:left-2 w-36 sm:w-44 bg-slate-900 rounded-[28px] p-2 border-2 border-slate-700 shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-300 z-20">
                <div className="relative aspect-[9/18] bg-slate-950 rounded-[22px] overflow-hidden border border-slate-800">
                  {/* Speaker Notch */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-slate-900 rounded-full z-10"></div>
                  <img
                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=500&q=80"
                    alt="Dental Medical Mobile Model"
                    className="w-full h-full object-cover pt-4"
                  />
                  <div className="absolute top-8 inset-x-2 bg-slate-950/80 backdrop-blur-md p-1.5 rounded-lg border border-cyan-500/30 text-center">
                    <p className="text-[10px] font-bold text-cyan-300">SmileCare Dental</p>
                    <p className="text-[8px] text-slate-300">احجز موعدك أفضل الأسعار</p>
                  </div>
                </div>
              </div>

              {/* Tablet/Secondary Device (Floating Top Left/Back) */}
              <div className="absolute -top-6 -right-4 sm:-right-6 w-44 sm:w-56 bg-slate-900 rounded-2xl p-2 border border-slate-700 shadow-xl transform -rotate-6 hover:-rotate-3 transition-transform duration-300 z-0 opacity-90 sm:opacity-100">
                <div className="relative aspect-[4/3] bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80"
                    alt="Car Rental Tablet Model"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 inset-x-2 bg-slate-950/80 p-1.5 rounded text-right">
                    <span className="text-[9px] font-bold text-emerald-400 block">AutoDrive Car Rental</span>
                    <span className="text-[8px] text-slate-300">حجز أونلاين تسليم المطار</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
