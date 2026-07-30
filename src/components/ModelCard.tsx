import React from 'react';
import { WebsiteModel } from '../types';
import { Eye, ShoppingCart, Star, Clock, Check, Sparkles, ExternalLink } from 'lucide-react';
import { categories } from '../data/categories';

interface ModelCardProps {
  model: WebsiteModel;
  onPreview: (model: WebsiteModel) => void;
  onOrder: (model: WebsiteModel) => void;
}

export const ModelCard: React.FC<ModelCardProps> = ({
  model,
  onPreview,
  onOrder,
}) => {
  const category = categories.find((c) => c.id === model.categoryId);

  return (
    <div className="group bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-950/40 flex flex-col h-full">
      
      {/* Card Header Screen Preview Mockup */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Fake Browser Toolbar */}
        <div className="h-6 bg-slate-950/90 border-b border-slate-800 px-3 flex items-center justify-between z-10 relative">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/80"></span>
            <span className="w-2 h-2 rounded-full bg-amber-500/80"></span>
            <span className="w-2 h-2 rounded-full bg-emerald-500/80"></span>
          </div>
          <span className="text-[9px] font-mono text-slate-500 truncate max-w-[150px]">
            {model.nameFr.toLowerCase().replace(/\s+/g, '-')}.ma
          </span>
          <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/80 border border-emerald-800 px-1.5 py-0.2 rounded">
            LIVE
          </span>
        </div>

        {/* Thumbnail Image */}
        <img
          src={model.thumbnail}
          alt={model.nameAr}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>

        {/* Badges */}
        <div className="absolute top-8 right-3 flex flex-wrap gap-2 z-10">
          {model.badge && (
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {model.badge}
            </span>
          )}
          {category && (
            <span className="bg-slate-950/80 backdrop-blur-md text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full">
              {category.titleAr}
            </span>
          )}
        </div>

        {/* Quick Visit Home Page Overlay Button on Hover */}
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 gap-3 z-20">
          <button
            onClick={() => onPreview(model)}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          >
            <Eye className="w-4 h-4" />
            <span>معاينة الصفحة الرئيسية</span>
          </button>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Rating & Review */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{model.rating}</span>
              <span className="text-slate-500 font-normal">({model.reviewsCount} تقييم)</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 text-[11px]">
              <Clock className="w-3 h-3 text-cyan-400" />
              <span>تسليم في {model.estimatedDeliveryDays} أيام</span>
            </div>
          </div>

          {/* Model Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
            {model.nameAr}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {model.taglineAr}
          </p>

          {/* Features Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {model.features.slice(0, 3).map((feat, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md"
              >
                <Check className="w-2.5 h-2.5 text-emerald-400" />
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Footer Actions */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          
          {/* Price */}
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">سعر الموقع كاملاً</span>
            <span className="text-xl font-black text-emerald-400">
              {model.priceMAD} <span className="text-xs font-bold text-slate-300">د.م</span>
            </span>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPreview(model)}
              className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
              title="معاينة الصفحة الرئيسية المباشرة"
            >
              <Eye className="w-4 h-4 text-purple-400" />
            </button>

            <button
              onClick={() => onOrder(model)}
              className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>اطلب هذا الموقع</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
