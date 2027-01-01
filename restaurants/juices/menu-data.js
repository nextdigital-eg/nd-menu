/* ============================================================
   بيانات المطعم — الملف اللي بتتعدّل فيه (اسم، لوجو، أصناف، أسعار، صور، مناطق)
   ============================================================ */
const RESTAURANT = {
  name: "عصائر النخلة",
  tagline: "عصير طازة يتعصر على الطلب",
  about: "محل عصائر بيعصر الفاكهة على الطلب — من غير إضافات.",
  logo: "",                       // مثال: "photos/logo.png" — لو فاضي بيظهر أول حرف من الاسم
  cover: "photos/cover.jpg",
  phone: "01000000000",
  address: "الإسكندرية – سموحة",
  hours: "يوميًا من ٩ الصبح لـ ٢ بعد منتصف الليل",
  slug: "juices",           // معرّف المطعم في سجل الأوردرات (حروف إنجليزي صغيرة وشرطات)
  api: "https://nd-menu-api.wageb-eg.workers.dev",   // سيرفر سجل الأوردرات
  whatsapp: "201000000000",       // رقم واتساب المحل بالكود الدولي بدون +
  currency: "ج.م",
  theme: { accent: "#0e7490" },   // لون المطعم (الذهبي الافتراضي)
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
    { id: "juice", name: "عصائر", short: "عصائر" },
    { id: "other", name: "مشروبات تانية", short: "تانية" }
  ],
  items: [
    { id: "orange", cat: "juice", name: "عصير برتقال كبير", price: 45, img: "photos/orange.jpg", desc: "برتقال معصور على الطلب — كوباية كبيرة." },
    { id: "mango", cat: "juice", name: "عصير مانجو", price: 60, img: "photos/mango.jpg", desc: "مانجو طازة معصور — تقيل وطبيعي." },
    { id: "lemon", cat: "juice", name: "ليمون بالنعناع", price: 40, img: "photos/lemon.jpg", desc: "ليمون طازة بالنعناع والثلج." },
    { id: "cocktail", cat: "juice", name: "كوكتيل فواكه", price: 75, img: "photos/cocktail.jpg", desc: "خليط فواكه طازة في كوباية واحدة." },
    { id: "cane", cat: "juice", name: "عصير قصب", price: 30, img: "photos/cane.jpg", desc: "قصب معصور طازة — الكوباية الكبيرة." },
    { id: "avocado", cat: "juice", name: "سموذي أفوكادو", price: 90, img: "photos/avocado.jpg", desc: "أفوكادو مخفوق مع اللبن — تقيل ومشبع." },
    { id: "water", cat: "other", name: "مياه 600 مل", price: 10, img: "photos/water.jpg", desc: "زجاجة مياه معدنية ٦٠٠ مل." }
  ]
};

window.RESTAURANT = RESTAURANT;
