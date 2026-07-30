import React, { useState } from 'react';
import { WebsiteModel } from '../types';
import { 
  X, Laptop, Smartphone, Tablet, Palette, ShoppingCart, Phone, 
  CheckCircle2, Star, Calendar, MapPin, Clock, Play, Search, 
  Send, Users, Utensils, MessageSquare, Award, AlertCircle, Plus
} from 'lucide-react';

interface LiveModelPreviewModalProps {
  model: WebsiteModel | null;
  onClose: () => void;
  onOrder: (model: WebsiteModel) => void;
}

export const LiveModelPreviewModal: React.FC<LiveModelPreviewModalProps> = ({
  model,
  onClose,
  onOrder,
}) => {
  if (!model) return null;

  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeThemeColor, setActiveThemeColor] = useState<string>(model.colorPalette.primary);
  
  // Interactive Live State inside preview
  const [activeSubTab, setActiveSubTab] = useState<'home' | 'menu' | 'booking' | 'contact'>('home');
  const [cartItems, setCartItems] = useState<Array<{ title: string; price: string; count: number }>>([]);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Reservation form state
  const [resDate, setResDate] = useState('2026-08-01');
  const [resTime, setResTime] = useState('20:00');
  const [resGuests, setResGuests] = useState('2');
  const [resName, setResName] = useState('');
  const [resSubmitted, setResSubmitted] = useState(false);

  // Postcode delivery checker state
  const [deliveryCode, setDeliveryCode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState<'idle' | 'success' | 'fail'>('idle');

  const addToCart = (title: string, price: string = '0 د.م') => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.title === title);
      if (existing) {
        return prev.map((i) => (i.title === title ? { ...i, count: i.count + 1 } : i));
      }
      return [...prev, { title, price, count: 1 }];
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResSubmitted(true);
    setTimeout(() => {
      setResSubmitted(false);
    }, 4500);
  };

  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (deliveryCode.trim().length > 0) {
      setDeliveryStatus('success');
    } else {
      setDeliveryStatus('fail');
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.count, 0);

  const getContainerWidth = () => {
    if (deviceMode === 'mobile') return 'max-w-[375px]';
    if (deviceMode === 'tablet') return 'max-w-[768px]';
    return 'max-w-full';
  };

  const variant = model.layoutVariant || 'standard';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between animate-in fade-in duration-200">
      
      {/* Top Controls Toolbar Bar */}
      <div className="h-16 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between text-white z-30 shrink-0">
        
        {/* Model Title & Details */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-950 border border-purple-800 flex items-center justify-center font-bold text-purple-400">
            👁️
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>{model.nameAr}</span>
              <span className="text-[10px] bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-800 font-mono">
                {variant}
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              السعر: {model.priceMAD} د.م | التسليم في {model.estimatedDeliveryDays} أيام
            </p>
          </div>
        </div>

        {/* Center Controls: Device Switcher & Color Customizer */}
        <div className="hidden md:flex items-center gap-6">
          
          {/* Device Switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                deviceMode === 'desktop' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Laptop className="w-4 h-4" />
              <span>كمبيوتر</span>
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                deviceMode === 'tablet' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
              <span>تابلت</span>
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                deviceMode === 'mobile' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>هاتف</span>
            </button>
          </div>

          {/* Color Palette Tester */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <Palette className="w-4 h-4 text-purple-400" />
            <span className="text-slate-400 text-[11px]">جرب لون الثيم:</span>
            <div className="flex items-center gap-1.5">
              {[model.colorPalette.primary, '#D97706', '#3F4E38', '#EA580C', '#16A34A', '#2563EB', '#DB2777'].map((c, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThemeColor(c)}
                  className={`w-4 h-4 rounded-full border border-white/20 transition-transform ${
                    activeThemeColor === c ? 'scale-125 ring-2 ring-purple-400' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                ></button>
              ))}
            </div>
          </div>

          {/* Live Cart Counter */}
          {totalCartCount > 0 && (
            <div className="flex items-center gap-1.5 bg-emerald-950 text-emerald-300 px-3 py-1.5 rounded-xl border border-emerald-800 text-xs font-bold animate-pulse">
              <ShoppingCart className="w-3.5 h-3.5 text-emerald-400" />
              <span>السلة التجريبية: {totalCartCount} عناصر</span>
            </div>
          )}

        </div>

        {/* Right Action & Close Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOrder(model)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>اطلب هذا التصميم</span>
          </button>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-900/50 hover:text-rose-400 text-slate-300 flex items-center justify-center transition-colors border border-slate-700"
            title="إغلاق المعاينة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Main Preview Container Viewport */}
      <div className="flex-1 overflow-y-auto bg-slate-950 p-2 sm:p-6 flex justify-center items-start">
        
        {/* Rendered Live Website Frame Container */}
        <div
          className={`w-full ${getContainerWidth()} bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl transition-all duration-300 min-h-[85vh] text-slate-100 flex flex-col my-auto`}
          style={{ fontFamily: 'sans-serif' }}
        >

          {/* ========================================================= */}
          {/* VARIANT 1: DARK LUXURY (Fête De La Style) */}
          {/* ========================================================= */}
          {variant === 'dark-luxury' && (
            <div className="bg-[#0B0F19] text-white flex-1 flex flex-col">
              
              {/* Luxury Top Header Nav */}
              <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
                <div className="font-serif text-xl tracking-widest uppercase font-black text-amber-200">
                  Fête De La
                </div>

                <nav className="hidden md:flex items-center gap-8 text-xs tracking-wider uppercase font-medium text-slate-300">
                  <button onClick={() => setActiveSubTab('home')} className={`hover:text-amber-300 ${activeSubTab === 'home' ? 'text-amber-400 font-bold' : ''}`}>About</button>
                  <button onClick={() => setActiveSubTab('menu')} className={`hover:text-amber-300 ${activeSubTab === 'menu' ? 'text-amber-400 font-bold' : ''}`}>Menu</button>
                  <button onClick={() => setActiveSubTab('booking')} className={`hover:text-amber-300 ${activeSubTab === 'booking' ? 'text-amber-400 font-bold' : ''}`}>VIP Booking</button>
                  <button onClick={() => setActiveSubTab('contact')} className={`hover:text-amber-300 ${activeSubTab === 'contact' ? 'text-amber-400 font-bold' : ''}`}>Contacts</button>
                </nav>

                <a
                  href={`tel:${model.demoContent.phoneNumber}`}
                  className="text-xs font-mono text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-full hover:bg-amber-950"
                >
                  {model.demoContent.phoneNumber}
                </a>
              </header>

              {/* Split Dark Hero Section */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px] border-b border-slate-800/80">
                <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <p className="text-xs tracking-widest text-slate-400 uppercase">
                    We are always glad to welcome VIP clients
                  </p>
                  
                  <h1 className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                    YOUR LUXURY <br />
                    <span className="text-amber-300 italic">RESTAURANT</span> <br />
                    FETE DE LA
                  </h1>

                  <div className="flex items-center gap-4 pt-2">
                    <button
                      onClick={() => setActiveSubTab('booking')}
                      className="px-6 py-3 rounded-full text-slate-950 font-bold text-xs tracking-wider uppercase transition-transform hover:scale-105"
                      style={{ backgroundColor: activeThemeColor }}
                    >
                      Book VIP Table
                    </button>

                    <button
                      onClick={() => setVideoModalOpen(true)}
                      className="flex items-center gap-2 text-xs text-slate-300 hover:text-white font-medium"
                    >
                      <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center bg-slate-900/80">
                        <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
                      </div>
                      <span>Atmosphere Video Tour</span>
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 bg-slate-950 relative overflow-hidden flex items-center justify-center border-t md:border-t-0 md:border-l border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
                    alt="Luxury Interior"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent"></div>
                  <span className="absolute bottom-4 left-4 text-[11px] text-amber-300 font-serif italic">
                    Exclusive Chandeliers & Calm Atmosphere
                  </span>
                </div>
              </div>

              {/* Menu & Booking Views */}
              <div className="p-6 md:p-10 space-y-8 flex-1">
                {activeSubTab === 'home' || activeSubTab === 'menu' ? (
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Exclusive Culinary Experience</span>
                      <h2 className="font-serif text-2xl font-bold text-white">VIP Tasting Menu</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {model.demoContent.sections[0]?.items?.map((dish, i) => (
                        <div key={i} className="bg-slate-950 border border-slate-800/80 p-4 rounded-2xl flex gap-4 items-center hover:border-amber-500/50 transition-all">
                          <img src={dish.image} alt={dish.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                          <div className="flex-1 space-y-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-serif font-bold text-sm text-amber-200">{dish.title}</h4>
                              <span className="text-xs font-bold text-amber-400">{dish.price}</span>
                            </div>
                            <p className="text-[11px] text-slate-400">{dish.desc}</p>
                            <button
                              onClick={() => addToCart(dish.title, dish.price)}
                              className="text-[10px] text-amber-300 underline hover:text-white pt-1 block"
                            >
                              + أضف لطلب الحجز
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {activeSubTab === 'booking' && (
                  <div className="max-w-md mx-auto bg-slate-950 border border-amber-500/30 p-6 rounded-3xl space-y-4">
                    <h3 className="font-serif text-lg font-bold text-amber-300 text-center">حجز طاولة VIP خاصة</h3>
                    {resSubmitted ? (
                      <div className="bg-amber-950/60 border border-amber-500/40 p-4 rounded-2xl text-center space-y-2">
                        <CheckCircle2 className="w-8 h-8 text-amber-400 mx-auto animate-bounce" />
                        <h4 className="font-bold text-sm text-amber-200">تم حجز طاولتك الفاخرة بنجاح!</h4>
                        <p className="text-xs text-slate-300">سنتصل بك لتأكيد طلبات التذوق والديكور الخاص.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
                        <div>
                          <label className="text-slate-400 block mb-1">الاسم الكامل</label>
                          <input
                            required
                            type="text"
                            value={resName}
                            onChange={(e) => setResName(e.target.value)}
                            placeholder="السيد/السيدة..."
                            className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-slate-400 block mb-1">التاريخ</label>
                            <input
                              type="date"
                              value={resDate}
                              onChange={(e) => setResDate(e.target.value)}
                              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">عدد الضيوف</label>
                            <select
                              value={resGuests}
                              onChange={(e) => setResGuests(e.target.value)}
                              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                            >
                              <option value="2">شخصين (VIP Table)</option>
                              <option value="4">4 أشخاص</option>
                              <option value="6">6 أشخاص (صالون مغلق)</option>
                            </select>
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-slate-950 shadow-lg"
                          style={{ backgroundColor: activeThemeColor }}
                        >
                          تأكيد حجز الطاولة
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}


          {/* ========================================================= */}
          {/* VARIANT 2: CLASSIC BISTRO (LUMIÈRE Kitchen & Wine Style) */}
          {/* ========================================================= */}
          {variant === 'classic-bistro' && (
            <div className="bg-[#2D3A29] text-[#F9F6F0] flex-1 flex flex-col font-serif">
              
              {/* Sage Header Nav */}
              <header className="border-b border-[#3F4E38] px-6 py-4 flex items-center justify-between text-xs tracking-wider uppercase">
                <div className="flex gap-4">
                  <button onClick={() => setActiveSubTab('home')} className="hover:text-[#C5A059]">HOME</button>
                  <button onClick={() => setActiveSubTab('menu')} className="hover:text-[#C5A059]">MENU</button>
                  <button onClick={() => setActiveSubTab('booking')} className="hover:text-[#C5A059]">RESERVATIONS</button>
                </div>

                <div className="text-xl font-bold tracking-widest text-[#C5A059] text-center">
                  L U M I È R E
                  <span className="block text-[9px] font-sans text-slate-300 font-normal">KITCHEN & WINE</span>
                </div>

                <div className="flex gap-4">
                  <span>GALLERY</span>
                  <span>CONTACT</span>
                </div>
              </header>

              {/* Hero Banner */}
              <div className="relative py-16 px-6 text-center space-y-4 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${model.desktopPreviewImage})` }}>
                <div className="absolute inset-0 bg-[#1C2419]/80"></div>
                <div className="relative z-10 max-w-xl mx-auto space-y-3">
                  <h1 className="text-3xl sm:text-5xl font-black text-[#F9F6F0] tracking-tight">
                    SAVOR the MOMENT
                  </h1>
                  <p className="text-xs text-[#C5A059] font-sans leading-relaxed">
                    A seasonal menu inspired by locally sourced ingredients, thoughtfully prepared and beautifully served.
                  </p>
                  <button
                    onClick={() => setActiveSubTab('menu')}
                    className="px-6 py-2.5 rounded text-xs font-sans font-bold bg-[#3F4E38] text-[#F9F6F0] hover:bg-[#C5A059] hover:text-[#1C2419] transition-colors border border-[#C5A059]/40"
                  >
                    EXPLORE OUR MENU
                  </button>
                </div>
              </div>

              {/* Instant Reservation Toolbar Bar Under Hero */}
              <div className="bg-[#1C2419] border-y border-[#3F4E38] p-4 px-6 font-sans">
                <form onSubmit={handleBookingSubmit} className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-3 items-center text-xs">
                  <div className="flex items-center gap-2 bg-[#2D3A29] px-3 py-2 rounded border border-[#3F4E38]">
                    <Calendar className="w-4 h-4 text-[#C5A059]" />
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="bg-transparent text-[#F9F6F0] focus:outline-none w-full"
                    />
                  </div>

                  <div className="flex items-center gap-2 bg-[#2D3A29] px-3 py-2 rounded border border-[#3F4E38]">
                    <Clock className="w-4 h-4 text-[#C5A059]" />
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="bg-transparent text-[#F9F6F0] focus:outline-none w-full"
                    >
                      <option value="19:00" className="bg-[#1C2419]">07:00 PM</option>
                      <option value="20:00" className="bg-[#1C2419]">08:00 PM</option>
                      <option value="21:00" className="bg-[#1C2419]">09:00 PM</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 bg-[#2D3A29] px-3 py-2 rounded border border-[#3F4E38]">
                    <Users className="w-4 h-4 text-[#C5A059]" />
                    <select
                      value={resGuests}
                      onChange={(e) => setResGuests(e.target.value)}
                      className="bg-transparent text-[#F9F6F0] focus:outline-none w-full"
                    >
                      <option value="2" className="bg-[#1C2419]">2 Guests</option>
                      <option value="4" className="bg-[#1C2419]">4 Guests</option>
                      <option value="6" className="bg-[#1C2419]">6 Guests</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-4 rounded font-bold uppercase tracking-wider text-[#1C2419] hover:bg-white transition-colors"
                    style={{ backgroundColor: activeThemeColor }}
                  >
                    BOOK A TABLE
                  </button>
                </form>

                {resSubmitted && (
                  <div className="text-center text-xs text-emerald-300 pt-2 font-sans font-bold">
                    ✓ Your table reservation has been confirmed for {resDate} at {resTime}!
                  </div>
                )}
              </div>

              {/* Cream Culinary Highlights Section */}
              <div className="bg-[#F9F6F0] text-[#1C2419] p-8 md:p-12 flex-1 font-sans">
                <div className="max-w-4xl mx-auto space-y-6">
                  <div className="text-center space-y-1">
                    <span className="text-[10px] tracking-widest uppercase text-[#8C733E] font-bold">MENU PREVIEW</span>
                    <h2 className="font-serif text-2xl font-bold text-[#1C2419]">CULINARY HIGHLIGHTS</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {model.demoContent.sections[0]?.items?.map((dish, i) => (
                      <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-[#E2DDD5] space-y-3 text-center group">
                        <img src={dish.image} alt={dish.title} className="w-full h-36 object-cover rounded-lg group-hover:scale-105 transition-transform" />
                        <h4 className="font-serif font-bold text-sm text-[#1C2419]">{dish.title}</h4>
                        <p className="text-[11px] text-slate-500 line-clamp-2">{dish.desc}</p>
                        <div className="text-xs font-black text-[#8C733E] pt-1">{dish.price}</div>
                        <button
                          onClick={() => addToCart(dish.title, dish.price)}
                          className="w-full py-1.5 rounded bg-[#2D3A29] text-white text-[11px] font-bold hover:bg-[#C5A059]"
                        >
                          أضف لطلبية المائدة
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* ========================================================= */}
          {/* VARIANT 3: WARM BRASSERIE (L'Artisan Bistro & Grill Style) */}
          {/* ========================================================= */}
          {variant === 'warm-brasserie' && (
            <div className="bg-[#0C0A09] text-white flex-1 flex flex-col relative">
              
              {/* Interior Background Backdrop */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
                style={{ backgroundImage: `url(${model.desktopPreviewImage})` }}
              ></div>

              <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-10 space-y-8">
                
                <header className="flex items-center justify-between border-b border-orange-950 pb-4">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-6 h-6 text-orange-500" />
                    <span className="font-black text-xl text-white">L'Artisan Bistro</span>
                  </div>
                  <span className="bg-orange-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                    Création de site internet
                  </span>
                </header>

                <div className="max-w-2xl space-y-4">
                  <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                    Créer un site internet <br />
                    <span className="text-orange-500">de restaurant & grill</span>
                  </h1>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    مطعم ومشاوي بروايح الخشب والبهارات المحلية ف قلب طنجة العالية.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setActiveSubTab('booking')}
                      className="px-6 py-3 rounded-xl font-bold text-xs text-white shadow-xl bg-orange-600 hover:bg-orange-500 flex items-center gap-2"
                    >
                      <span>حجز طاولة أو طلب أونلاين</span>
                    </button>

                    <a
                      href={`https://wa.me/212600000000?text=حجز%20طاولة%20في%20L'Artisan`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-orange-500 text-xs text-white font-bold flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      <span>واتساب مباشر</span>
                    </a>
                  </div>
                </div>

                {/* Chalkboard Specials Section */}
                <div className="bg-slate-950/90 border border-orange-500/40 p-6 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-orange-400 border-b border-orange-950 pb-2">
                    🔥 أطباق اليوم على الفحم (Chalkboard Specials)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {model.demoContent.sections[0]?.items?.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-center bg-slate-900 p-3 rounded-xl border border-slate-800">
                        <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-white">{item.title}</h4>
                          <p className="text-[10px] text-slate-400">{item.desc}</p>
                          <span className="text-xs font-bold text-orange-400">{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ========================================================= */}
          {/* VARIANT 4: DELIVERY & FAST FOOD (Noiya Kitchen Style) */}
          {/* ========================================================= */}
          {variant === 'delivery-fastfood' && (
            <div className="bg-[#18181B] text-white flex-1 flex flex-col font-sans">
              
              {/* Top Banner Notice */}
              <div className="bg-green-700 text-white text-[11px] font-bold px-4 py-1.5 flex justify-between items-center">
                <span>⚡ ORDER ONLINE NOW - FAST DELIVERY WITHIN 30 MIN</span>
                <span>📞 Call: {model.demoContent.phoneNumber}</span>
              </div>

              {/* Fast Food Header */}
              <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center font-black text-white text-base">
                    N
                  </div>
                  <div>
                    <span className="font-black text-lg text-white block leading-none">NOIYA</span>
                    <span className="text-[9px] text-green-400 font-mono">INDIAN & ASIAN KITCHEN</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveSubTab('menu')}
                    className="px-4 py-1.5 rounded-lg bg-green-600 text-white font-bold text-xs"
                  >
                    Order Online
                  </button>
                </div>
              </header>

              {/* Hero Banner with Delivery Checker Widget Box */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 bg-slate-900 border-b border-slate-800">
                <div className="md:col-span-7 space-y-3">
                  <span className="text-xs font-bold text-green-400 bg-green-950 px-3 py-1 rounded-full border border-green-800">
                    Premium Indian Food for Modern Cities
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                    Noiya Asian Kitchen & Delivery
                  </h1>
                  <p className="text-xs text-slate-300">
                    London & Casablanca's best Asian food takeaway, delivery & dine-in.
                  </p>
                </div>

                {/* Postcode / City Delivery Availability Widget Box */}
                <div className="md:col-span-5 bg-slate-950 border border-green-500/50 p-5 rounded-2xl space-y-3">
                  <h3 className="text-xs font-bold text-green-400 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-green-400" />
                    <span>فحص إمكانية التوصيل لعنوانك:</span>
                  </h3>

                  <form onSubmit={handleCheckDelivery} className="space-y-2">
                    <p className="text-[11px] text-slate-400">أدخل مدينتك أو الرمز البريدي:</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={deliveryCode}
                        onChange={(e) => setDeliveryCode(e.target.value)}
                        placeholder="مثال: الدار البيضاء، 20000"
                        className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-green-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl"
                      >
                        فحص
                      </button>
                    </div>
                  </form>

                  {deliveryStatus === 'success' && (
                    <div className="bg-green-950/80 border border-green-800 p-2.5 rounded-xl text-xs text-green-300 font-bold">
                      ✓ ممتاز! التوصيل متاح لـ ({deliveryCode}) خلال 25-30 دقيقة.
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Feature Action Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-6 bg-slate-950 border-b border-slate-800 text-center">
                <div onClick={() => setActiveSubTab('menu')} className="p-4 bg-green-900/30 border border-green-700/50 rounded-xl cursor-pointer hover:bg-green-800/40">
                  <Utensils className="w-6 h-6 text-green-400 mx-auto mb-1" />
                  <span className="font-bold text-xs text-white block">Menu</span>
                  <span className="text-[10px] text-slate-400">Browse dishes</span>
                </div>
                <div onClick={() => setActiveSubTab('contact')} className="p-4 bg-green-900/30 border border-green-700/50 rounded-xl cursor-pointer hover:bg-green-800/40">
                  <Phone className="w-6 h-6 text-green-400 mx-auto mb-1" />
                  <span className="font-bold text-xs text-white block">Contact</span>
                  <span className="text-[10px] text-slate-400">Get in touch</span>
                </div>
                <div onClick={() => setActiveSubTab('booking')} className="p-4 bg-green-900/30 border border-green-700/50 rounded-xl cursor-pointer hover:bg-green-800/40">
                  <Calendar className="w-6 h-6 text-green-400 mx-auto mb-1" />
                  <span className="font-bold text-xs text-white block">Book Now</span>
                  <span className="text-[10px] text-slate-400">Reserve a table</span>
                </div>
                <div className="p-4 bg-green-900/30 border border-green-700/50 rounded-xl cursor-pointer hover:bg-green-800/40">
                  <MessageSquare className="w-6 h-6 text-green-400 mx-auto mb-1" />
                  <span className="font-bold text-xs text-white block">Connect</span>
                  <span className="text-[10px] text-slate-400">Social channels</span>
                </div>
              </div>

              {/* Press Banner (BBC, TimeOut, Evening Standard) */}
              <div className="bg-slate-900 py-6 px-6 text-center space-y-3 border-b border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Noiya in the Press</span>
                <div className="flex flex-wrap justify-center items-center gap-8 font-serif font-black text-slate-400 text-sm tracking-wider">
                  <span className="border px-2 py-0.5 border-slate-700">London Evening Standard</span>
                  <span className="text-rose-400 font-sans font-bold">TimeOut</span>
                  <span className="bg-white text-black font-sans px-2 font-bold">BBC</span>
                  <span className="italic">Harden's</span>
                </div>
              </div>

              {/* Delivery Menu Items Grid */}
              <div className="p-6 bg-slate-950 flex-1 space-y-4">
                <h3 className="text-sm font-bold text-white">قائمة الأطباق الجاهزة للتوصيل:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {model.demoContent.sections[0]?.items?.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-3 rounded-xl space-y-2">
                      <img src={item.image} alt={item.title} className="w-full h-28 object-cover rounded-lg" />
                      <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      <p className="text-[10px] text-slate-400">{item.desc}</p>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs font-bold text-green-400">{item.price}</span>
                        <button
                          onClick={() => addToCart(item.title, item.price)}
                          className="px-3 py-1 rounded bg-orange-600 hover:bg-orange-500 text-white font-bold text-[10px]"
                        >
                          + أضف للسلة
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}


          {/* ========================================================= */}
          {/* VARIANT 5: VERTICAL SIDEBAR LAYOUT (Alex G. Style) */}
          {/* ========================================================= */}
          {variant === 'vertical-sidebar' && (
            <div className="flex flex-col md:flex-row flex-1 bg-slate-950 text-white font-sans min-h-[500px]">
              
              {/* Left Fixed Sidebar Column */}
              <div className="w-full md:w-80 bg-slate-900 border-b md:border-b-0 md:border-l border-slate-800 p-6 space-y-6 shrink-0 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div className="font-serif italic text-2xl font-black text-amber-300">
                    Alex G.
                  </div>

                  <nav className="space-y-2 text-xs font-medium text-slate-300 border-y border-slate-800 py-3">
                    <button onClick={() => setActiveSubTab('home')} className="block hover:text-amber-400">HOME</button>
                    <button onClick={() => setActiveSubTab('menu')} className="block hover:text-amber-400">RESTAURANT & MENU</button>
                    <button onClick={() => setActiveSubTab('booking')} className="block hover:text-amber-400">RESERVATIONS</button>
                    <button onClick={() => setActiveSubTab('contact')} className="block hover:text-amber-400">CONTACT</button>
                  </nav>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">WELCOME!</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      I'm Chef Alex. Welcome to my Mediterranean organic table. Book your date & party size directly below.
                    </p>
                  </div>
                </div>

                {/* Embedded Reservation Widget Box in Sidebar */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
                  <h5 className="text-xs font-bold text-amber-300">RESERVATIONS</h5>
                  
                  {resSubmitted ? (
                    <div className="text-[11px] text-emerald-300 bg-emerald-950 p-2 rounded text-center">
                      ✓ Reservation Sent!
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-0.5">Date</label>
                        <input
                          type="date"
                          value={resDate}
                          onChange={(e) => setResDate(e.target.value)}
                          className="w-full p-1.5 bg-slate-900 border border-slate-800 rounded text-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-400 block mb-0.5">Party Size</label>
                        <select
                          value={resGuests}
                          onChange={(e) => setResGuests(e.target.value)}
                          className="w-full p-1.5 bg-slate-900 border border-slate-800 rounded text-white"
                        >
                          <option value="2">2 People</option>
                          <option value="4">4 People</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded uppercase"
                      >
                        Book Now
                      </button>
                    </form>
                  )}
                </div>

              </div>

              {/* Right Side Main Content View */}
              <div className="flex-1 p-6 sm:p-10 space-y-6 flex flex-col justify-between relative overflow-hidden bg-slate-950">
                <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-slate-800 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80"
                    alt="Alex G dishes"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 space-y-1">
                    <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
                      Signature Creations
                    </span>
                    <h2 className="text-2xl font-bold text-white">Organic Greens & Mediterranean Flavor</h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {model.demoContent.sections[0]?.items?.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                      <div className="flex justify-between font-bold text-xs text-amber-300">
                        <span>{item.title}</span>
                        <span>{item.price}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}


          {/* ========================================================= */}
          {/* STANDARD LAYOUT (For other templates) */}
          {/* ========================================================= */}
          {variant === 'standard' && (
            <div className="flex-1 bg-slate-950 text-white flex flex-col">
              
              {/* Standard Header */}
              <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-sm shadow-md"
                    style={{ backgroundColor: activeThemeColor }}
                  >
                    {model.nameAr.charAt(0)}
                  </div>
                  <span className="font-black text-base text-white">{model.nameAr}</span>
                </div>

                <a
                  href={`tel:${model.demoContent.phoneNumber}`}
                  className="px-3.5 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                  style={{ backgroundColor: activeThemeColor }}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{model.demoContent.phoneNumber}</span>
                </a>
              </header>

              {/* Standard Hero */}
              <div className="py-16 px-6 sm:px-12 bg-slate-900 text-center space-y-4 border-b border-slate-800">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white shadow"
                  style={{ backgroundColor: activeThemeColor }}
                >
                  {model.taglineAr}
                </span>

                <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                  {model.demoContent.heroTitle}
                </h1>

                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                  {model.demoContent.heroSubtitle}
                </p>

                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => setActiveSubTab('booking')}
                    className="px-6 py-3 rounded-xl text-white font-bold text-xs shadow-lg"
                    style={{ backgroundColor: activeThemeColor }}
                  >
                    {model.demoContent.ctaText}
                  </button>
                </div>
              </div>

              {/* Items Grid */}
              <div className="p-6 bg-slate-950 flex-1 space-y-6">
                {model.demoContent.sections.map((section, idx) => (
                  <div key={idx} className="space-y-4">
                    <h2 className="text-lg font-bold text-white">{section.titleAr}</h2>
                    {section.items && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {section.items.map((item, i) => (
                          <div key={i} className="bg-slate-900 border border-slate-800 p-3 rounded-xl space-y-2">
                            {item.image && (
                              <img src={item.image} alt={item.title} className="w-full h-28 object-cover rounded-lg" />
                            )}
                            <h4 className="text-xs font-bold text-white">{item.title}</h4>
                            <p className="text-[10px] text-slate-400">{item.desc}</p>
                            {item.price && <div className="text-xs font-bold text-emerald-400">{item.price}</div>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* Standard Footer for All Views */}
          <footer className="bg-slate-950 border-t border-slate-800 px-6 py-4 text-center text-[11px] text-slate-500 space-y-1 shrink-0">
            <p>عنوان النموذج: {model.demoContent.addressAr} | هاتف: {model.demoContent.phoneNumber}</p>
            <p>© 2026 {model.nameAr} - جميع الحقوق محفوظة | تم التطوير عبر منصة WebCrea.ma</p>
          </footer>

        </div>

      </div>

      {/* Video Atmosphere Modal if Triggered */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 p-6 rounded-3xl max-w-lg w-full space-y-4 text-center relative">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-full bg-amber-950 border border-amber-500 flex items-center justify-center text-amber-400 mx-auto">
              <Play className="w-6 h-6 fill-amber-400" />
            </div>

            <h3 className="font-serif text-lg font-bold text-amber-300">جولة الفيديو التفاعلية بالأجواء</h3>
            <p className="text-xs text-slate-300">
              شاهد الإضاءة الخافتة، الثريات الكريستالية، وطريقة تحضير أطباق الشيف أمام العملاء ف المطعم!
            </p>

            <div className="aspect-video bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-xs text-slate-500">
              🎬 [فيديو الأجواء والموسيقى الهادئة يعمل في الموقع النهائي للعميل]
            </div>

            <button
              onClick={() => setVideoModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-amber-600 text-slate-950 font-bold text-xs"
            >
              إغلاق مشغل الفيديو
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
