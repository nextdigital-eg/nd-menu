/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "حلواني النخلة",
  tagline: "حلويات شرقية طازة… على الأصول",
  about: "حلواني بيعمل الحلويات الشرقية طازة كل يوم — اطلب من المنيو ويوصلك.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/cover.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ١٠ الصبح لـ ١٢ بالليل",
  slug: "sweets",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المحل بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#7e22ce" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "arabic", name: "حلويات شرقية", short: "شرقية" },
    { id: "cakes", name: "كيك وبسكويت", short: "كيك" }
  ],
  items: [
    { id: "basbousa", cat: "arabic", name: "بسبوسة", price: 120, img: "photos/basbousa.jpg", desc: "بسبوسة سيمولينا بالسمن البلدي والفستق — بالكيلو." },
    { id: "baklava", cat: "arabic", name: "بقلاوة", price: 260, img: "photos/baklava.jpg", desc: "بقلاوة لفايف فستق — بالكيلو." },
    { id: "balah", cat: "arabic", name: "بلح الشام", price: 110, img: "photos/balah.jpg", desc: "بلح الشام مقلي ومغطي بالشربات — بالكيلو." },
    { id: "biscuit", cat: "cakes", name: "بسكويت شاي", price: 95, img: "photos/biscuit.jpg", desc: "بسكويت شاي طازة — يتقدم مع الشاي." },
    { id: "choccake", cat: "cakes", name: "كيك شوكولاتة", price: 220, img: "photos/choccake.jpg", desc: "كيك شوكولاتة طبقات — يتقطع ٨ قطع." }
  ]
};

window.RESTAURANT = RESTAURANT;
