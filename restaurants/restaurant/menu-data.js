/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "مطعم البحر",
  tagline: "أكل بيتي ومشاوي… وطعم بلدي أصيل",
  about: "مطعم بيقدم وجبات وساندوتشات ومشاوي طازة كل يوم، وتقدر تطلب من المنيو على طول.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/hero.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ١٢ الظهر لـ ٢ بعد منتصف الليل",
  slug: "restaurant",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المطعم بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#c2410c" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "meals", name: "وجبات", short: "وجبات" },
    { id: "sandwiches", name: "ساندوتشات", short: "ساندوتشات" },
    { id: "grills", name: "مشاوي", short: "مشاوي" },
    { id: "starters", name: "مقبلات", short: "مقبلات" },
    { id: "drinks", name: "مشروبات", short: "مشروبات" }
  ],
  items: [
    { id: "koshary-big", cat: "meals", name: "كشري كبير", price: 55, img: "photos/koshary-big.jpg", desc: "طبق كشري بالعدس والأرز والمكرونة وصوص الطماطم والبصل المقرمش." },
    { id: "koshary-small", cat: "meals", name: "كشري صغير", price: 40, img: "photos/koshary-small.jpg", desc: "نفس الطبق بحجم أصغر — مناسب لطلب واحد." },
    { id: "shawarma-chicken", cat: "sandwiches", name: "شاورما فراخ", price: 95, img: "photos/shawarma-chicken.jpg", desc: "فراخ متبلة على السيخ مع تومية وبطاطس، في خبز طازة." },
    { id: "shawarma-meat", cat: "sandwiches", name: "شاورما لحمة", price: 120, img: "photos/shawarma-meat.jpg", desc: "لحم متتبل على السيخ مع طحينة ومخلل." },
    { id: "burger-double", cat: "sandwiches", name: "برجر دوبل", price: 140, img: "photos/burger.jpg", desc: "قطعتين لحم مع جبنة سايحة وصوص البيت." },
    { id: "grilled-quarter", cat: "grills", name: "فراخ مشوية ربع", price: 130, img: "photos/grilled-chicken.jpg", desc: "ربع فرخة مشوية على الفحم مع أرز وسلطة." },
    { id: "fries", cat: "starters", name: "بطاطس مقلية", price: 35, img: "photos/fries.jpg", desc: "بطاطس مقلية طازة ومقرمشة." },
    { id: "salad", cat: "starters", name: "سلطة كبيرة", price: 30, img: "photos/salad.jpg", desc: "سلطة خضرا طازة — تتقدم مع أي وجبة." },
    { id: "water", cat: "drinks", name: "مياه 600 مل", price: 10, img: "photos/water.jpg", desc: "زجاجة مياه معدنية ٦٠٠ مل." },
    { id: "soda", cat: "drinks", name: "بيبسي كانز", price: 20, img: "photos/soda.jpg", desc: "كانز مشروب غازي بارد." }
  ]
};

window.RESTAURANT = RESTAURANT;
