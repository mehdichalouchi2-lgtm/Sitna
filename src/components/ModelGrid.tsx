import React, { useState } from 'react';
import { WebsiteModel, CategoryId } from '../types';
import { ModelCard } from './ModelCard';
import { Search, Filter, Sparkles, RefreshCw, LayoutGrid } from 'lucide-react';
import { categories } from '../data/categories';

interface ModelGridProps {
  models: WebsiteModel[];
  selectedCategoryId: CategoryId | 'all';
  searchQuery: string;
  onSelectCategory: (catId: CategoryId | 'all') => void;
  onSearchChange: (query: string) => void;
  onPreviewModel: (model: WebsiteModel) => void;
  onOrderModel: (model: WebsiteModel) => void;
  onOpenAIAdvisor: () => void;
}

export const ModelGrid: React.FC<ModelGridProps> = ({
  models,
  selectedCategoryId,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onPreviewModel,
  onOrderModel,
  onOpenAIAdvisor,
}) => {
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');

  // Filter models
  const filteredModels = models.filter((model) => {
    const matchesCategory = selectedCategoryId === 'all' || model.categoryId === selectedCategoryId;
    const matchesSearch =
      searchQuery.trim() === '' ||
      model.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.nameFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.taglineAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Sort models
  const sortedModels = [...filteredModels].sort((a, b) => {
    if (sortBy === 'price-asc') return a.priceMAD - b.priceMAD;
    if (sortBy === 'price-desc') return b.priceMAD - a.priceMAD;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount; // popular default
  });

  const selectedCategoryObj = categories.find((c) => c.id === selectedCategoryId);

  return (
    <div id="models-section" className="py-16 bg-slate-950 text-white min-h-[600px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title matching WebCrea design */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-400 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/50">
              <Sparkles className="w-3.5 h-3.5" />
              <span>معرض الموديلات والتيمبلات المباشرة</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight">
              أعمالنا ونماذج المواقع المتاحة
            </h2>
            <p className="text-sm text-slate-400 max-w-xl">
              تصفح نماذج من مواقِع قمنا بتصميمها لعملائنا في مختلف المجالات، يمكنك القيام بزيارة حية للصفحة الرئيسية لكل موقع.
            </p>
          </div>

          <button
            onClick={onOpenAIAdvisor}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30"
          >
            <Sparkles className="w-4 h-4" />
            <span>مساعد اختيار الموقع المناسب لمجالك</span>
          </button>
        </div>

        {/* Search, Filter & Sort Controls Toolbar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Quick Search Input */}
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="تصفية النماذج بالكلمات المفتاحية..."
              className="w-full pl-3 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Category Tabs summary or current view */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto py-1 text-xs">
            <span className="text-slate-400 font-medium whitespace-nowrap">عرض:</span>
            <span className="bg-slate-800 text-purple-300 font-bold px-3 py-1 rounded-lg whitespace-nowrap">
              {selectedCategoryId === 'all' ? 'جميع المجالات' : selectedCategoryObj?.titleAr}
            </span>
            <span className="text-slate-500 font-mono">
              ({sortedModels.length} من {models.length} نموذج)
            </span>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="popular">الأكثر طلبًا وتقييمًا</option>
              <option value="rating">الأعلى تقييماً ⭐</option>
              <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
              <option value="price-desc">السعر: من الأعلى إلى الأقل</option>
            </select>
          </div>

        </div>

        {/* Model Cards Grid */}
        {sortedModels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {sortedModels.map((model) => (
              <ModelCard
                key={model.id}
                model={model}
                onPreview={onPreviewModel}
                onOrder={onOrderModel}
              />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">لم نجد نموذجًا يطابق نتائج البحث</h3>
            <p className="text-xs text-slate-400">
              جرب تغيير الكلمات المفتاحية أو اختر تصفح جميع المجالات لرؤية كافة النماذج الـ 25 المتاحة.
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>إعادة ضبط الفلاتر</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
