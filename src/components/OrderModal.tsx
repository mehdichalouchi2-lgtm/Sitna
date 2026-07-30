import React, { useState } from 'react';
import { WebsiteModel } from '../types';
import { X, ShoppingCart, Send, Phone, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { customizationAddons } from '../data/models';

interface OrderModalProps {
  isOpen: boolean;
  selectedModel: WebsiteModel | null;
  models: WebsiteModel[];
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  selectedModel,
  models,
  onClose,
}) => {
  if (!isOpen) return null;

  const [chosenModelId, setChosenModelId] = useState<string>(
    selectedModel ? selectedModel.id : models[0]?.id || 'rest-01'
  );
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('الدار البيضاء');
  const [domainName, setDomainName] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['addon-domain', 'addon-whatsapp']);

  const currentModel = models.find((m) => m.id === chosenModelId) || selectedModel || models[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addonsPrice = selectedAddons.reduce((sum, id) => {
    const add = customizationAddons.find((a) => a.id === id);
    return sum + (add ? add.priceMAD : 0);
  }, 0);

  const totalPrice = (currentModel ? currentModel.priceMAD : 2490) + addonsPrice;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedAddonNames = selectedAddons
      .map((id) => customizationAddons.find((a) => a.id === id)?.nameAr)
      .filter(Boolean)
      .join(', ');

    const waText = `*طلب إنشاء موقع إلكتروني عبر WebCrea* 🚀
-----------------------------------
*النموذج المطلوب:* ${currentModel?.nameAr} (${currentModel?.id})
*الاسم الكامل:* ${clientName}
*رقم الهاتف:* ${phone}
*المدينة:* ${city}
*اسم النطاق المقترح:* ${domainName || 'غير محدد بعد'}
*الإضافات المختارة:* ${selectedAddonNames || 'لا يوجد'}
*المبلغ التقديري:* ${totalPrice} درهم مغربي
*ملاحظات إضافية:* ${notes || 'لا يوجد'}
-----------------------------------
يرجى التواصل معي لتأكيد تفاصيل الطلب والتنفيذ.`;

    const encodedText = encodeURIComponent(waText);
    const whatsappUrl = `https://wa.me/212600000000?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-white shadow-2xl relative my-8">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-emerald-400">
                <ShoppingCart className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-black text-white">طلب إنشاء موقعك الإلكتروني</h3>
              <p className="text-xs text-slate-400">
                املأ البيانات وسنتواصل معك فورياً عبر الواتساب لتأكيد الطلب والتسليم خلال {currentModel?.estimatedDeliveryDays || 3} أيام.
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

        {/* Order Form */}
        <form onSubmit={handleSubmitOrder} className="space-y-4">
          
          {/* Select Website Model */}
          <div>
            <label className="text-xs font-bold text-slate-200 block mb-1.5">
              اختر نموذج الموقع المطلوب:
            </label>
            <select
              value={chosenModelId}
              onChange={(e) => setChosenModelId(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nameAr} - {m.priceMAD} د.م ({m.estimatedDeliveryDays} أيام)
                </option>
              ))}
            </select>
          </div>

          {/* Client Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">الاسم الكامل *</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="أحمد التازي"
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">رقم الواتساب / الهاتف *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0612345678"
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">المدينة</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="الدار البيضاء، الرباط، طنجة..."
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">اسم النطاق المفضل (Domain)</label>
              <input
                type="text"
                value={domainName}
                onChange={(e) => setDomainName(e.target.value)}
                placeholder="مثال: mybusiness.ma"
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Addons checkboxes */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-2">الإضافات المطلوبة:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {customizationAddons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-2.5 rounded-xl border cursor-pointer text-xs flex items-center justify-between ${
                      checked ? 'bg-purple-950/60 border-purple-500/80 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="line-clamp-1">{addon.nameAr}</span>
                    <span className="font-bold text-emerald-400">+{addon.priceMAD} د.م</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-200 block mb-1.5">ملاحظات أو طلبات خاصة</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="اكتب ألوانك المفضلة، أو أي تفاصيل ترغب بتعديلها في الموقع..."
              className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Total Box */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block">المبلغ الإجمالي النهائي:</span>
              <span className="text-xl font-black text-emerald-400">{totalPrice} درهم مغربي</span>
            </div>
            <span className="text-[11px] text-purple-300 bg-purple-950 px-3 py-1 rounded-full border border-purple-800">
              تسليم في {currentModel?.estimatedDeliveryDays || 3} أيام
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>إرسال الطلب وحجزه عبر الواتساب المباشر</span>
          </button>
        </form>

      </div>
    </div>
  );
};
