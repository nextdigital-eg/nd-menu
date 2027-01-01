/* سكيتو كافيه — نسخة احتياطية محلية */
const RESTAURANT = {
  "slug": "sketo",
  "name": "سكيتو كافيه",
  "tagline": "كافيه وشيشة — دريم جولد، سيدي جابر",
  "about": "كافيه في كمبوند دريم جولد على شارع النصر — قهوة على الأصول، مشروبات باردة، حلويات وشيشة. فاتح ٢٤ ساعة.",
  "logo": "https://nextdigital-eg.github.io/nd-menu/sketo/crest-lockup.webp",
  "cover": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-01.jpg",
  "address": "كمبوند دريم جولد، شارع النصر (عادل أبو زهرة)، عزبة النزهة، سيدي جابر، الإسكندرية",
  "hours": "فاتح ٢٤ ساعة، طول الأسبوع",
  "api": "https://nd-menu-api.wageb-eg.workers.dev",
  "whatsapp": "201022212411",
  "phone": "01022212411",
  "currency": "ج.م",
  "theme": {
    "accent": "#c9a227"
  },
  "deliveryFee": 20,
  "minOrder": 75,
  "prepTime": 30,
  "zones": [
    {
      "name": "سيدي جابر",
      "fee": 15
    },
    {
      "name": "سموحة",
      "fee": 20
    },
    {
      "name": "العصافرة",
      "fee": 30
    },
    {
      "name": "المنتزه",
      "fee": 35
    }
  ],
  "payment": {
    "cashOnDelivery": true,
    "onlineUrl": ""
  },
  "categories": [
    {
      "id": "hot",
      "name": "مشروبات ساخنة",
      "short": "ساخن"
    },
    {
      "id": "coffee",
      "name": "قهوة",
      "short": "قهوة"
    },
    {
      "id": "iced",
      "name": "آيس كوفي",
      "short": "آيس"
    },
    {
      "id": "cocktail",
      "name": "كوكتيل وفراب",
      "short": "كوكتيل"
    },
    {
      "id": "fresh",
      "name": "عصائر طبيعية",
      "short": "عصائر"
    },
    {
      "id": "milkshake",
      "name": "ميلك شيك",
      "short": "ميلك"
    },
    {
      "id": "smoothies",
      "name": "سموذي",
      "short": "سموذي"
    },
    {
      "id": "desserts",
      "name": "حلويات",
      "short": "حلويات"
    },
    {
      "id": "shisha",
      "name": "شيشة",
      "short": "شيشة"
    },
    {
      "id": "meat",
      "name": "ركن اللحوم",
      "short": "لحوم"
    },
    {
      "id": "shaabi",
      "name": "ركن الشعب",
      "short": "شعب"
    },
    {
      "id": "roqan",
      "name": "ركن الروقان",
      "short": "روقان"
    },
    {
      "id": "plates",
      "name": "أطباق",
      "short": "أطباق"
    },
    {
      "id": "extras",
      "name": "إضافات",
      "short": "إضافات"
    }
  ],
  "items": [
    {
      "id": "coffee-1",
      "cat": "coffee",
      "name": "قهوة تركي",
      "price": 28,
      "desc": "تركي أصلي على الأصول.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/tcup-01.jpg.webp",
      "options": []
    },
    {
      "id": "coffee-2",
      "cat": "coffee",
      "name": "تركي محوج",
      "price": 30,
      "desc": "بنكهة الهيل والقرنفل.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/tcup-02.jpg.webp",
      "options": []
    },
    {
      "id": "coffee-3",
      "cat": "coffee",
      "name": "قهوة دوبل",
      "price": 35,
      "desc": "جرعة مضاعفة من النكهة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/tcup-01.jpg.webp",
      "options": []
    },
    {
      "id": "coffee-4",
      "cat": "coffee",
      "name": "قهوة فرنساوي",
      "price": 30,
      "desc": "ناعمة ومتوازنة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-01.jpg.webp",
      "options": []
    },
    {
      "id": "coffee-5",
      "cat": "coffee",
      "name": "قهوة بندق",
      "price": 40,
      "desc": "بنكهة البندق المحمص.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-02.jpg.webp",
      "options": []
    },
    {
      "id": "coffee-6",
      "cat": "coffee",
      "name": "قهوة نوتيلا",
      "price": 40,
      "desc": "غنية بطعم النوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mocha-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-1",
      "cat": "coffee",
      "name": "سبريسو S",
      "price": 40,
      "desc": "جرعة سنجل قوية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-03.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-2",
      "cat": "coffee",
      "name": "سبريسو D",
      "price": 45,
      "desc": "جرعة دوبل مركّزة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-3",
      "cat": "coffee",
      "name": "مكياتو S",
      "price": 50,
      "desc": "اسبريسو مع لمسة فوم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cortado-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-4",
      "cat": "coffee",
      "name": "مكياتو D",
      "price": 60,
      "desc": "دوبل ماكياتو كريمي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cortado-02.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-5",
      "cat": "coffee",
      "name": "لاتيه",
      "price": 50,
      "desc": "حليب مبخّر ناعم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-6",
      "cat": "coffee",
      "name": "موكا",
      "price": 50,
      "desc": "اسبريسو وشوكولاتة وحليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mocha-02.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-7",
      "cat": "coffee",
      "name": "موكا نوتيلا",
      "price": 50,
      "desc": "موكا بنكهة النوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mocha-03.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-8",
      "cat": "coffee",
      "name": "سبانيش موكا",
      "price": 50,
      "desc": "تركيبة موكا خاصة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mocha-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-9",
      "cat": "coffee",
      "name": "كابتشينو",
      "price": 50,
      "desc": "فوم حريري فوق اسبريسو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-02.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-10",
      "cat": "coffee",
      "name": "فلات وايت",
      "price": 50,
      "desc": "Flat White بقوام مخملي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-03.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-11",
      "cat": "coffee",
      "name": "نسكافيه",
      "price": 40,
      "desc": "قهوة الصباح المثالية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-02.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-12",
      "cat": "coffee",
      "name": "هامر هيد",
      "price": 50,
      "desc": "تركيبة المحل الخاصة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-03.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-13",
      "cat": "coffee",
      "name": "امريكان كوفي",
      "price": 50,
      "desc": "قهوة بطابع مميز.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-01.jpg.webp",
      "options": []
    },
    {
      "id": "espresso-14",
      "cat": "coffee",
      "name": "صولا كوفي",
      "price": 55,
      "desc": "قهوة باردة بنكهة الكولا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-02.jpg.webp",
      "options": []
    },
    {
      "id": "cortado-1",
      "cat": "coffee",
      "name": "كورتادو بلاك",
      "price": 40,
      "desc": "كورتادو سادة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cortado-03.jpg.webp",
      "options": []
    },
    {
      "id": "cortado-2",
      "cat": "coffee",
      "name": "كورتادو فلات",
      "price": 45,
      "desc": "بقوام Flat ناعم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cortado-01.jpg.webp",
      "options": []
    },
    {
      "id": "cortado-3",
      "cat": "coffee",
      "name": "كورتادو",
      "price": 50,
      "desc": "اسبريسو متوازن مع حليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cortado-02.jpg.webp",
      "options": []
    },
    {
      "id": "cortado-4",
      "cat": "coffee",
      "name": "أفوكادو كوفي",
      "price": 60,
      "desc": "أفوكادو كريمي مع قهوة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/avocado-01.jpg.webp",
      "options": []
    },
    {
      "id": "cortado-5",
      "cat": "coffee",
      "name": "كون بانا",
      "price": 60,
      "desc": "قهوة بنكهة الموز.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-1",
      "cat": "hot",
      "name": "شاي باكيت زردة",
      "price": 15,
      "desc": "شاي كلاسيك.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/tea-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-2",
      "cat": "hot",
      "name": "شاي فواكه",
      "price": 25,
      "desc": "شاي بنكهة الفواكه.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/tea-02.jpg.webp",
      "options": []
    },
    {
      "id": "hot-3",
      "cat": "hot",
      "name": "شاي لاتيه",
      "price": 30,
      "desc": "شاي بالحليب الكريمي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-03.jpg.webp",
      "options": []
    },
    {
      "id": "hot-4",
      "cat": "hot",
      "name": "أعشاب",
      "price": 20,
      "desc": "مشروب أعشاب طبيعي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/herbal-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-5",
      "cat": "hot",
      "name": "كوكتيل أعشاب",
      "price": 25,
      "desc": "بلسون / نعناع / كركديه.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/herbal-02.jpg.webp",
      "options": []
    },
    {
      "id": "hot-6",
      "cat": "hot",
      "name": "قرفة / جنزبيل",
      "price": 25,
      "desc": "ساخن بالماء.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/herbal-03.jpg.webp",
      "options": []
    },
    {
      "id": "hot-7",
      "cat": "hot",
      "name": "قرفة / جنزبيل حليب",
      "price": 30,
      "desc": "ساخن بالحليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-02.jpg.webp",
      "options": []
    },
    {
      "id": "hot-8",
      "cat": "hot",
      "name": "كوفي ميكس",
      "price": 25,
      "desc": "قهوة سريعة كريمية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-9",
      "cat": "hot",
      "name": "فيتامين C",
      "price": 30,
      "desc": "برتقال + ليمون + عسل + قرفة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/herbal-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-10",
      "cat": "hot",
      "name": "سحلب مكسرات",
      "price": 40,
      "desc": "سحلب بالمكسرات.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-03.jpg.webp",
      "options": []
    },
    {
      "id": "hot-11",
      "cat": "hot",
      "name": "سحلب فواكه",
      "price": 40,
      "desc": "سحلب بالفواكه.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-01.jpg.webp",
      "options": []
    },
    {
      "id": "hot-12",
      "cat": "hot",
      "name": "سحلب نوتيلا",
      "price": 40,
      "desc": "سحلب بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-02.jpg.webp",
      "options": []
    },
    {
      "id": "hot-13",
      "cat": "hot",
      "name": "سحلب لوتس",
      "price": 40,
      "desc": "سحلب بنكهة اللوتس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-03.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-1",
      "cat": "hot",
      "name": "هوت نوتيلا",
      "price": 45,
      "desc": "شوكولاتة ساخنة بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-01.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-2",
      "cat": "hot",
      "name": "هوت وايت شوكليت",
      "price": 45,
      "desc": "شوكولاتة بيضاء كريمية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-02.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-3",
      "cat": "hot",
      "name": "هوت شوكليت",
      "price": 45,
      "desc": "شوكولاتة ساخنة كلاسيك.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-03.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-4",
      "cat": "hot",
      "name": "هوت شوكليت جيرسي",
      "price": 50,
      "desc": "بحليب الجيرسي الغني.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-01.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-5",
      "cat": "hot",
      "name": "هوت سيدر",
      "price": 35,
      "desc": "مشروب ساخن دافئ.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-02.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-6",
      "cat": "hot",
      "name": "هوت شوكليت اوريو",
      "price": 50,
      "desc": "شوكولاتة مورو غنية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-03.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-7",
      "cat": "hot",
      "name": "هوت سنيكرز",
      "price": 50,
      "desc": "ستيكرز ساخن كريمي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sahlab-01.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-8",
      "cat": "hot",
      "name": "هوت أوريو",
      "price": 50,
      "desc": "شوكولاتة بطعم الأوريو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-01.jpg.webp",
      "options": []
    },
    {
      "id": "chocolate-9",
      "cat": "hot",
      "name": "هوت شوكليت مارشميلو",
      "price": 60,
      "desc": "مع مارشميلو ذائب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/hotchoc-02.jpg.webp",
      "options": []
    },
    {
      "id": "iced-1",
      "cat": "iced",
      "name": "موهيتو",
      "price": 50,
      "desc": "ليمون ونعناع منعش.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mojito-01.jpg.webp",
      "options": []
    },
    {
      "id": "iced-2",
      "cat": "iced",
      "name": "موهيتو بلو سكاي",
      "price": 50,
      "desc": "موهيتو بنكهة البلو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mojito-02.jpg.webp",
      "options": []
    },
    {
      "id": "iced-3",
      "cat": "iced",
      "name": "صن شاين",
      "price": 45,
      "desc": "مشروب مثلج منعش.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cocktail-01.jpg.webp",
      "options": []
    },
    {
      "id": "iced-4",
      "cat": "iced",
      "name": "شيري كولا",
      "price": 50,
      "desc": "كولا بنكهة الكرز.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cocktail-02.jpg.webp",
      "options": []
    },
    {
      "id": "iced-5",
      "cat": "iced",
      "name": "آيس لاتيه",
      "price": 50,
      "desc": "لاتيه مثلج كريمي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-01.jpg.webp",
      "options": []
    },
    {
      "id": "iced-6",
      "cat": "iced",
      "name": "آيس موكا",
      "price": 55,
      "desc": "موكا باردة شوكولاتية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mocha-02.jpg.webp",
      "options": []
    },
    {
      "id": "iced-7",
      "cat": "iced",
      "name": "آيس شوكليت",
      "price": 50,
      "desc": "شوكولاتة باردة غنية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/icedchoc-01.jpg.webp",
      "options": []
    },
    {
      "id": "iced-8",
      "cat": "iced",
      "name": "آيس كوفي",
      "price": 50,
      "desc": "قهوة باردة منعشة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/iced-01.jpg.webp",
      "options": []
    },
    {
      "id": "iced-9",
      "cat": "iced",
      "name": "آيس كابتشينو",
      "price": 50,
      "desc": "كابتشينو مثلج بفوم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/latte-02.jpg.webp",
      "options": []
    },
    {
      "id": "iced-10",
      "cat": "iced",
      "name": "آيس نسكافيه",
      "price": 50,
      "desc": "نسكافيه مثلج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/espresso-03.jpg.webp",
      "options": []
    },
    {
      "id": "soda-1",
      "cat": "iced",
      "name": "مياه غازية",
      "price": 35,
      "desc": "بيبسي / سفن / ميرندا",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cola-01.jpg.webp",
      "options": []
    },
    {
      "id": "soda-2",
      "cat": "iced",
      "name": "دايت",
      "price": 35,
      "desc": "صودا دايت.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cola-02.jpg.webp",
      "options": []
    },
    {
      "id": "soda-3",
      "cat": "iced",
      "name": "فيروز / بريل",
      "price": 35,
      "desc": "مشروبات منعشة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cola-03.jpg.webp",
      "options": []
    },
    {
      "id": "soda-4",
      "cat": "iced",
      "name": "ريد بول",
      "price": 75,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/energy-01.jpg.webp",
      "options": []
    },
    {
      "id": "soda-5",
      "cat": "iced",
      "name": "مياه صغيرة",
      "price": 10,
      "desc": "مياه معدنية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/water-01.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-1",
      "cat": "cocktail",
      "name": "زبادي فواكه",
      "price": 50,
      "desc": "زبادي + مانجو + فراولة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/yogurt-01.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-2",
      "cat": "cocktail",
      "name": "فلوريدا",
      "price": 60,
      "desc": "مانجو + فراولة + جوافة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cocktail-03.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-3",
      "cat": "cocktail",
      "name": "هاي ميكس",
      "price": 60,
      "desc": "موز + مانجو + كيوي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-01.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-4",
      "cat": "cocktail",
      "name": "كازابلانكا",
      "price": 60,
      "desc": "جوافة + كيوي + مانجو + بلو + فانيليا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cocktail-01.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-5",
      "cat": "cocktail",
      "name": "باور ميكس",
      "price": 60,
      "desc": "فانيليا + بلح + عسل + حلاوة + لوتس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-02.jpg.webp",
      "options": []
    },
    {
      "id": "cocktail-6",
      "cat": "cocktail",
      "name": "بينا كولادا",
      "price": 50,
      "desc": "أناناس + فراولة + فانيليا + جوز هند",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cocktail-02.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-1",
      "cat": "cocktail",
      "name": "فرابيتشينو كوفي",
      "price": 50,
      "desc": "فرابتشينو قهوة كريمي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-01.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-2",
      "cat": "cocktail",
      "name": "فرابيتشينو اوريو",
      "price": 60,
      "desc": "فرابتشينو بالأوريو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-02.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-3",
      "cat": "cocktail",
      "name": "فرابيتشينو لوتس",
      "price": 50,
      "desc": "فرابتشينو بنكهة اللوتس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-03.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-4",
      "cat": "cocktail",
      "name": "فرابيتشينو نوتيلا",
      "price": 50,
      "desc": "فرابتشينو بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-01.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-5",
      "cat": "cocktail",
      "name": "فرابيتشينو كراميل",
      "price": 50,
      "desc": "فرابتشينو بالكراميل.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-02.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-6",
      "cat": "cocktail",
      "name": "فرابيتشينو فسدق",
      "price": 60,
      "desc": "فرابتشينو بالفسدق.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-03.jpg.webp",
      "options": []
    },
    {
      "id": "frappe-7",
      "cat": "cocktail",
      "name": "فرابيتشينو ميكس",
      "price": 60,
      "desc": "خلطة الشيف.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/frappe-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-1",
      "cat": "fresh",
      "name": "ليمون فريش",
      "price": 30,
      "desc": "ليمون طازج منعش.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-2",
      "cat": "fresh",
      "name": "ليمون نعناع",
      "price": 35,
      "desc": "ليمون مع نعناع طازج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-02.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-3",
      "cat": "fresh",
      "name": "ليمون بلو",
      "price": 40,
      "desc": "ليمون بنكهة البلو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-03.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-4",
      "cat": "fresh",
      "name": "برتقال فريش",
      "price": 35,
      "desc": "برتقال طازج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/orange-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-5",
      "cat": "fresh",
      "name": "برتقال بلو",
      "price": 40,
      "desc": "برتقال بنكهة البلو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/orange-02.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-6",
      "cat": "fresh",
      "name": "زبادي عسل",
      "price": 40,
      "desc": "زبادي مع عسل طبيعي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/yogurt-02.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-7",
      "cat": "fresh",
      "name": "فراولة",
      "price": 40,
      "desc": "عصير فراولة طازج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/strawberry-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-8",
      "cat": "fresh",
      "name": "جوافة",
      "price": 40,
      "desc": "عصير جوافة طازج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/guava-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-9",
      "cat": "fresh",
      "name": "بلح",
      "price": 50,
      "desc": "عصير بلح بالحليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/dates-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-10",
      "cat": "fresh",
      "name": "رمان",
      "price": 40,
      "desc": "عصير رمان طبيعي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/pomegranate-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-11",
      "cat": "fresh",
      "name": "بطيخ",
      "price": 40,
      "desc": "عصير بطيخ منعش.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/watermelon-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-12",
      "cat": "fresh",
      "name": "كيوي",
      "price": 50,
      "desc": "عصير كيوي طازج.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/kiwi-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-13",
      "cat": "fresh",
      "name": "مانجو",
      "price": 45,
      "desc": "مانجو طازجة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mango-01.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-14",
      "cat": "fresh",
      "name": "موز",
      "price": 40,
      "desc": "موز بالحليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-02.jpg.webp",
      "options": []
    },
    {
      "id": "fresh-15",
      "cat": "fresh",
      "name": "عصير مكسرات",
      "price": 50,
      "desc": "كوكتيل مكسرات بالحليب.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/nuts-02.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-1",
      "cat": "milkshake",
      "name": "ميلك اوريو",
      "price": 50,
      "desc": "ميلك شيك بالأوريو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-03.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-2",
      "cat": "milkshake",
      "name": "ميلك لوتس",
      "price": 45,
      "desc": "ميلك شيك باللوتس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-01.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-3",
      "cat": "milkshake",
      "name": "ميلك فسدق",
      "price": 65,
      "desc": "ميلك شيك بالفسدق.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-02.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-4",
      "cat": "milkshake",
      "name": "ميلك نوتيلا",
      "price": 45,
      "desc": "ميلك شيك بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-03.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-5",
      "cat": "milkshake",
      "name": "ميلك سنيكرز",
      "price": 55,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-01.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-6",
      "cat": "milkshake",
      "name": "ميلك مورو",
      "price": 65,
      "desc": "ميلك شيك مورو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-02.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-7",
      "cat": "milkshake",
      "name": "ميلك جيرسي",
      "price": 60,
      "desc": "بحليب الجيرسي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-03.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-8",
      "cat": "milkshake",
      "name": "ميلك تونيكز",
      "price": 55,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-02.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-9",
      "cat": "milkshake",
      "name": "ميلك هوموز",
      "price": 55,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-03.jpg.webp",
      "options": []
    },
    {
      "id": "milkshake-10",
      "cat": "milkshake",
      "name": "ميلك كومبو",
      "price": 60,
      "desc": "أوريو + توينكز + نوتيلا + مكسرات.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shake-03.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-1",
      "cat": "milkshake",
      "name": "ميلك بلوبيري",
      "price": 45,
      "desc": "حليب مع توت أزرق.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/berries-01.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-2",
      "cat": "milkshake",
      "name": "ميلك ليمون نعناع",
      "price": 45,
      "desc": "حليب بليمون ونعناع.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-01.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-3",
      "cat": "milkshake",
      "name": "ميلك ليمون بلو",
      "price": 50,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/milk-02.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-4",
      "cat": "milkshake",
      "name": "ميلك كيوي",
      "price": 60,
      "desc": "حليب بالكيوي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/kiwi-02.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-5",
      "cat": "milkshake",
      "name": "ميلك فراولة",
      "price": 45,
      "desc": "حليب بالفراولة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/strawberry-02.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-6",
      "cat": "milkshake",
      "name": "ميلك ميكس توت",
      "price": 45,
      "desc": "حليب بمكس التوت.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/berries-01.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-7",
      "cat": "milkshake",
      "name": "ميلك خوخ",
      "price": 45,
      "desc": "حليب بالخوخ.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/peach-01.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-8",
      "cat": "milkshake",
      "name": "ميلك اناناس",
      "price": 45,
      "desc": "حليب بالأناناس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/pineapple-01.jpg.webp",
      "options": []
    },
    {
      "id": "freshmilk-9",
      "cat": "milkshake",
      "name": "ميلك ريفو بلس",
      "price": 45,
      "desc": "جوافة + ليمون + نعناع فريش",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/milk-01.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-1",
      "cat": "smoothies",
      "name": "سموزي بلو بيري",
      "price": 40,
      "desc": "موز + بلوبيري.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-01.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-2",
      "cat": "smoothies",
      "name": "سموزي ليمون نعناع",
      "price": 40,
      "desc": "موز + ليمون + نعناع.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-3",
      "cat": "smoothies",
      "name": "سموزي ليمون بالو",
      "price": 45,
      "desc": "موز + ليمون + نعناع.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-4",
      "cat": "smoothies",
      "name": "سموزي بطيخ",
      "price": 45,
      "desc": "موز + بطيخ.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/watermelon-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-5",
      "cat": "smoothies",
      "name": "سموزي رمان",
      "price": 45,
      "desc": "موز + رمان.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/pomegranate-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-6",
      "cat": "smoothies",
      "name": "سموزي فراوله",
      "price": 50,
      "desc": "موز + فراولة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/strawberry-03.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-7",
      "cat": "smoothies",
      "name": "سموزي كيوي",
      "price": 45,
      "desc": "موز + كيوي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/kiwi-01.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-8",
      "cat": "smoothies",
      "name": "سموزي مانجو",
      "price": 45,
      "desc": "موز + مانجو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/mango-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-9",
      "cat": "smoothies",
      "name": "سموزي تفاح",
      "price": 45,
      "desc": "موز + تفاح.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-02.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-10",
      "cat": "smoothies",
      "name": "سموزي اناناس",
      "price": 45,
      "desc": "موز + أناناس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-01.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-11",
      "cat": "smoothies",
      "name": "سموزي ميكس توت",
      "price": 45,
      "desc": "موز + مكس توت.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-01.jpg.webp",
      "options": []
    },
    {
      "id": "smoothies-12",
      "cat": "smoothies",
      "name": "سموزي هالك",
      "price": 50,
      "desc": "خلطة هالك الخضراء.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-1",
      "cat": "desserts",
      "name": "فادج",
      "price": 65,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fudge-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-2",
      "cat": "desserts",
      "name": "فادج دبل",
      "price": 65,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fudge-03.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-3",
      "cat": "desserts",
      "name": "فادج لوتس",
      "price": 65,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fudge-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-4",
      "cat": "desserts",
      "name": "تشيز كيك",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cheesecake-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-5",
      "cat": "desserts",
      "name": "شوكليت فلوتس",
      "price": 60,
      "desc": "فواكه مغطاة بالشوكولاتة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cake-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-6",
      "cat": "desserts",
      "name": "براونيز",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/brownie-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-7",
      "cat": "desserts",
      "name": "شوكليت سبيشيال",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/brownie-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-8",
      "cat": "desserts",
      "name": "شوكليت فوندو",
      "price": 60,
      "desc": "فواكه مغطاة بالشوكولاتة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cake-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-9",
      "cat": "desserts",
      "name": "أوريو مادنس",
      "price": 60,
      "desc": "حلى أوريو غني.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cake-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-10",
      "cat": "desserts",
      "name": "بانانا اسبريت",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/banana-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-11",
      "cat": "desserts",
      "name": "جيلي",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/jelly-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-12",
      "cat": "desserts",
      "name": "أرز باللبن",
      "price": 25,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/ricepudding-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-13",
      "cat": "desserts",
      "name": "كوب جاك",
      "price": 50,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fruitcup-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-14",
      "cat": "desserts",
      "name": "مولتن كيك",
      "price": 60,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/molten-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-15",
      "cat": "desserts",
      "name": "مولتن كيك نوتيلا",
      "price": 65,
      "desc": "أم علي بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-16",
      "cat": "desserts",
      "name": "ريد فيلفت",
      "price": 70,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/redvelvet-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-17",
      "cat": "desserts",
      "name": "أم علي مكسرات",
      "price": 50,
      "desc": "أم علي بالمكسرات.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-18",
      "cat": "desserts",
      "name": "أم علي فواكه",
      "price": 55,
      "desc": "أم علي بالفواكه.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-19",
      "cat": "desserts",
      "name": "أم علي نوتيلا",
      "price": 50,
      "desc": "أم علي بالنوتيلا.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-20",
      "cat": "desserts",
      "name": "أم علي ميكس شوكليت",
      "price": 55,
      "desc": "بمكس الشوكولاتة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-21",
      "cat": "desserts",
      "name": "أم علي VIP",
      "price": 60,
      "desc": "نوتيلا + وايت + توينكز + هوهوز + أوريو.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omali-02.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-22",
      "cat": "desserts",
      "name": "فروت سلاد",
      "price": 40,
      "desc": "تشكيلة فواكه طازجة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fruitsalad-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-23",
      "cat": "desserts",
      "name": "اوريو مادلز",
      "price": 65,
      "desc": "حلى أوريو غني.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cake-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-24",
      "cat": "desserts",
      "name": "آيس كريم",
      "price": 40,
      "desc": "كرات آيس كريم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/icecream-01.jpg.webp",
      "options": []
    },
    {
      "id": "desserts-25",
      "cat": "desserts",
      "name": "كوب جاك فروت",
      "price": 55,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fruitcup-02.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-1",
      "cat": "shisha",
      "name": "شيشة سلوم",
      "price": 15,
      "desc": "تركيبة سلوم.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-2",
      "cat": "shisha",
      "name": "شيشة قص",
      "price": 15,
      "desc": "تركيبة خاصة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-02.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-3",
      "cat": "shisha",
      "name": "شيشة فواكه",
      "price": 65,
      "desc": "نكهة فواكه.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-4",
      "cat": "shisha",
      "name": "شيشة مغربي",
      "price": 40,
      "desc": "معسل مغربي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-5",
      "cat": "shisha",
      "name": "شيشة فاخر",
      "price": 70,
      "desc": "تركيبة فاخرة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-02.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-6",
      "cat": "shisha",
      "name": "شيشة ميكس",
      "price": 65,
      "desc": "خلطة نكهات.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-7",
      "cat": "shisha",
      "name": "شيشة VIP آيس",
      "price": 75,
      "desc": "نكهة فاخرة مع آيس.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "shisha-8",
      "cat": "shisha",
      "name": "إضافة حجر",
      "price": 50,
      "desc": "تغيير حجر.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-02.jpg.webp",
      "options": []
    },
    {
      "id": "meat-1",
      "cat": "meat",
      "name": "كبدة إسكندراني",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/liver-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-2",
      "cat": "meat",
      "name": "كبدة مشوية",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/liver-2313686.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-3",
      "cat": "meat",
      "name": "سجق مشوي",
      "price": 25,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sausage-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-4",
      "cat": "meat",
      "name": "كفتة",
      "price": 25,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/kofta.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-5",
      "cat": "meat",
      "name": "برجر لحم",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/burger-classic.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-6",
      "cat": "meat",
      "name": "شيدر مقلية",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cheese-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-7",
      "cat": "meat",
      "name": "تركي مقلية",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cheese-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-8",
      "cat": "meat",
      "name": "سجق بصوص",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sausage-03.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-9",
      "cat": "meat",
      "name": "استربس حار",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/strips-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-10",
      "cat": "meat",
      "name": "فراخ بانيه بلدي",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/breading-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-11",
      "cat": "meat",
      "name": "فراخ بانيه كرسبي",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/breading-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "meat-12",
      "cat": "meat",
      "name": "شيش طاوق",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shish-tawook.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "shaabi-1",
      "cat": "shaabi",
      "name": "بطاطس",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/fries.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "shaabi-2",
      "cat": "shaabi",
      "name": "بيض سادة",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/egg-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "shaabi-3",
      "cat": "shaabi",
      "name": "بيض بالبسطرمة",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/egg-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "shaabi-4",
      "cat": "shaabi",
      "name": "بيض بالسجق",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/egg-03.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-1",
      "cat": "roqan",
      "name": "حلاوة كريمة",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/halva-04.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-2",
      "cat": "roqan",
      "name": "حلاوة مربى",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/halva-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-3",
      "cat": "roqan",
      "name": "كريمة بالعسل",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/halva-05.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-4",
      "cat": "roqan",
      "name": "جبنة تركي",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cheese-03.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-5",
      "cat": "roqan",
      "name": "لانشون حلواني",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/coldcuts-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-6",
      "cat": "roqan",
      "name": "بسطرمة",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/coldcuts-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-7",
      "cat": "roqan",
      "name": "كيري",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/cheese-02.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-8",
      "cat": "roqan",
      "name": "بيفي بقري",
      "price": 15,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/coldcuts-01.jpg.webp",
      "options": [
        {
          "name": "نوع العيش",
          "type": "single",
          "choices": [
            {
              "name": "شامي",
              "price": 0
            },
            {
              "name": "بيتي بان",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "roqan-9",
      "cat": "roqan",
      "name": "باتيه جبنه",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/croissant-01.jpg.webp",
      "options": []
    },
    {
      "id": "roqan-10",
      "cat": "roqan",
      "name": "كرواسون شوكولاته",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/croissant-03.jpg.webp",
      "options": []
    },
    {
      "id": "plates-1",
      "cat": "plates",
      "name": "طبق كبدة",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/liver-03.jpg.webp",
      "options": []
    },
    {
      "id": "plates-2",
      "cat": "plates",
      "name": "طبق سجق",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/sausageplate-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-3",
      "cat": "plates",
      "name": "طبق بيض بالبطاطس",
      "price": 20,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/egg-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-4",
      "cat": "plates",
      "name": "طبق بيض أومليت",
      "price": 30,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omelette-02.jpg.webp",
      "options": []
    },
    {
      "id": "plates-5",
      "cat": "plates",
      "name": "طبق بيض بالبسطرمة",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omelette-03.jpg.webp",
      "options": []
    },
    {
      "id": "plates-6",
      "cat": "plates",
      "name": "طبق بيض بالسجق",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/omelette-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-7",
      "cat": "plates",
      "name": "طبق فول بالسجق",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/foul-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-8",
      "cat": "plates",
      "name": "طبق فول بالبيض",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/foul-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-9",
      "cat": "plates",
      "name": "أندومي",
      "price": 25,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/noodles-01.jpg.webp",
      "options": []
    },
    {
      "id": "plates-10",
      "cat": "plates",
      "name": "أندومي فاهيتا",
      "price": 35,
      "desc": "",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/noodles-02.jpg.webp",
      "options": []
    },
    {
      "id": "extras-1",
      "cat": "extras",
      "name": "إضافة حليب",
      "price": 5,
      "desc": "حليب إضافي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/milk-01.jpg.webp",
      "options": []
    },
    {
      "id": "extras-2",
      "cat": "extras",
      "name": "إضافة فليفر",
      "price": 5,
      "desc": "نكهة إضافية.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/milk-03.jpg.webp",
      "options": []
    },
    {
      "id": "extras-3",
      "cat": "extras",
      "name": "إضافة آيس",
      "price": 5,
      "desc": "ثلج إضافي.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/icecream-01.jpg.webp",
      "options": []
    },
    {
      "id": "extras-4",
      "cat": "extras",
      "name": "إضافة قرفة",
      "price": 5,
      "desc": "رشة قرفة.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/shlounge-01.jpg.webp",
      "options": []
    },
    {
      "id": "extras-5",
      "cat": "extras",
      "name": "إضافة ليمون",
      "price": 5,
      "desc": "شريحة ليمون.",
      "img": "https://nextdigital-eg.github.io/nd-menu/sketo/photos/lib/lemon-01.jpg.webp",
      "options": []
    }
  ],
  "updatedAt": 1798764656367,
  "payNumber": "01098765432",
  "payments": [
    {
      "id": "cash",
      "name": "كاش عند الاستلام",
      "kind": "cash",
      "enabled": true,
      "detail": "ادفع كاش للمندوب أو في الفرع."
    },
    {
      "id": "vodafone",
      "name": "فودافون كاش",
      "kind": "wallet",
      "enabled": true,
      "detail": "",
      "number": "01098765432"
    },
    {
      "id": "instapay",
      "name": "إنستاباي",
      "kind": "instapay",
      "enabled": true,
      "detail": "",
      "number": "sketo@instapay"
    },
    {
      "id": "visa",
      "name": "فيزا عند الاستلام",
      "kind": "card",
      "enabled": true,
      "detail": "ماكينة المندوب — فيزا أو ماستر كارد."
    }
  ],
  "cardFooter": "SKETO · COFFEE ROASTERS & LADIES LOUNGE",
  "cardImage": "",
  "cardAr": "سكيتو كافيه",
  "cardEn": "SKETO",
  "cardSub": "COFFEE ROASTERS & LADIES LOUNGE",
  "logoMark": "https://nextdigital-eg.github.io/nd-menu/sketo/crest-mark.webp",
  "cardBackEn": "SKETO CAFE",
  "tablesClosed": []
};
window.RESTAURANT = RESTAURANT;
