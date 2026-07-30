import React, { useState } from 'react';
import { customizationAddons } from '../data/models';
import { Check, DollarSign, Sparkles, MessageSquare, ArrowLeft } from 'lucide-react';

interface PricingCalculatorProps {
  onOpenOrderModal: (customAddons?: string[]) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  onOpenOrderModal,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'standard' | 'business' | 'custom'>('standard');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['addon-domain', 'addon-whatsapp']);

  const basePrices = {
    standard: 1990,
    business: 2690,
    custom: 3490,
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = customizationAddons.find((a) => a.id === id);
    return sum + (addon ? addon.priceMAD : 0);
  }, 0);

  const totalPrice = basePrices[selectedPlan] + addonsTotal;

  return (
    <div id="pricing" className="py-16 bg-slate-900 text-white border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/50">
            <DollarSign className="w-3.5 h-3.5" />
            <span>حاسبة أسعار وتكلفة الموقع الشفافة</span>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">
            احسب تكلفة موقعك بنفسك بدقة وبدون مصاريف خفية
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            اختر الباقة الأساسية وأضف الإضافات التي يحتاجها نشاطك التجاري لمعرفة الميزانية الإجمالية بالدرهم المغربي.
          </p>
        </div>

        {/* Pricing Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Base Plan Selection */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
              1. اختر نوع الباقة الأساسية:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Standard */}
              <div
                onClick={() => setSelectedPlan('standard')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  selectedPlan === 'standard'
                    ? 'bg-purple-950/60 border-purple-500 ring-2 ring-purple-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm text-white">باقة الانطلاق</h4>
                  {selectedPlan === 'standard' && <Check className="w-4 h-4 text-purple-400" />}
                </div>
                <p className="text-[11px] text-slate-400 mb-4">مناسبة للمهن الحرة، الخدمات الصغرى والصفحات الواحدة.</p>
                <span className="text-xl font-black text-emerald-400">1,990 د.م</span>
              </div>

              {/* Business */}
              <div
                onClick={() => setSelectedPlan('business')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all relative ${
                  selectedPlan === 'business'
                    ? 'bg-purple-950/60 border-purple-500 ring-2 ring-purple-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="absolute -top-2.5 right-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full">
                  الأكثر مبيعاً
                </span>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm text-white">باقة الأعمال</h4>
                  {selectedPlan === 'business' && <Check className="w-4 h-4 text-purple-400" />}
                </div>
                <p className="text-[11px] text-slate-400 mb-4">للمطاعم، العيادات، والمتاجر الإلكترونية مع حجز أونلاين.</p>
                <span className="text-xl font-black text-emerald-400">2,690 د.م</span>
              </div>

              {/* Custom */}
              <div
                onClick={() => setSelectedPlan('custom')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  selectedPlan === 'custom'
                    ? 'bg-purple-950/60 border-purple-500 ring-2 ring-purple-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm text-white">باقة متكاملة</h4>
                  {selectedPlan === 'custom' && <Check className="w-4 h-4 text-purple-400" />}
                </div>
                <p className="text-[11px] text-slate-400 mb-4">للوكالات الكبرى، منصات العقارات وتأجير السيارات.</p>
                <span className="text-xl font-black text-emerald-400">3,490 د.م</span>
              </div>

            </div>

            {/* Addons Selection */}
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider pt-4">
              2. الإضافات والخدمات المكملة (حسب الاختيار):
            </h3>

            <div className="space-y-3">
              {customizationAddons.map((addon) => {
                const isChecked = selectedAddonIds.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                      isChecked
                        ? 'bg-slate-950 border-purple-500/60'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded mt-0.5 flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-purple-600 text-white' : 'border border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white flex items-center gap-2">
                          <span>{addon.nameAr}</span>
                          {addon.recommended && (
                            <span className="text-[9px] bg-amber-950 text-amber-300 border border-amber-800 px-1.5 py-0.2 rounded">
                              موصى به
                            </span>
                          )}
                        </h4>
                        <p className="text-[11px] text-slate-400">{addon.descriptionAr}</p>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-emerald-400 whitespace-nowrap">
                      +{addon.priceMAD} د.م
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Price Summary Card */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 sticky top-28 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-bold text-purple-400 block mb-1">الملخص الإجمالي للتكلفة</span>
              <h3 className="text-2xl font-black text-white">تفاصيل الطلبية المخصصة</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>سعر الباقة المختارة ({selectedPlan}):</span>
                <span className="font-bold text-white">{basePrices[selectedPlan]} د.م</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>مجموع الإضافات المختارة ({selectedAddonIds.length}):</span>
                <span className="font-bold text-white">+{addonsTotal} د.م</span>
              </div>

              <div className="flex justify-between text-slate-300 pt-2 border-t border-slate-800">
                <span>مدة الاستضافة والدعم الفني:</span>
                <span className="font-bold text-emerald-400">سنة كاملة مجاناً</span>
              </div>
            </div>

            {/* Total Price Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950 to-indigo-950 border border-purple-800/80 text-center space-y-1">
              <span className="text-[11px] text-purple-300 block font-semibold">المبلغ النهائي التقديري</span>
              <div className="text-3xl font-black text-emerald-400">
                {totalPrice} <span className="text-sm font-bold text-slate-200">درهم مغربي</span>
              </div>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={() => onOpenOrderModal(selectedAddonIds)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2"
            >
              <span>تأكيد وطلب هذا العرض الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
              <span>✓ الدفع بعد تسليم ومعاينة الموقع النهائي</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
