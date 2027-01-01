/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "ساندوتشات النخلة",
  tagline: "ساندوتشات تتلف على الطلب… وسخنة",
  about: "محل ساندوتشات بيعمل كل حاجة على الطلب — اطلب من المنيو ويوصلك سخن.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/cover.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ١٠ الصبح لـ ٢ بعد منتصف الليل",
  slug: "sandwiches",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المحل بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#d97706" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "sand", name: "ساندوتشات", short: "ساندوتشات" },
    { id: "sides", name: "مع الطلب", short: "مع الطلب" },
    { id: "drinks", name: "مشروبات", short: "مشروبات" }
  ],
  items: [
    { id: "falafel", cat: "sand", name: "ساندوتش فلافل", price: 20, img: "photos/falafel.jpg", desc: "فلافل مقلية على الطلب مع طحينة وسلطة." },
    { id: "shawarma", cat: "sand", name: "ساندوتش شاورما", price: 75, img: "photos/shawarma.jpg", desc: "شاورما فراخ مع تومية وبطاطس في خبز طازة." },
    { id: "sausage", cat: "sand", name: "ساندوتش سجق", price: 40, img: "photos/sausage.jpg", desc: "سجق مشوي مع بصل وفلفل." },
    { id: "burger", cat: "sand", name: "برجر لحم", price: 90, img: "photos/burger.jpg", desc: "برجر لحم مع جبنة وصوص البيت." },
    { id: "fries", cat: "sides", name: "بطاطس مقلية", price: 35, img: "photos/fries.jpg", desc: "بطاطس مقلية طازة." },
    { id: "salad", cat: "sides", name: "سلطة صغيرة", price: 25, img: "photos/salad.jpg", desc: "سلطة خضرا طازة." },
    { id: "mango", cat: "drinks", name: "عصير مانجا", price: 30, img: "photos/mango.jpg", desc: "عصير مانجو طازة." },
    { id: "water", cat: "drinks", name: "مياه 600 مل", price: 10, img: "photos/water.jpg", desc: "زجاجة مياه معدنية ٦٠٠ مل." }
  ]
};

window.RESTAURANT = RESTAURANT;
