/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "أسماك النخلة",
  tagline: "سمك طازة… يتشوى على الطلب",
  about: "محل أسماك طازة بيتشوى ويتقلي على الطلب — اطلب من المنيو ويوصلك.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/cover.jpg",
  phone: "01000000000",
  address: "الإسكندرية – الأنفوشي",
  hours: "يوميًا من ١١ الصبح لـ ١ بعد منتصف الليل",
  slug: "fish",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المحل بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#0284c7" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "grill", name: "مشوي", short: "مشوي" },
    { id: "fried", name: "مقلي", short: "مقلي" },
    { id: "sea", name: "جمبري وسي فود", short: "سي فود" }
  ],
  items: [
    { id: "tilapia", cat: "fried", name: "بلطي", price: 85, img: "photos/tilapia.jpg", desc: "بلطي مقلي طازة — يتقدم مع أرز وسلطة." },
    { id: "bass", cat: "grill", name: "قاروص", price: 190, img: "photos/bass.jpg", desc: "قاروص مشوي بالليمون والزعتر." },
    { id: "shrimp", cat: "sea", name: "جمبري وسط", price: 380, img: "photos/shrimp.jpg", desc: "جمبري وسط مشوي بالثوم والليمون — بالكيلو." },
    { id: "sardine", cat: "grill", name: "سردين", price: 90, img: "photos/sardine.jpg", desc: "سردين مشوي على الفحم — بالكيلو." },
    { id: "mackerel", cat: "grill", name: "ماكريل", price: 120, img: "photos/mackerel.jpg", desc: "ماكريل مشوي — سمكة كاملة على الجريل." }
  ]
};

window.RESTAURANT = RESTAURANT;
