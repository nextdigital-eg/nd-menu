/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "كافيه النخلة",
  tagline: "قهوة على مزاجك… وحلويات تتاكل على طول",
  about: "كافيه بيقدم قهوة طازة ومشروبات وحلويات وساندوتشات، وتقدر تطلب من المنيو على طول.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/hero.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ٨ الصبح لـ ١ بعد منتصف الليل",
  slug: "cafe",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المطعم بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#7c2d12" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "hot", name: "قهوة ومشروبات سخنة", short: "سخنة" },
    { id: "cold", name: "مشروبات باردة", short: "باردة" },
    { id: "sweets", name: "حلويات", short: "حلويات" },
    { id: "food", name: "ساندوتشات", short: "ساندوتشات" }
  ],
  items: [
    { id: "turkish", cat: "hot", name: "قهوة تركي", price: 25, img: "photos/beans.jpg", desc: "قهوة تركي على الرمل — تقيلة وطعمها غامق." },
    { id: "espresso", cat: "hot", name: "إسبريسو دوبل", price: 40, img: "photos/espresso.jpg", desc: "شوتين إسبريسو من بن طازة." },
    { id: "cappuccino", cat: "hot", name: "كابتشينو", price: 55, img: "photos/cappuccino.jpg", desc: "إسبريسو مع رغوة لبن مخملية." },
    { id: "latte", cat: "hot", name: "لاتيه", price: 60, img: "photos/latte.jpg", desc: "إسبريسو مع لبن سايح ورسمة على الوش." },
    { id: "tea", cat: "hot", name: "شاي بالنعناع", price: 20, img: "photos/tea.jpg", desc: "شاي بالنعناع الطازة في كوباية زجاج." },
    { id: "mango", cat: "cold", name: "عصير مانجو", price: 65, img: "photos/mango.jpg", desc: "عصير مانجو طازة — يتعمل على الطلب." },
    { id: "water", cat: "cold", name: "مياه 600 مل", price: 10, img: "photos/water.jpg", desc: "زجاجة مياه معدنية ٦٠٠ مل." },
    { id: "croissant", cat: "sweets", name: "كرواسون", price: 45, img: "photos/croissant.jpg", desc: "كرواسون زبدة طازة من الفرن." },
    { id: "cheesecake", cat: "sweets", name: "تشيز كيك", price: 70, img: "photos/cheesecake.jpg", desc: "شريحة تشيز كيك بصوص التوت." },
    { id: "sandwich", cat: "food", name: "ساندويتش جبنة", price: 55, img: "photos/sandwich.jpg", desc: "جبنة مشوية في خبز طازة — يتقدم سخن." }
  ]
};

window.RESTAURANT = RESTAURANT;
