/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "مخبز الحرملين",
  tagline: "عيش طازة من الفرن… وحلويات بيتي",
  about: "مخبز بيعمل عيش وحلويات طازة كل يوم — اطلب من المنيو ويوصلك.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/cover.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ٦ الصبح لـ ١١ بالليل",
  slug: "bakery",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المحل بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#b45309" },   // لون المطعم (الذهبي الافتراضي)
  deliveryFee: 15,                // رسوم التوصيل (لأول منطقة في القائمة)
  minOrder: 60,                   // أقل قيمة للتوصيل
  prepTime: 25,                   // دقائق التحضير (بتتحسب في «حالًا» ومواعيد الاستلام)
  zones: [                        // مناطق التوصيل ورسوم كل منطقة
    { name: "سموحة", fee: 15 },
    { name: "سيدي جابر", fee: 20 },
    { name: "الأزاريطة", fee: 20 },
    { name: "العصافرة", fee: 30 }
  ],
  payment: { cashOnDelivery: true, onlineUrl: "" },  // سيب onlineUrl فاضي لو الدفع كاش بس
  categories: [
    { id: "bread", name: "عيش", short: "عيش" },
    { id: "sweets", name: "حلويات", short: "حلويات" },
    { id: "cakes", name: "تورت وكيك", short: "تورت" }
  ],
  items: [
    { id: "baladi", cat: "bread", name: "عيش بلدي", price: 5, img: "photos/baladi.jpg", desc: "عيش بلدي طازة من الفرن — بيتخبز كل يوم." },
    { id: "fino", cat: "bread", name: "عيش فينو", price: 4, img: "photos/fino.jpg", desc: "فينو طري — مناسب للساندوتشات." },
    { id: "croissant", cat: "sweets", name: "كرواسون سادة", price: 18, img: "photos/croissant.jpg", desc: "كرواسون زبدة طازة." },
    { id: "choccake", cat: "cakes", name: "كيك شوكولاتة", price: 120, img: "photos/choccake.jpg", desc: "كيك شوكولاتة طبقات — يتقطع ٨ قطع." },
    { id: "biscuit", cat: "sweets", name: "بسكويت برتقال", price: 60, img: "photos/biscuit.jpg", desc: "بسكويت برتقال بالكيلو." },
    { id: "strawcake", cat: "cakes", name: "تورتة فراولة", price: 250, img: "photos/strawcake.jpg", desc: "تورتة فراولة طازة — تتعمل على الطلب." },
    { id: "kahk", cat: "sweets", name: "كحك عجوة", price: 180, img: "photos/kahk.jpg", desc: "كحك عجوة بالكيلو — معمول بالسمن البلدي." },
    { id: "petitfour", cat: "sweets", name: "بيتيفور مشكل", price: 200, img: "photos/petitfour.jpg", desc: "بيتيفور مشكل — تشكيلة للحلويات والمناسبات." }
  ]
};

window.RESTAURANT = RESTAURANT;
