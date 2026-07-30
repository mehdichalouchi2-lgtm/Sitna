import React from 'react';
import { 
  Utensils, 
  Stethoscope, 
  Building2, 
  Car, 
  ShoppingBag, 
  Dumbbell, 
  Sparkles, 
  Briefcase,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { categories } from '../data/categories';
import { CategoryId } from '../types';

interface CategoryNavProps {
  selectedCategoryId: CategoryId | 'all';
  onSelectCategory: (id: CategoryId | 'all') => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategoryId,
  onSelectCategory,
}) => {

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'Stethoscope': return <Stethoscope className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Car': return <Car className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Dumbbell': return <Dumbbell className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      default: return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <div id="categories" className="py-12 bg-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            مجالاتنا
          </h2>
          <p className="text-sm text-slate-400">
            نقدم حلول ويب احترافية مخصصة تناسب جميع المجالات لسهولة تامة في التصفح والاختيار
          </p>
        </div>

        {/* Categories Bar / Carousel Container */}
        <div className="relative">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none snap-x touch-pan-x justify-start lg:justify-center">
            
            {/* All Categories Pill */}
            <button
              onClick={() => onSelectCategory('all')}
              className={`snap-start flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-2xl font-bold text-sm transition-all border ${
                selectedCategoryId === 'all'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-400 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <Layers className="w-5 h-5" />
              <span>جميع المجالات</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${selectedCategoryId === 'all' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                25 نموذج
              </span>
            </button>

            {/* Individual Categories */}
            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`snap-start flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-2xl font-bold text-sm transition-all border ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-400 text-white shadow-lg shadow-purple-600/30 scale-105'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span className={isSelected ? 'text-white' : 'text-purple-400'}>
                    {getIcon(cat.iconName)}
                  </span>
                  <span>{cat.titleAr}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}

          </div>
        </div>

        {/* Feature Banner Bar matching image screenshot (سرعة وأداء عالي - تحسين محركات البحث - سهولة الإدارة - تصميم فريد) */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6 bg-slate-950/80 border border-slate-800 rounded-2xl">
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-800/60 flex items-center justify-center text-purple-400">
              <span className="text-lg font-bold">🚀</span>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">سرعة وأداء عالي</h4>
              <p className="text-[11px] text-slate-400">مواقع سريعة لتحسين تجربة المستخدم وزيادة المبيعات</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/60 border border-indigo-800/60 flex items-center justify-center text-indigo-400">
              <span className="text-lg font-bold">📈</span>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">تحسين محركات البحث</h4>
              <p className="text-[11px] text-slate-400">مواقعنا مهيأة للظهور في نتائج البحث الأولى على جوجل</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400">
              <span className="text-lg font-bold">⚙️</span>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">سهولة الإدارة</h4>
              <p className="text-[11px] text-slate-400">لوحة تحكم بسيطة لإدارة محتوى موقعك بنفسك بسهولة</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-pink-950/60 border border-pink-800/60 flex items-center justify-center text-pink-400">
              <span className="text-lg font-bold">🎨</span>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">تصميم فريد وعصري</h4>
              <p className="text-[11px] text-slate-400">تصاميم عصرية تعكس هويتك وتجذب عملاءك المستهدفين</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
