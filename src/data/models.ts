import { WebsiteModel } from '../types';

export const models: WebsiteModel[] = [
  // ==========================================
  // 1. RESTAURANTS & CAFES (5 Distinct Models)
  // ==========================================
  {
    id: 'rest-01',
    categoryId: 'restaurants',
    layoutVariant: 'dark-luxury',
    nameAr: 'مطعم فاخر - Fête De La',
    nameFr: 'Fête De La Luxury Restaurant',
    taglineAr: 'YOUR LUXURY RESTAURANT FETE DE LA',
    descriptionAr: 'تصميم مظلم فاخر يعتمد على الخطوط الطباعية الكبيرة (Serif Typography)، عرض مقطع فيديو تجربة الطعام، وجدول حجز طاولة VIP للمطاعم العالمية الراقية.',
    rating: 5.0,
    reviewsCount: 128,
    badge: 'فاخر حصري',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    features: ['هيدر مظلم فاخر typography', 'مشغل فيديو تفاعلي للأجواء', 'قائمة أطباق الشيف الخاصة VIP', 'حجز طاولات حصري'],
    colorPalette: {
      primary: '#D97706',
      secondary: '#0F172A',
      accent: '#E2E8F0',
      bg: '#0B0F19'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2890,
    demoContent: {
      heroTitle: 'YOUR LUXURY RESTAURANT FETE DE LA',
      heroSubtitle: 'انغمس في أجواء فاخرة من الطعام الراقي والموسيقى الهادئة في قلب العاصمة',
      ctaText: 'استكشف التجربة الملكية',
      phoneNumber: '+212 600 999 888',
      addressAr: 'شارع النخيل الفاخر، المعاريف، الدار البيضاء',
      sections: [
        {
          id: 's-luxury-menu',
          titleAr: 'قائمة التذوق الفاخرة (Tasting Menu)',
          subtitleAr: 'أطباق حصرية محضرة بنفائس المكونات العالمية',
          type: 'menu',
          items: [
            { title: 'كافيار بالواغيو الملكي', desc: 'شرائح لحم الواغيو الياباني A5 مع الكافيار الأسود وعصير الكمأة', price: '480 د.م', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80', badge: 'توقيع الشيف' },
            { title: 'ستيك الأنجوس بصلصة الفراولة والتوت', desc: 'لحم أنجوس معتق 45 يوماً مطبوخ على الفحم مع صلصة النبيذ الخالي من الكحول', price: '360 د.م', image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=400&q=80' },
            { title: 'لوبستر جران بصلصة الأعشاب والزعفران', desc: 'جراد البحر الأطلسي مشوي بالزبدة النورماندية والزعفران الحر', price: '420 د.م', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80' },
            { title: 'سوفليه الشوكولاتة والذهب 24K', desc: 'حلوى الشوكولاتة البلجيكية الساخنة مع رقائق الذهب الخالص وآيس كريم الفانيليا', price: '180 د.م', image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=400&q=80' }
          ]
        }
      ]
    }
  },
  {
    id: 'rest-02',
    categoryId: 'restaurants',
    layoutVariant: 'classic-bistro',
    nameAr: 'مطعم فرنسي - LUMIÈRE Kitchen & Wine',
    nameFr: 'LUMIÈRE Kitchen & Wine',
    taglineAr: 'SAVOR THE MOMENT - CULINARY HIGHLIGHTS',
    descriptionAr: 'تصميم كلاسيكي دافئ بالأخضر الزيتي والذهبي الكلاسيكي، يحتوي على شريط حجز طاولات فوري في الهيدر (Date, Time, Guests)، وقسم الأطباق في خلفية بيج راقية.',
    rating: 4.9,
    reviewsCount: 96,
    badge: 'شريط حجز فوري',
    thumbnail: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
    features: ['شريط حجز فوري تحت الهيدر', 'قسم CULINARY HIGHLIGHTS البيج', 'قائمة المشروبات والحلويات', 'جدول مواقيت الخدمة'],
    colorPalette: {
      primary: '#3F4E38',
      secondary: '#C5A059',
      accent: '#1C2419',
      bg: '#F9F6F0'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2590,
    demoContent: {
      heroTitle: 'SAVOR the MOMENT',
      heroSubtitle: 'A seasonal menu inspired by locally sourced ingredients, thoughtfully prepared and beautifully served.',
      ctaText: 'EXPLORE OUR MENU',
      phoneNumber: '+212 522 334 455',
      addressAr: 'شارع الفرنكوفونية، أكدال، الرباط',
      sections: [
        {
          id: 's-culinary-highlights',
          titleAr: 'CULINARY HIGHLIGHTS',
          subtitleAr: 'أبرز أطباقنا الموصى بها من الشيف الفرنسي',
          type: 'menu',
          items: [
            { title: 'Seared Scallops', desc: 'Pea purée, crispy pancetta, micro herbs', price: '180 د.م', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=400&q=80' },
            { title: 'Wild Mushroom Pappardelle', desc: 'Truffle cream, parmesan, chive oil', price: '220 د.م', image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&w=400&q=80' },
            { title: 'Dark Chocolate Tart', desc: 'Hazelnut praline, chantilly cream', price: '120 د.م', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80' }
          ]
        }
      ]
    }
  },
  {
    id: 'rest-03',
    categoryId: 'restaurants',
    layoutVariant: 'warm-brasserie',
    nameAr: 'مطعم ومشاوي - L\'Artisan Bistro & Grill',
    nameFr: 'L\'Artisan Bistro & Grill',
    taglineAr: 'Créer un site internet de restaurant',
    descriptionAr: 'تصميم دافئ وخلفية كاملة بديكور الخشب والأجر مع أزرار برتقالية حية (Vibrant Orange)، مخصص لمطاعم المشاوي والبيسترو والعائلات.',
    rating: 4.8,
    reviewsCount: 74,
    badge: 'طراز دافئ وبسطرو',
    thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    features: ['خلفية ديكور مطعم كاملة', 'أزرار طلب برتقالية بارزة', 'سبورة أطباق اليوم اليومية', 'حجز سريع عبر الواتساب'],
    colorPalette: {
      primary: '#EA580C',
      secondary: '#1C1917',
      accent: '#F97316',
      bg: '#0C0A09'
    },
    estimatedDeliveryDays: 2,
    priceMAD: 2190,
    demoContent: {
      heroTitle: 'أشهى المشاوي والطواجن على الفحم الطبيعي',
      heroSubtitle: 'أجواء عائلية دافئة، خامات خشبية وأصالة المذاق في قلب طنجة العالية.',
      ctaText: 'حجز طاولة أو طلب توصيل',
      phoneNumber: '+212 661 223 344',
      addressAr: 'شارع كورنيش طنجة، طنجة',
      sections: [
        {
          id: 's-daily-chalkboard',
          titleAr: 'أطباق اليوم على الفحم (Chalkboard Specials)',
          subtitleAr: 'طازجة ومعدة يومياً بنكهة الخشب والبهارات المحلية',
          type: 'menu',
          items: [
            { title: 'أضلاع غنم مشوية بالحبق', desc: 'لحم طازج مشوي على الفحم مع البطاطس المهروسة والخضار', price: '140 د.م', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80' },
            { title: 'طاجين الدجاج البلدي بالحامض والمصير', desc: 'مطبوخ على نار هادئة مع الزيتون والليمون المعسل', price: '95 د.م', image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14e8?auto=format&fit=crop&w=400&q=80' }
          ]
        }
      ]
    }
  },
  {
    id: 'rest-04',
    categoryId: 'restaurants',
    layoutVariant: 'delivery-fastfood',
    nameAr: 'مطعم أسيوي وتوصيل - Noiya Kitchen',
    nameFr: 'Noiya Indian & Asian Kitchen',
    taglineAr: 'Premium Indian Food for Modern Cities - Order Online',
    descriptionAr: 'تصميم عالي التفاعل مخصص للتوصيل والـ Fast Food، مع أداة فحص التوصيل حسب الرمز البريدي / المدينة (Postcode / City Checker)، وشريط الصحافة والجرائد (Press Banner: BBC, TimeOut).',
    rating: 4.9,
    reviewsCount: 142,
    badge: 'فاحص التوصيل السريع',
    thumbnail: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    features: ['أداة Check We Deliver حسب المدينة', '4 مربعات سريعة (Menu, Contact, Book, Connect)', 'شريط تقييمات الصحافة (BBC, TimeOut)', 'سلة طلبات أونلاين تفاعلية'],
    colorPalette: {
      primary: '#16A34A',
      secondary: '#EA580C',
      accent: '#22C55E',
      bg: '#18181B'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2390,
    demoContent: {
      heroTitle: 'Premium Food for Modern Cities',
      heroSubtitle: 'Best Indian & Fusion Food Takeaway, Delivery & Bar in Town.',
      ctaText: 'CHECK WE DELIVER NOW',
      phoneNumber: '+212 600 777 999',
      addressAr: 'شارع المسيرة الخضراء، الدار البيضاء',
      sections: [
        {
          id: 's-fast-menu',
          titleAr: 'وجبات التوصيل الأكثر طلباً',
          type: 'menu',
          items: [
            { title: 'Chicken Tikka Masala Special', desc: 'دجاج متبل بصلصة الكاري والكريمة الغنية مع أرز البسمتي', price: '85 د.م', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80', badge: 'Best Seller' },
            { title: 'Butter Naan & Garlic Bread', desc: 'خبز النان الهندي الطازج بالزبدة والثوم المقرمش', price: '25 د.م', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80' },
            { title: 'Biryani Royal Lamb', desc: 'أرز بسمتي معتق بالبهارات الهندية ولحم الغنم المعسل', price: '110 د.م', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80' }
          ]
        }
      ]
    }
  },
  {
    id: 'rest-05',
    categoryId: 'restaurants',
    layoutVariant: 'vertical-sidebar',
    nameAr: 'مطعم جانبي - Alex G. Table & Bar',
    nameFr: 'Alex G. Table & Bar Sidebar',
    taglineAr: 'Sidebar Navigation & Full-Width Photo Grid',
    descriptionAr: 'تصميم مبتكر وقوي يحتوي على القائمة الجانبية المكونة من الشعار، نموذج الحجز المباشر (Date, Time, Party Size)، وفي اليمين شاشة استعراض الأطباق والجلسات.',
    rating: 5.0,
    reviewsCount: 88,
    badge: 'قائمة جانبية ثابتة',
    thumbnail: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    features: ['قائمة جانبية ثابتة Fixed Sidebar', 'نموذج حجز مدمج ف الهيدر الجانبي', 'معرض أطباق شاشة كاملة', 'تصفح بين الأقسام دون إنعاش الصفحة'],
    colorPalette: {
      primary: '#27272A',
      secondary: '#E4E4E7',
      accent: '#A1A1AA',
      bg: '#09090B'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2690,
    demoContent: {
      heroTitle: 'WELCOME TO ALEX G. TABLE & BAR',
      heroSubtitle: 'I\'m a passionate chef creating organic, vibrant dishes with local seasonal herbs and Mediterranean flavors.',
      ctaText: 'BOOK A TABLE NOW',
      phoneNumber: '+212 662 001 002',
      addressAr: 'شارع مولاي يوسف، جليز، مراكش',
      sections: [
        {
          id: 's-alex-dishes',
          titleAr: 'Signature Chef Creations',
          subtitleAr: 'أطباق حصرية من ابتكار الشيف أليكس',
          type: 'menu',
          items: [
            { title: 'Organic Mediterranean Greens Bowl', desc: 'سلاطة الأعشاب الحيوية مع المكسرات والجبن البلدي والرمان', price: '75 د.م', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80' },
            { title: 'Grilled Sea Bass with Herbs', desc: 'سمك البار المشوي على الفحم مع صلصة الأعشاب الإيطالية', price: '160 د.م', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80' }
          ]
        }
      ]
    }
  },

  // ==========================================
  // 2. MEDICAL & CLINICS (5 Models)
  // ==========================================
  {
    id: 'med-01',
    categoryId: 'medical',
    nameAr: 'مركز طب وتجميل الأسنان - SmileCare',
    nameFr: 'SmileCare Dental Clinic',
    taglineAr: 'إبتسامتك تستحق الأفضل... رعاية متكاملة وتقنيات حديثة',
    descriptionAr: 'تصميم طبي أنيق وموثوق لعيادات الأسنان والمراكز الطبية. يشتمل على جدول حجز المواقيت المتاحة، ومعرض قبل وبعد العلاج.',
    rating: 4.9,
    reviewsCount: 142,
    badge: 'الأثر تقييماً',
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    features: ['حجز موعد أونلاين سريع', 'معرض الصور قبل / وبعد', 'تعريف بطاقم الأطباء', 'أسعار ونوع العلاجات'],
    colorPalette: {
      primary: '#0284C7',
      secondary: '#0F172A',
      accent: '#38BDF8',
      bg: '#F0F9FF'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2590,
    demoContent: {
      heroTitle: 'ابتسامة مشرقة وصحية مع أحدث أطباء الأسنان',
      heroSubtitle: 'نقدم أحدث تقنيات تبييض الأسنان بالليزر، الزراعة الفورية، والتقويم الشفاف في بيئة آمنة ومعقمة.',
      ctaText: 'احجز استشارتك مجاناً',
      phoneNumber: '+212 522 112 233',
      addressAr: 'شارع زرقطوني، الدار البيضاء',
      sections: [
        {
          id: 's-med-services',
          titleAr: 'خدماتنا الطبية المتميزة',
          type: 'services',
          items: [
            { title: 'تبييض الأسنان بالليزر', desc: 'جلسة واحدة للحصول على ابتسامة نصاعة بدون ألم', price: '1200 د.م', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=400&q=80' },
            { title: 'زراعة الأسنان الفورية', desc: 'استرجاع سنك المفقود بتقنية سويسرية متطورة وضمان مدى الحياة', price: '4500 د.م', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=400&q=80' },
            { title: 'تقويم الأسنان الشفاف (Invisalign)', desc: 'تقويم غير مرئي ومريح لتعديل مظهر أسنانك بسلاسة', price: 'ابتداءً من 8000 د.م', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=400&q=80' }
          ]
        },
        {
          id: 's-med-booking',
          titleAr: 'حجز موعد في العيادة',
          type: 'booking'
        }
      ]
    }
  },
  {
    id: 'med-02',
    categoryId: 'medical',
    nameAr: 'مجمع عيادات تخصصية - PolyClinique Med',
    nameFr: 'PolyClinique Med Specialist Center',
    taglineAr: 'صحتك وصحة عائلتك في أيدٍ أمينة',
    descriptionAr: 'موقع شاملي وعصري للمراكز والمصحات الطبية، يجمع أطباء متعدد الاختصاصات (قلب، أطفال، عظام، جلدية) مع نظام المواعيد.',
    rating: 4.8,
    reviewsCount: 76,
    thumbnail: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    features: ['دليل الأطباء والتخصصات', 'خدمة الطوارئ 24/7', 'نتائج التحاليل أونلاين', 'حجز المواعيد'],
    colorPalette: {
      primary: '#059669',
      secondary: '#064E3B',
      accent: '#10B981',
      bg: '#ECFDF5'
    },
    estimatedDeliveryDays: 4,
    priceMAD: 2990,
    demoContent: {
      heroTitle: 'مركز طبي متكامل بجميع التخصصات وأحدث التجهيزات',
      heroSubtitle: 'نرحب بكم طيلة أيام الأسبوع بوجود طاقم طبي ذو خبرة عالية وأجهزة تشخيص متطورة.',
      ctaText: 'تواصل معنا الآن',
      phoneNumber: '+212 537 778 899',
      addressAr: 'حي حسان، الرباط',
      sections: []
    }
  },
  {
    id: 'med-03',
    categoryId: 'medical',
    nameAr: 'عيادة الطب النفسي والكوتشينغ - MindHealth',
    nameFr: 'MindHealth Psychology & Wellness',
    taglineAr: 'مساحتك الآمنة للسلام الداخلي والتوازن النفسي',
    descriptionAr: 'قالب هادئ ومريح بصرياً للأخصائيين النفسيين، المعالجين، وموجهي الحياة الحاضرة، مع نظام الاستشارات عن بعد (Teleconsultation).',
    rating: 4.9,
    reviewsCount: 52,
    thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    features: ['جلسات عبر الفيديو أونلاين', 'اختبار تقييم التوتر مجاناً', 'سرية تامة وأمان', 'مقالات وتوجيهات نفسية'],
    colorPalette: {
      primary: '#6366F1',
      secondary: '#1E1B4B',
      accent: '#818CF8',
      bg: '#EEF2FF'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2290,
    demoContent: {
      heroTitle: 'نعينك على تجاوز الصعاب واستعادة توازنك النفسي',
      heroSubtitle: 'جلسات استشارية فردية وزوجية بخصوصية وسرية متكاملة حضوريًا أو عبر الفيديو.',
      ctaText: 'احجز حلسة تعارف',
      phoneNumber: '+212 611 223 344',
      addressAr: 'شارع جيش الملكي، فاس',
      sections: []
    }
  },
  {
    id: 'med-04',
    categoryId: 'medical',
    nameAr: 'مختبر التحاليل الطبية - BioLab Express',
    nameFr: 'BioLab Medical Analysis',
    taglineAr: 'دقة التحاليل وسرعة في تسليم النتائج',
    descriptionAr: 'موقع خاص بمختبرات التحاليل الطبية، يتيح للمريض طلب أخذ العينات من المنزل واستلام نتائج الفحوصات مباشرة بصيغة PDF.',
    rating: 4.7,
    reviewsCount: 68,
    thumbnail: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80',
    features: ['طلب أخذ عينة بالمنزل', 'تحميل النتائج أونلاين', 'دليل الفحوصات والأسعار', 'إرشادات الصيام قبل الفحص'],
    colorPalette: {
      primary: '#0284C7',
      secondary: '#0F172A',
      accent: '#06B6D4',
      bg: '#ECFEFF'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2390,
    demoContent: {
      heroTitle: 'فحوصات طبية دقيقة بأحدث التقنيات المخبرية',
      heroSubtitle: 'يمكنك طلب الممرض للبيت أو زيارتنا بدون انتظار، واستلام نتائجك مباشرة في هاتفك.',
      ctaText: 'اطلب فحص بالمنزل',
      phoneNumber: '+212 524 334 455',
      addressAr: 'شارع كليز، مراكش',
      sections: []
    }
  },
  {
    id: 'med-05',
    categoryId: 'medical',
    nameAr: 'مركز العلاج الطبيعي والتأهيل - PhysioMotion',
    nameFr: 'PhysioMotion Rehab Center',
    taglineAr: 'استرجع حركتك ولياقتك بدون ألم',
    descriptionAr: 'قالب احترافي لمراكز الترويض الطبي، العلاج الفيزيائي، والتقويم الرياضي مع استعراض البرامج العلاجية.',
    rating: 4.8,
    reviewsCount: 41,
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    features: ['علاج آلام الظهر والمفاصل', 'التأهيل بعد العمليات الجراحية', 'حجز مواعيد الجلسات', 'تمارين منزلية مصورة'],
    colorPalette: {
      primary: '#2563EB',
      secondary: '#1E293B',
      accent: '#3B82F6',
      bg: '#EFF6FF'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2190,
    demoContent: {
      heroTitle: 'جلسات ترخيص وترويض طبي بأجهزة متطورة وأخصائيين كفاءة',
      heroSubtitle: 'نعالج إصابات الرياضيين، آلام العمود الفقري، وعلاج المفاصل بطرق حديثة ومضمونة.',
      ctaText: 'احجز موعد كشف',
      phoneNumber: '+212 662 990 112',
      addressAr: 'شارع فرنسا، أكادير',
      sections: []
    }
  },

  // ==========================================
  // 3. REAL ESTATE & PROPERTY (5 Models)
  // ==========================================
  {
    id: 'real-01',
    categoryId: 'real-estate',
    nameAr: 'وكالة العقارات الفخمة - Prestige Estate',
    nameFr: 'Prestige Estate Luxury Properties',
    taglineAr: 'استمتع بإقامة فاخرة ومريحة في أرقى أحياء المغرب',
    descriptionAr: 'منصة عقارية راقية ومبهرة لعرض الفلل، الشقق الفاخرة، والأراضي المعدة للبناء، مع محرك بحث متقدم بالفلاتر والخرائط.',
    rating: 4.9,
    reviewsCount: 104,
    badge: 'تصميم ملكي',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    features: ['بحث بالفلاتر (السعر، المدينة، الغرف)', 'معرض فيديو 360° VR', 'حاسبة القرض العقاري', 'تواصل مباشر مع المستشار'],
    colorPalette: {
      primary: '#B45309',
      secondary: '#18181B',
      accent: '#D97706',
      bg: '#0F172A'
    },
    estimatedDeliveryDays: 4,
    priceMAD: 2890,
    demoContent: {
      heroTitle: 'عقارات فاخرة للبيع والشراء في أفضل مناطق المغرب',
      heroSubtitle: 'شقق إطلالة على البحر، فلل بمسبح خاص، ومشاريع استثمارية واعدة مع ضمان قانوني شامل.',
      ctaText: 'استكشف العقارات المتاحة',
      phoneNumber: '+212 522 987 654',
      addressAr: 'عين الذئاب، الدار البيضاء',
      sections: [
        {
          id: 's-real-prop',
          titleAr: 'أحدث العقارات المضافة',
          type: 'properties',
          items: [
            { title: 'فيلا مودرن بمسبح خاص - عين الذئاب', desc: '5 غرف نوم، حديقة شاسعة، إطلالة مباشرة على المحيط', price: '6,800,000 د.م', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80', badge: 'فيلا فاخرة' },
            { title: 'شقة راقية بالمعاريف - 120م²', desc: '3 غرف، صالون مغربي، مجهزة بمطبخ أمريكي وموقفي سيارات', price: '1,950,000 د.م', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80', badge: 'شقة للبيع' },
            { title: 'بنتهاوس إطلالة panorama - مراكش', desc: 'تراس واسع 80م²، مسبح خاص، إطلالة على جبال الأطلس', price: '3,200,000 د.م', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80', badge: 'فرصة ممتازة' }
          ]
        }
      ]
    }
  },
  {
    id: 'real-02',
    categoryId: 'real-estate',
    nameAr: 'منصة كراء الشقق والمنازل - CasaRent',
    nameFr: 'CasaRent Apartment Rentals',
    taglineAr: 'اعثر على شقتك المثالية للكراء اليومي أو السنوي',
    descriptionAr: 'موقع مخصص لكراء الشقق، الشاليهات، والاستديوهات للسيّاح والعائلات مع حجز التواريخ مباشرة عبر التقويم.',
    rating: 4.8,
    reviewsCount: 88,
    thumbnail: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    features: ['حجز التواريخ عبر التقويم', 'تحديد العائلات والأفراد', 'تقييمات المكترين السابقين', 'الدفع أونلاين أو عند الوصول'],
    colorPalette: {
      primary: '#0D9488',
      secondary: '#111827',
      accent: '#14B8A6',
      bg: '#F0FDFA'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2490,
    demoContent: {
      heroTitle: 'شقق مفروشة ومجهزة بالكامل للكراء في طنجة، مراكش وأكادير',
      heroSubtitle: 'أنظف الشقق وأفضل الأسعار اليومية والشهرية مع خدمة استقبال ممتازة.',
      ctaText: 'احجز شقتك الآن',
      phoneNumber: '+212 661 554 433',
      addressAr: 'مالاباطا، طنجة',
      sections: []
    }
  },
  {
    id: 'real-03',
    categoryId: 'real-estate',
    nameAr: 'شركة المقاولات والبناء - Binaa Build',
    nameFr: 'Binaa Build Construction & Contracting',
    taglineAr: 'نبني أحلامك بأعلى معايير الجودة والإتقان',
    descriptionAr: 'قالب قوي وموثوق لشركات المقاولات، البناء، والتصميم الداخلي مع استعراض المشاريع المنجزة ونماذج طلب دراسة المشروع.',
    rating: 4.8,
    reviewsCount: 59,
    thumbnail: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80',
    features: ['عرض معرض المشاريع بالتفصيل', 'حاسبة التكلفة التقديرية للبناء', 'طلب المقايسة Devis Gratuit', 'شهادات وضمانات البناء'],
    colorPalette: {
      primary: '#EA580C',
      secondary: '#1C1917',
      accent: '#F97316',
      bg: '#FAFAF9'
    },
    estimatedDeliveryDays: 4,
    priceMAD: 2690,
    demoContent: {
      heroTitle: 'خبرة أكثر من 15 سنة في البناء والإشراف على المشاريع',
      heroSubtitle: 'نقوم بالبناء، التشطيب، والديكور الداخلي للفلل والمباني التجارية مع التزام تام بمواعيد التسليم.',
      ctaText: 'طلب Devis مجاني',
      phoneNumber: '+212 522 334 455',
      addressAr: 'المنطقة الصناعية، بوسكورة',
      sections: []
    }
  },
  {
    id: 'real-04',
    categoryId: 'real-estate',
    nameAr: 'مكتب الهندسة المعمارية - ArchStudio',
    nameFr: 'ArchStudio Architecture & Interior',
    taglineAr: 'تصاميم هندسية مبتكرة تسبق زمانها',
    descriptionAr: 'تصميم عصري وفني موجه للمهندسين المعماريين ومصممي الديكور الداخلي لإبراز التصاميم ثلاثية الأبعاد والمشاريع.',
    rating: 4.9,
    reviewsCount: 43,
    thumbnail: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80',
    features: ['عرض ثلاثي الأبعاد 3D Renders', 'خطوات تنفيذ المشروع', 'طلب استشارة هندسية', 'فريق المهندسين'],
    colorPalette: {
      primary: '#4B5563',
      secondary: '#111827',
      accent: '#9CA3AF',
      bg: '#F9FAFB'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2390,
    demoContent: {
      heroTitle: 'نحول أفكارك إلى تصاميم معمارية فريدة تنبض بالحياة',
      heroSubtitle: 'تصاميم هندسية وديكور داخلي يجمع بين الأناقة، الاستغلال الأمثل للمساحة، والتوفير في الميزانية.',
      ctaText: 'استكشف البورتفوليو',
      phoneNumber: '+212 661 223 344',
      addressAr: 'حي كاليفورنيا، الدار البيضاء',
      sections: []
    }
  },
  {
    id: 'real-05',
    categoryId: 'real-estate',
    nameAr: 'منصة تسويق المجمعات السكنية - Resido Promo',
    nameFr: 'Resido Promo Real Estate Developer',
    taglineAr: 'مشروعك السكني الجديد بإقامات عصرية وأسعار مشجعة',
    descriptionAr: 'قالب هابط Landing Page مخصص للمنعشين العقاريين لتسويق المجمعات السكنية الجديدة وجلب طلبات الزوار (Leads).',
    rating: 4.7,
    reviewsCount: 35,
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    features: ['تحميل كتالوج المشروع Brochure PDF', 'نموذج طلب الاتصال السريع', 'خطط الشقق Plans 2D/3D', 'خريطة القرب من المرافق'],
    colorPalette: {
      primary: '#2563EB',
      secondary: '#1E293B',
      accent: '#60A5FA',
      bg: '#F8FAFC'
    },
    estimatedDeliveryDays: 2,
    priceMAD: 1990,
    demoContent: {
      heroTitle: 'مشروع "إقامة الأمل" السكني بقلب القنيطرة',
      heroSubtitle: 'شقق عالية الجودة تسليم قريب، بمصاعد، كراج سفلي، وأماكن لعب الأطفال ابتداءً من 45 مليون سنتيم.',
      ctaText: 'حمل الكتالوج الآن',
      phoneNumber: '+212 537 112 233',
      addressAr: 'شارع وسط المدينة، القنيطرة',
      sections: []
    }
  },

  // ==========================================
  // 4. AUTOMOTIVE & CAR RENTAL (5 Models)
  // ==========================================
  {
    id: 'auto-01',
    categoryId: 'automotive',
    nameAr: 'تأجير السيارات الفخمة - AutoDrive VIP',
    nameFr: 'AutoDrive VIP Car Rental',
    taglineAr: 'احجز سيارتك بأفضل الأسعار وبسرعة فائقة',
    descriptionAr: 'منصة تأجير سيارات احترافية تتيح للعميل اختيار تاريخ الاستلام والتسليم، وتصفح الأسطول مع صور حقيقية وأسعار شفافة.',
    rating: 4.9,
    reviewsCount: 118,
    badge: 'حجز فوري',
    thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    features: ['حساب السعر التلقائي حسب عدد الأيام', 'التوصيل حتى المطار', 'تأمين شامل بدون مفاجآت', 'تواصل عبر الواتساب مباشر'],
    colorPalette: {
      primary: '#2563EB',
      secondary: '#0F172A',
      accent: '#38BDF8',
      bg: '#090D16'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2590,
    demoContent: {
      heroTitle: 'تأجير أحدث السيارات الاقتصادية والفخمة في المغرب',
      heroSubtitle: 'أسطول جديد 2025/2026، تسليم بالمطار مجاناً، بدون تسقيف الكيلومترات وتأمين شامل.',
      ctaText: 'احجز سيارتك أونلاين',
      phoneNumber: '+212 661 998 877',
      addressAr: 'مطار محمد الخامس / الدار البيضاء',
      sections: [
        {
          id: 's-auto-list',
          titleAr: 'أسطول سياراتنا المميز',
          type: 'vehicles',
          items: [
            { title: 'Dacia Logan / Sandero Stepway 2025', desc: 'ديزل، مكيفة، اقتصادية جداً في الوقود، شاشة لِمس', price: '250 د.م / يوم', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=400&q=80', badge: 'اقتصادية' },
            { title: 'Volkswagen Golf 8 GTD Automatic', desc: 'أوتوماتيك، شاشة ديجيتال، نظام ملاحة GPS، كاميرا خلفية', price: '500 د.م / يوم', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=400&q=80', badge: 'الأكثر طلباً' },
            { title: 'Range Rover Velar Luxury SUV', desc: 'سيارة فخمة للمناسبات ورجال الأعمال، جلد طبيعي، سقف بانوراما', price: '1400 د.م / يوم', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80', badge: 'VIP فخامة' }
          ]
        }
      ]
    }
  },
  {
    id: 'auto-02',
    categoryId: 'automotive',
    nameAr: 'معرض بيع وشراء السيارات - AutoCar Dealership',
    nameFr: 'AutoCar Dealership & Sales',
    taglineAr: 'سيارتك القادمة بضمان وفحص شامل',
    descriptionAr: 'قالب مخصص لمعارض السيارات المستعملة والجديدة مع مواصفات الفحص التقني، عدد الكيلومترات، وخيار استبدال السيارات Reprise.',
    rating: 4.8,
    reviewsCount: 82,
    thumbnail: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=600&q=80',
    features: ['فحص 120 نقطة تقنية', 'نموذج طلب استبدال السيارة Reprise', 'فلترة الماركة والسنة والسعر', 'طلب تجربة قيادة Essai'],
    colorPalette: {
      primary: '#DC2626',
      secondary: '#18181B',
      accent: '#EF4444',
      bg: '#FEF2F2'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2490,
    demoContent: {
      heroTitle: 'سيارات مضمونة 100% وبأفضل الأسعار في السوق',
      heroSubtitle: 'جميع السيارات خضعت للفحص التقني الشامل مع إمكانية التمويل البنكي والاستبدال.',
      ctaText: 'اكتشف المعرض',
      phoneNumber: '+212 522 445 566',
      addressAr: 'طريق عين السبع، الدار البيضاء',
      sections: []
    }
  },
  {
    id: 'auto-03',
    categoryId: 'automotive',
    nameAr: 'مركز العناية بالسيارات والغسيل - DetailPro Auto',
    nameFr: 'DetailPro Auto Spa & Wash',
    taglineAr: 'حماية وتلميع سيارتك بأرقى مواد النانو سيراميك',
    descriptionAr: 'موقع جذاب لمراكز التلميع (Detailing)، غسيل السيارات، وتركيب أفلام الحماية PPF مع قائمة خدمات باقات التلميع.',
    rating: 4.9,
    reviewsCount: 55,
    thumbnail: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80',
    features: ['باقات التلميع والتنظيف الشامل', 'تركيب نانو سيراميك وPPF', 'صور قبل وبعد العمل', 'حجز موعد الخدمة'],
    colorPalette: {
      primary: '#4F46E5',
      secondary: '#0F172A',
      accent: '#6366F1',
      bg: '#1E1B4B'
    },
    estimatedDeliveryDays: 2,
    priceMAD: 2090,
    demoContent: {
      heroTitle: 'أعد لسيارتك بريق الوكالة مع خبراء النانو سيراميك',
      heroSubtitle: 'حماية طلاء السيارة، تنظيف وتطهير الفرش الداخلي بالبخار، وتلميع الأضواء.',
      ctaText: 'احجز باقتك الآن',
      phoneNumber: '+212 662 112 233',
      addressAr: 'حي يعقوب المنصور، الرباط',
      sections: []
    }
  },
  {
    id: 'auto-04',
    categoryId: 'automotive',
    nameAr: 'خدمة الجر والإغاثة 24/7 - Dépannage Express',
    nameFr: 'Dépannage Express Towing 24/7',
    taglineAr: 'نجدة السيارات على الطرقات في أسرع وقت',
    descriptionAr: 'موقع هابط ديناميكي سريع ومباشر لخدمات الديباناج وجر السيارات، مع زر اتصال طوارئ بضغطة واحدة وتحديد موقعك عبر GPS.',
    rating: 4.8,
    reviewsCount: 91,
    thumbnail: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
    features: ['زر اتصل الآن للطوارئ', 'إرسال الموقع الحالي عبر الواتساب', 'تغطية جميع الطرق السيارة', 'أسعار محددة ومسبقة'],
    colorPalette: {
      primary: '#EAB308',
      secondary: '#18181B',
      accent: '#FACC15',
      bg: '#09090B'
    },
    estimatedDeliveryDays: 2,
    priceMAD: 1790,
    demoContent: {
      heroTitle: 'عالق في الطريق؟ شاحنة الجر تصلك خلال 20 دقيقة!',
      heroSubtitle: 'خدمة ديباناج سريعة، تغيير العجلات، شحن البطارية، وتوفير الوقود طيلة 24 ساعة/7 أيام.',
      ctaText: 'اتصل بالطوارئ الآن',
      phoneNumber: '+212 600 999 888',
      addressAr: 'متواجدون بكل مدن المغرب والطرق السيارة',
      sections: []
    }
  },
  {
    id: 'auto-05',
    categoryId: 'automotive',
    nameAr: 'محل قطع غيار وكماليات - AutoParts Store',
    nameFr: 'AutoParts Spare Parts & Accessories',
    taglineAr: 'قطع غيار إكسسوارات زينة السيارات الأصيلة',
    descriptionAr: 'كتالوج متجر لبيع قطع غيار السيارات، الزيوت، البطاريات وأجهزة الصوت مع خيار البحث برقم الهيكل (VIN) أو الماركة.',
    rating: 4.7,
    reviewsCount: 47,
    thumbnail: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
    features: ['بحث بنوع السيارة وسنة الصنع', 'قطع غيار أصلية ومكفولة', 'توصيل لجميع المدن المغربية', 'استشارة الميكانيكي عبر الواتساب'],
    colorPalette: {
      primary: '#0D9488',
      secondary: '#111827',
      accent: '#2DD4BF',
      bg: '#F0FDFA'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2290,
    demoContent: {
      heroTitle: 'جميع قطع غيار السيارات الأصلية بأسعار الجملة',
      heroSubtitle: 'فلاتر، فرامل، زيوت محركات عالية الجودة، وإكسسوارات حصرية مع التوصيل لباب منزلك.',
      ctaText: 'استكشف المنتجات',
      phoneNumber: '+212 522 778 899',
      addressAr: 'كراج علال، الدار البيضاء',
      sections: []
    }
  },

  // ==========================================
  // 5. E-COMMERCE & ONLINE STORES (5 Models)
  // ==========================================
  {
    id: 'ecom-01',
    categoryId: 'ecommerce',
    nameAr: 'متجر الملابس والموضة العصرية - TrendFashion',
    nameFr: 'TrendFashion Apparel & Style',
    taglineAr: 'جمالك وأناقتك... أولويتنا بمنتجات حديثة',
    descriptionAr: 'متجر إلكتروني فاخر وجذاب لبيع الملابس، الأحذية، والحقائب. يضمن تجربة شراء سلسة، الدفع عند الاستلام، واختيار المقاسات.',
    rating: 4.9,
    reviewsCount: 165,
    badge: 'الأكثر شعبية',
    thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
    features: ['سلة شراء سريعة والدفع عند الاستلام COD', 'جدول المقاسات والألوان', 'مراجعات وتقييمات العملاء بالصور', 'عروض التخفيضات والعداد'],
    colorPalette: {
      primary: '#BE185D',
      secondary: '#18181B',
      accent: '#F43F5E',
      bg: '#FFF1F2'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2690,
    demoContent: {
      heroTitle: 'أحدث تشكيلة ملابس وموضة للرجال والنساء صيف/شتاء 2026',
      heroSubtitle: 'توصيل سريع لجميع المدن المغربية خلال 24-48 ساعة، والدفع بعد المعاينة والتأكد من الجودة.',
      ctaText: 'تسوق التشكيلة الجديدة',
      phoneNumber: '+212 661 000 111',
      addressAr: 'المتجر الإلكتروني المغربي الأول',
      sections: [
        {
          id: 's-ecom-products',
          titleAr: 'أحدث المنتجات الأكثر مبيعاً',
          type: 'products',
          items: [
            { title: 'عباءة إيمانويل أنيقة بالحرير المغربي', desc: 'تطريز يدوي فاخر، قماش ناعم مريح، متوفر بـ 4 ألوان', price: '490 د.م', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80', badge: 'جديد' },
            { title: 'قميص رجالي كاجوال أبيض بلدي', desc: 'قماش كتان أصيل 100%، مريح جداً لفصل الصيف', price: '290 د.م', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80' },
            { title: 'حقيبة يد جلدية فاخرة - طنجة', desc: 'صناعة تقليدية مغربية متقنة، جلد طبيعي ممتازة', price: '380 د.م', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80', badge: 'عرض خاص' }
          ]
        }
      ]
    }
  },
  {
    id: 'ecom-02',
    categoryId: 'ecommerce',
    nameAr: 'متجر الإلكترونيات والأنوات الذكية - TechZone',
    nameFr: 'TechZone Electronics & Gadgets',
    taglineAr: 'أحدث الهواتف والملحقات الذكية بضمان رسمي',
    descriptionAr: 'قالب متجر إلكترونيات وأجهزة منزلية متطور، يحتوي على مقارنة المنتجات، مواصفات التقنية، والدفع السريع.',
    rating: 4.8,
    reviewsCount: 94,
    thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    features: ['مقارنة المواصفات التقنية', 'ضمان رسمي لمدة سنة', 'توصيل مجاني للطلبات فوق 500 د.م', 'سلة شراء مرنة'],
    colorPalette: {
      primary: '#0284C7',
      secondary: '#0F172A',
      accent: '#38BDF8',
      bg: '#020617'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2790,
    demoContent: {
      heroTitle: 'عالم التكنولوجيا بين يديك بأفضل الأسعار الممكنة',
      heroSubtitle: 'سماعات بلوتوث، ساعات ذكية، أجهزة حاسوب وهواتف أصلية 100% مع ضمان إرجاع 7 أيام.',
      ctaText: 'اكتشف التخفيضات',
      phoneNumber: '+212 522 990 011',
      addressAr: 'شارع أنفا، الدار البيضاء',
      sections: []
    }
  },
  {
    id: 'ecom-03',
    categoryId: 'ecommerce',
    nameAr: 'متجر المنتجات الطبيعية والعناية - BioArgan',
    nameFr: 'BioArgan Natural & Cosmetics',
    taglineAr: 'أسرار الطبيعة المغربية وزيت الأرغان الأصيل',
    descriptionAr: 'متجر أنيق للمستحضرات الطبيعية، العطور، الزيوت العطرية، وزيت الأرغان مع إبراز الشهادات البيولوجية Organic.',
    rating: 4.9,
    reviewsCount: 112,
    thumbnail: 'https://images.unsplash.com/photo-1608248597261-83325803746f?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1608248597261-83325803746f?auto=format&fit=crop&w=600&q=80',
    features: ['شهادات الجودة الطبيعية Bio', 'باكجات الهدايا والمجموعات Complete Sets', 'طلب سريع بضغطة واحدة عبر الواتساب', 'توصيل دولي ووطني'],
    colorPalette: {
      primary: '#65A30D',
      secondary: '#1C1917',
      accent: '#84CC16',
      bg: '#F7FEE7'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2390,
    demoContent: {
      heroTitle: 'منتجات تجميل وعناية طبيعية 100% مستخلصة من أعشاب المغرب',
      heroSubtitle: 'زيت أرغان بكر، صابون بلدي بالأعشاب، ماء الورد المقطر، وكريمات نضارة البشرة.',
      ctaText: 'اطلب الباكج العائلي',
      phoneNumber: '+212 661 332 211',
      addressAr: 'تارودانت / مراكش',
      sections: []
    }
  },
  {
    id: 'ecom-04',
    categoryId: 'ecommerce',
    nameAr: 'متجر الأثاث والديكور المنزلي - DecoHome',
    nameFr: 'DecoHome Interior Furniture',
    taglineAr: 'اجعل منزلك واحة من الراحة والأناقة',
    descriptionAr: 'تصميم راقٍ لبيع الأثاث، الصالونات المغربية والمودرن، الإضاءة، والسجاد مع عرض التشكيلات بغرف معيشة حقيقية.',
    rating: 4.8,
    reviewsCount: 71,
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    features: ['تركيب وتوصيل مجاني للمنزل', 'تأثيث حسب القياس Devis Sur Mesure', 'كتالوج أثاث الصالونات وغرف النوم', 'دفع بالأقساط facilités'],
    colorPalette: {
      primary: '#D97706',
      secondary: '#27272A',
      accent: '#F59E0B',
      bg: '#FAF5FF'
    },
    estimatedDeliveryDays: 4,
    priceMAD: 2890,
    demoContent: {
      heroTitle: 'أثاث منزلي عصري وصالونات مغربية بتصاميم ساحرة',
      heroSubtitle: 'جودة الخشب الممتاز، أقمشة مضادة للبقع، وتصاميم تضفي الدفء والأناقة على بيتك.',
      ctaText: 'تصفح الكتالوج',
      phoneNumber: '+212 522 667 788',
      addressAr: 'طريق المديونة، الدار البيضاء',
      sections: []
    }
  },
  {
    id: 'ecom-05',
    categoryId: 'ecommerce',
    nameAr: 'صفحة منتج فريد هابطة - Single Product Landing Page',
    nameFr: 'Single Product High-Converting Landing Page',
    taglineAr: 'صفحة هبوط فائقة المبيعات لمنتج واحد COD',
    descriptionAr: 'صفحة هبوط فائقة السرعة والتأثير مخصصة لمسوقي التجارة الإلكترونية (E-commerce COD) لزيادة نسبة التحويل المبيعاتية.',
    rating: 5.0,
    reviewsCount: 210,
    badge: 'أعلى تحويل مبيعات',
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    features: ['نموذج طلب سريع أوتوماتيكي Express Form', 'عداد تنازلي للتخفيض Countdown Timer', 'فيديوهات توضيحية واستعمالات للمنتج', 'ربط مع Facebook Pixel & TikTok Pixel'],
    colorPalette: {
      primary: '#16A34A',
      secondary: '#0F172A',
      accent: '#22C55E',
      bg: '#F0FDF4'
    },
    estimatedDeliveryDays: 1,
    priceMAD: 1490,
    demoContent: {
      heroTitle: 'ساعة ذكية مقاومة للماء مع تتبع الأنشطة الرياضية وقياس الضغط',
      heroSubtitle: 'اشترِ واحدة واحصل على الثانية بخصم 50%! التوصيل مجاني والدفع عند الاستلام.',
      ctaText: 'اضغط هنا للطلب السريع',
      phoneNumber: '+212 600 555 444',
      addressAr: 'توصيل لجميع أرجاء المغرب',
      sections: []
    }
  },

  // ==========================================
  // 6. FITNESS & GYM (Additional Category)
  // ==========================================
  {
    id: 'fit-01',
    categoryId: 'fitness',
    nameAr: 'نادي اللياقة وكمال الأجسام - IronGym Club',
    nameFr: 'IronGym Fitness & Wellness Center',
    taglineAr: 'ابنِ جسمك المثالي وغير أسلوب حياتك اليوم',
    descriptionAr: 'موقع حماسي للصالات الرياضية والأندية، يتضمن جداول الأنشطة، أسعار الاشتراكات الشهري، وتعريف بالمدربين الشخصيين.',
    rating: 4.8,
    reviewsCount: 64,
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    features: ['جدول الحصص الرياضية أسبوعياً', 'حجز المكن أو التجربة المجانية Pass', 'أنواع الاشتراكات والعروض', 'حاسبة نسبة الدهون والوزن'],
    colorPalette: {
      primary: '#EA580C',
      secondary: '#09090B',
      accent: '#F97316',
      bg: '#0F172A'
    },
    estimatedDeliveryDays: 2,
    priceMAD: 2190,
    demoContent: {
      heroTitle: 'أكبر نادي رياضي مجهز بأحدث المعدات ومسبح أولمبي',
      heroSubtitle: 'حليفات اللياقة، الكارديو، الزومبا، وبناء الأجسام تحت إشراف مدربين معتمدين دولياً.',
      ctaText: 'احصل على يوم تجريبي مجاني',
      phoneNumber: '+212 522 889 900',
      addressAr: 'شارع بئر انزران، الدار البيضاء',
      sections: []
    }
  },

  // ==========================================
  // 7. BEAUTY & SPA (Additional Category)
  // ==========================================
  {
    id: 'beauty-01',
    categoryId: 'beauty',
    nameAr: 'مركز التجميل والسبا - Glamour Spa',
    nameFr: 'Glamour Beauty Lounge & Spa',
    taglineAr: 'دلال واسترخاء تام لجسمك وبشرتك',
    descriptionAr: 'موقع ناعم وجميل لصالونات الحلاقة والتجميل، الحمام المغربي، والعناية بالأظافر والوجه مع حجز المواعيد.',
    rating: 4.9,
    reviewsCount: 89,
    thumbnail: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=600&q=80',
    features: ['حجز موعد الخدمة والأخصائية', 'قائمة أسعار خدمات السبا والعناية', 'عروض العرائس وباقات التجميل', 'معرض الصور'],
    colorPalette: {
      primary: '#DB2777',
      secondary: '#FDF2F8',
      accent: '#F472B6',
      bg: '#FFF1F2'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2290,
    demoContent: {
      heroTitle: 'تجربة استرخاء فاخرة في أرقى سبا بقلب المدينة',
      heroSubtitle: 'حمام مغربي تقليدي بالأعشاب والزيوت العطرية، مساج استرخائي، مكياج وتسريحات الشعر.',
      ctaText: 'احجزي موعدكِ الآن',
      phoneNumber: '+212 537 665 544',
      addressAr: 'حي السويسي، الرباط',
      sections: []
    }
  },

  // ==========================================
  // 8. PROFESSIONAL SERVICES (Additional Category)
  // ==========================================
  {
    id: 'serv-01',
    categoryId: 'services',
    nameAr: 'مكتب المحاماة والاستشارات - Cabinet Legal',
    nameFr: 'Cabinet Legal Business & Law',
    taglineAr: 'الدفاع عن حقوقك وتقديم الاستشارات القانونية السليمة',
    descriptionAr: 'تصميم رسمي ومحترم لمكاتب المحامين، الخبراء القضائيين، والمستشارين القانونيين مع طلب استشارة.',
    rating: 5.0,
    reviewsCount: 51,
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    desktopPreviewImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    features: ['طلب استشارة قانونية أونلاين', 'مجالات الاختصاص القانوني', 'تحديد موعد بالمكتب', 'سجل القضايا المكتسبة'],
    colorPalette: {
      primary: '#1E293B',
      secondary: '#0F172A',
      accent: '#3B82F6',
      bg: '#F8FAFC'
    },
    estimatedDeliveryDays: 3,
    priceMAD: 2490,
    demoContent: {
      heroTitle: 'حلول قانونية حاسمة لحماية استثماراتك وشركتك',
      heroSubtitle: 'مساعدة قانونية موثوقة في القانون التجاري، العقاري، وشؤون الشغل والنزاعات.',
      ctaText: 'طلب استشارة قانونية',
      phoneNumber: '+212 522 221 100',
      addressAr: 'شارع عبد المؤمن، الدار البيضاء',
      sections: []
    }
  }
];

export const customizationAddons = [
  {
    id: 'addon-domain',
    nameAr: 'اسم نطاق خاص (.ma أو .com) لمدة سنة كاملة',
    descriptionAr: 'نحجز لك نطاق موقعك باسم شركتك الرسمي مع حماية الخصوصية.',
    priceMAD: 200,
    recommended: true
  },
  {
    id: 'addon-lang',
    nameAr: 'تعدد اللغات (عربية + فرنسية + إنجليزية)',
    descriptionAr: 'ترجمة احترافية كاملة للمحتوى مع زر التحويل السريع بين اللغات.',
    priceMAD: 400,
    recommended: true
  },
  {
    id: 'addon-whatsapp',
    nameAr: 'ربط الواتساب التفاعلي مع إشعارات أوتوماتيكية',
    descriptionAr: 'الطلبات والمواعيد تصلك مباشرة في هاتف الواتساب مع زر شات شنائط.',
    priceMAD: 300,
    recommended: true
  },
  {
    id: 'addon-seo',
    nameAr: 'تهيئة محركات البحث SEO وتوثيق Google Maps',
    descriptionAr: 'تسجيل موقعك وعيادتك/مطعمك على جوجل ماب لتظهر للعملاء القريبين.',
    priceMAD: 350,
    recommended: false
  },
  {
    id: 'addon-logo',
    nameAr: 'تصميم لوجو وشعار احترافي لمشروعك',
    descriptionAr: 'تصميم شعار عصري وبصمة بصرية مميزة تطابق مجال نشاطك.',
    priceMAD: 450,
    recommended: false
  }
];
