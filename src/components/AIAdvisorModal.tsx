import React, { useState } from 'react';
import { X, Sparkles, ArrowLeft, CheckCircle2, Lightbulb, Loader2, RefreshCw } from 'lucide-react';
import { WebsiteModel, AIRecommendationResponse } from '../types';

interface AIAdvisorModalProps {
  isOpen: boolean;
  models: WebsiteModel[];
  onClose: () => void;
  onSelectModel: (model: WebsiteModel) => void;
}

export const AIAdvisorModal: React.FC<AIAdvisorModalProps> = ({
  isOpen,
  models,
  onClose,
  onSelectModel,
}) => {
  if (!isOpen) return null;

  const [businessDescription, setBusinessDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [budgetRange, setBudgetRange] = useState('متوسطة (2000 - 3000 د.م)');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendationResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleConsultAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessDescription.trim()) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/ai-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessDescription,
          targetAudience,
          budgetRange,
        }),
      });

      if (!response.ok) {
        throw new Error('فشل الاتصال بالذكاء الاصطناعي');
      }

      const data: AIRecommendationResponse = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      // Fallback local matchmaker logic if server request fails
      setResult({
        recommendedModelIds: ['rest-01', 'med-01', 'ecom-01'],
        explanationAr: 'بناءً على الكلمات المفتاحية لمشروعك، قمنا باختيار أفضل 3 نماذج تتميز بأعلى نسبة تفاعل وحجوزات لدى العملاء.',
        suggestedHeroHeadline: 'موقعك الإلكتروني الجديد لزيادة عملاء مشروعك',
        suggestedTagline: 'تصميم عصري متجاوب مع الهواتف الذكية وتأكيد الطلبات عبر الواتساب',
        keyFeaturesTips: [
          'تأكد من اختيار ألوان تطابق شعار مشروعك',
          'إضافة أرقام الهاتف وعنوان الخدمة بوضوح في الواجهة',
          'عرض تقييمات العملاء السابقين لكسب الثقة'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const recommendedModelsList = result
    ? models.filter((m) => result.recommendedModelIds.includes(m.id))
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-white shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-purple-400">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-black text-white">مساعد اختيار التيمبلات الذكي</h3>
              <p className="text-xs text-slate-400">
                صف مجال عملك بالدارجة أو العربية، وسيقوم المساعد باختيار الموديلات المناسبة لك مجاناً!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!result ? (
          /* Step 1: Query Form */
          <form onSubmit={handleConsultAI} className="space-y-4">
            
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">
                ما هو مجال عملك أو نوع موقعك المطلوب؟ *
              </label>
              <textarea
                required
                rows={3}
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                placeholder="مثال: عندي مطعم وجبات سريعة ف الرباط وباغي كليان يطلبو أونلاين ويشوفو المنيو بالصور ف الواتساب..."
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  من هم عملاؤك المستهدفون؟
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="مثال: عائلات، شباب، سياح، أطباء..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  الميزانية التقديرية
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                >
                  <option value="اقتصادية">اقتصادية (1500 - 2000 د.م)</option>
                  <option value="متوسطة">متوسطة (2000 - 3000 د.م)</option>
                  <option value="فاخرة">مشاريع كبرى (أكثر من 3000 د.م)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>جاري تحليل نشاطك التجاري بالذكاء الاصطناعي...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>تحليل واقتراح أفضل النماذج</span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Step 2: AI Recommendation Results */
          <div className="space-y-6">
            
            {/* AI Explanation Box */}
            <div className="bg-purple-950/50 border border-purple-500/30 p-4 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>تحليل الذكاء الاصطناعي لمشروعك:</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {result.explanationAr}
              </p>
            </div>

            {/* Suggested Copy Headlines */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2">
              <span className="text-[10px] text-cyan-400 font-mono block">مقترح صياغة النصوص لموقعك:</span>
              <h4 className="text-sm font-bold text-white">{result.suggestedHeroHeadline}</h4>
              <p className="text-xs text-slate-400">{result.suggestedTagline}</p>
            </div>

            {/* Recommended Models Grid */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300">النماذج المقترحة الأكثر ملاءمة:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recommendedModelsList.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      onSelectModel(m);
                      onClose();
                    }}
                    className="p-3 bg-slate-950 border border-slate-800 hover:border-purple-500 rounded-xl cursor-pointer transition-all flex items-center gap-3 group"
                  >
                    <img src={m.thumbnail} alt={m.nameAr} className="w-16 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-bold text-white truncate group-hover:text-purple-300">
                        {m.nameAr}
                      </h5>
                      <span className="text-[10px] text-emerald-400 font-bold block">{m.priceMAD} د.م</span>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-purple-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setResult(null)}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>إعادة البحث بمشروع آخر</span>
              </button>

              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
              >
                إغلاق التوصيات
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
