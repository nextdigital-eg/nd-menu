/* سكيتو كافيه — نسخة احتياطية محلية */
const RESTAURANT = {
  "name": "سكيتو كافيه",
  "tagline": "كافيه وشيشة — دريم جولد، سيدي جابر",
  "about": "كافيه في كمبوند دريم جولد على شارع النصر — قهوة على الأصول، مشروبات باردة، حلويات وشيشة. فاتح ٢٤ ساعة.",
  "logo": "",
  "cover": "photos/cafe-interior-1.jpg",
  "address": "كمبوند دريم جولد، شارع النصر (عادل أبو زهرة)، عزبة النزهة، سيدي جابر، الإسكندرية",
  "hours": "فاتح ٢٤ ساعة، طول الأسبوع",
  "slug": "sketo",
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
      "id": "coffee",
      "name": "قهوة",
      "short": "قهوة"
    },
    {
      "id": "espresso",
      "name": "إسبريسو",
      "short": "إسبريسو"
    },
    {
      "id": "cortado",
      "name": "كورتادو",
      "short": "كورتادو"
    },
    {
      "id": "iced",
      "name": "آيس كوفي",
      "short": "آيس"
    },
    {
      "id": "chocolate",
      "name": "شوكولاتة",
      "short": "شوكولاتة"
    },
    {
      "id": "hot",
      "name": "مشروبات ساخنة",
      "short": "ساخن"
    },
    {
      "id": "cockatiel",
      "name": "كوكاتيل",
      "short": "كوكاتيل"
    },
    {
      "id": "frappe",
      "name": "فرابيتشينو",
      "short": "فراب"
    },
    {
      "id": "fresh",
      "name": "فريش",
      "short": "فريش"
    },
    {
      "id": "noodles-milk",
      "name": "نودلز لبن",
      "short": "نودلز"
    },
    {
      "id": "fresh-milk",
      "name": "لبن فريش",
      "short": "لبن"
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
      "img": "photos/coffee-cup-1.jpg",
      "options": []
    },
    {
      "id": "coffee-2",
      "cat": "coffee",
      "name": "تركي محوّج",
      "price": 28,
      "desc": "بنكهة الهيل والقرنفل.",
      "img": "photos/coffee-cup-2.jpg",
      "options": []
    },
    {
      "id": "coffee-3",
      "cat": "coffee",
      "name": "قهوة دوبل",
      "price": 35,
      "desc": "جرعة مضاعفة من النكهة.",
      "img": "photos/coffee-cup-3.jpg",
      "options": []
    },
    {
      "id": "coffee-4",
      "cat": "coffee",
      "name": "قهوة فرنساوي",
      "price": 30,
      "desc": "ناعمة ومتوازنة.",
      "img": "photos/espresso-1.jpg",
      "options": []
    },
    {
      "id": "coffee-5",
      "cat": "coffee",
      "name": "قهوة بندق",
      "price": 40,
      "desc": "بنكهة البندق المحمص.",
      "img": "photos/mocha-1.jpg",
      "options": []
    },
    {
      "id": "coffee-6",
      "cat": "coffee",
      "name": "قهوة نوتيلا",
      "price": 40,
      "desc": "غنية بطعم النوتيلا.",
      "img": "photos/coffee-cup-1.jpg",
      "options": []
    },
    {
      "id": "espresso-1",
      "cat": "espresso",
      "name": "اسبريسو S",
      "price": 40,
      "desc": "جرعة سنجل قوية.",
      "img": "photos/espresso-1.jpg",
      "options": []
    },
    {
      "id": "espresso-2",
      "cat": "espresso",
      "name": "اسبريسو D",
      "price": 45,
      "desc": "جرعة دوبل مركّزة.",
      "img": "photos/espresso-2.jpg",
      "options": []
    },
    {
      "id": "espresso-3",
      "cat": "espresso",
      "name": "ماكياتو S",
      "price": 50,
      "desc": "اسبريسو مع لمسة فوم.",
      "img": "photos/espresso-3.jpg",
      "options": []
    },
    {
      "id": "espresso-4",
      "cat": "espresso",
      "name": "ماكياتو D",
      "price": 60,
      "desc": "دوبل ماكياتو كريمي.",
      "img": "photos/latte-art-1.jpg",
      "options": []
    },
    {
      "id": "espresso-5",
      "cat": "espresso",
      "name": "لاتيه",
      "price": 50,
      "desc": "حليب مبخّر ناعم.",
      "img": "photos/espresso-1.jpg",
      "options": []
    },
    {
      "id": "espresso-6",
      "cat": "espresso",
      "name": "موكا",
      "price": 50,
      "desc": "اسبريسو وشوكولاتة وحليب.",
      "img": "photos/espresso-2.jpg",
      "options": []
    },
    {
      "id": "espresso-7",
      "cat": "espresso",
      "name": "موكا نوتيلا",
      "price": 50,
      "desc": "موكا بنكهة النوتيلا.",
      "img": "photos/espresso-3.jpg",
      "options": []
    },
    {
      "id": "espresso-8",
      "cat": "espresso",
      "name": "هبانش موكا",
      "price": 50,
      "desc": "تركيبة موكا خاصة.",
      "img": "photos/latte-art-1.jpg",
      "options": []
    },
    {
      "id": "espresso-9",
      "cat": "espresso",
      "name": "كابتشينو",
      "price": 50,
      "desc": "فوم حريري فوق اسبريسو.",
      "img": "photos/espresso-1.jpg",
      "options": []
    },
    {
      "id": "espresso-10",
      "cat": "espresso",
      "name": "لات وايت",
      "price": 50,
      "desc": "Flat White بقوام مخملي.",
      "img": "photos/espresso-2.jpg",
      "options": []
    },
    {
      "id": "espresso-11",
      "cat": "espresso",
      "name": "كافيه",
      "price": 40,
      "desc": "قهوة الصباح المثالية.",
      "img": "photos/espresso-3.jpg",
      "options": []
    },
    {
      "id": "espresso-12",
      "cat": "espresso",
      "name": "ر هيد",
      "price": 50,
      "desc": "تركيبة المحل الخاصة.",
      "img": "photos/latte-art-1.jpg",
      "options": []
    },
    {
      "id": "espresso-13",
      "cat": "espresso",
      "name": "ريكان كوفي",
      "price": 50,
      "desc": "قهوة بطابع مميز.",
      "img": "photos/espresso-1.jpg",
      "options": []
    },
    {
      "id": "espresso-14",
      "cat": "espresso",
      "name": "كولا كوفي",
      "price": 55,
      "desc": "قهوة باردة بنكهة الكولا.",
      "img": "photos/espresso-2.jpg",
      "options": []
    },
    {
      "id": "cortado-1",
      "cat": "cortado",
      "name": "كورتادو بلاك",
      "price": 40,
      "desc": "كورتادو سادة.",
      "img": "photos/latte-art-1.jpg",
      "options": []
    },
    {
      "id": "cortado-2",
      "cat": "cortado",
      "name": "كورتادو فلات",
      "price": 45,
      "desc": "بقوام Flat ناعم.",
      "img": "photos/latte-art-2.jpg",
      "options": []
    },
    {
      "id": "cortado-3",
      "cat": "cortado",
      "name": "كورتادو",
      "price": 50,
      "desc": "اسبريسو متوازن مع حليب.",
      "img": "photos/latte-art-3.jpg",
      "options": []
    },
    {
      "id": "cortado-4",
      "cat": "cortado",
      "name": "أفوكادو كوفي",
      "price": 60,
      "desc": "أفوكادو كريمي مع قهوة.",
      "img": "photos/coffee-cup-2.jpg",
      "options": []
    },
    {
      "id": "cortado-5",
      "cat": "cortado",
      "name": "كون بانانا",
      "price": 60,
      "desc": "قهوة بنكهة الموز.",
      "img": "photos/latte-art-1.jpg",
      "options": []
    },
    {
      "id": "iced-1",
      "cat": "iced",
      "name": "موهيتو",
      "price": 50,
      "desc": "ليمون ونعناع منعش.",
      "img": "photos/iced-coffee-1.jpg",
      "options": []
    },
    {
      "id": "iced-2",
      "cat": "iced",
      "name": "موهيتو بلو سكاي",
      "price": 50,
      "desc": "موهيتو بنكهة البلو.",
      "img": "photos/iced-coffee-2.jpg",
      "options": []
    },
    {
      "id": "iced-3",
      "cat": "iced",
      "name": "صن شاين",
      "price": 45,
      "desc": "مشروب مثلج منعش.",
      "img": "photos/iced-coffee-3.jpg",
      "options": []
    },
    {
      "id": "iced-4",
      "cat": "iced",
      "name": "شيري كولا",
      "price": 50,
      "desc": "كولا بنكهة الكرز.",
      "img": "photos/frappe-1.jpg",
      "options": []
    },
    {
      "id": "iced-5",
      "cat": "iced",
      "name": "آيس لاتيه",
      "price": 50,
      "desc": "لاتيه مثلج كريمي.",
      "img": "photos/frappe-2.jpg",
      "options": []
    },
    {
      "id": "iced-6",
      "cat": "iced",
      "name": "آيس موكا",
      "price": 55,
      "desc": "موكا باردة شوكولاتية.",
      "img": "photos/iced-coffee-1.jpg",
      "options": []
    },
    {
      "id": "iced-7",
      "cat": "iced",
      "name": "آيس شوكليت",
      "price": 50,
      "desc": "شوكولاتة باردة غنية.",
      "img": "photos/iced-coffee-2.jpg",
      "options": []
    },
    {
      "id": "iced-8",
      "cat": "iced",
      "name": "آيس كوفي",
      "price": 50,
      "desc": "قهوة باردة منعشة.",
      "img": "photos/iced-coffee-3.jpg",
      "options": []
    },
    {
      "id": "iced-9",
      "cat": "iced",
      "name": "آيس كابتشينو",
      "price": 50,
      "desc": "كابتشينو مثلج بفوم.",
      "img": "photos/frappe-1.jpg",
      "options": []
    },
    {
      "id": "iced-10",
      "cat": "iced",
      "name": "آيس نسكافيه",
      "price": 50,
      "desc": "نسكافيه مثلج.",
      "img": "photos/frappe-2.jpg",
      "options": []
    },
    {
      "id": "iced-11",
      "cat": "iced",
      "name": "بيبسي / سفن / جولد / ميراندا",
      "price": 30,
      "desc": "مشروبات غازية.",
      "img": "photos/iced-coffee-1.jpg",
      "options": []
    },
    {
      "id": "iced-12",
      "cat": "iced",
      "name": "دايت",
      "price": 30,
      "desc": "صودا دايت.",
      "img": "photos/iced-coffee-2.jpg",
      "options": []
    },
    {
      "id": "iced-13",
      "cat": "iced",
      "name": "فيروز / بريل",
      "price": 35,
      "desc": "مشروبات منعشة.",
      "img": "photos/iced-coffee-3.jpg",
      "options": []
    },
    {
      "id": "iced-14",
      "cat": "iced",
      "name": "ريد بُل",
      "price": 25,
      "desc": "مشروب طاقة.",
      "img": "photos/frappe-1.jpg",
      "options": []
    },
    {
      "id": "iced-15",
      "cat": "iced",
      "name": "مياه صغيرة",
      "price": 10,
      "desc": "مياه معدنية.",
      "img": "photos/frappe-2.jpg",
      "options": []
    },
    {
      "id": "chocolate-1",
      "cat": "chocolate",
      "name": "هوت نوتيلا",
      "price": 45,
      "desc": "شوكولاتة ساخنة بالنوتيلا.",
      "img": "photos/hot-chocolate-1.jpg",
      "options": []
    },
    {
      "id": "chocolate-2",
      "cat": "chocolate",
      "name": "هوت وايت شوكليت",
      "price": 45,
      "desc": "شوكولاتة بيضاء كريمية.",
      "img": "photos/hot-chocolate-2.jpg",
      "options": []
    },
    {
      "id": "chocolate-3",
      "cat": "chocolate",
      "name": "هوت شوكليت",
      "price": 45,
      "desc": "شوكولاتة ساخنة كلاسيك.",
      "img": "photos/hot-chocolate-3.jpg",
      "options": []
    },
    {
      "id": "chocolate-4",
      "cat": "chocolate",
      "name": "هوت شوكليت جيرسي",
      "price": 50,
      "desc": "بحليب الجيرسي الغني.",
      "img": "photos/mocha-2.jpg",
      "options": []
    },
    {
      "id": "chocolate-5",
      "cat": "chocolate",
      "name": "هوت سيدر",
      "price": 35,
      "desc": "مشروب ساخن دافئ.",
      "img": "photos/mocha-3.jpg",
      "options": []
    },
    {
      "id": "chocolate-6",
      "cat": "chocolate",
      "name": "هوت شوكليت مورو",
      "price": 50,
      "desc": "شوكولاتة مورو غنية.",
      "img": "photos/hot-chocolate-1.jpg",
      "options": []
    },
    {
      "id": "chocolate-7",
      "cat": "chocolate",
      "name": "هوت ستيك رز",
      "price": 50,
      "desc": "ستيكرز ساخن كريمي.",
      "img": "photos/hot-chocolate-2.jpg",
      "options": []
    },
    {
      "id": "chocolate-8",
      "cat": "chocolate",
      "name": "هوت أوريو",
      "price": 50,
      "desc": "شوكولاتة بطعم الأوريو.",
      "img": "photos/hot-chocolate-3.jpg",
      "options": []
    },
    {
      "id": "chocolate-9",
      "cat": "chocolate",
      "name": "هوت شوكليت مارشميلو",
      "price": 60,
      "desc": "مع مارشميلو ذائب.",
      "img": "photos/mocha-2.jpg",
      "options": []
    },
    {
      "id": "hot-1",
      "cat": "hot",
      "name": "شاي باكيت / زردة",
      "price": 15,
      "desc": "شاي كلاسيك.",
      "img": "photos/tea-cup-1.jpg",
      "options": []
    },
    {
      "id": "hot-2",
      "cat": "hot",
      "name": "شاي فواكه",
      "price": 25,
      "desc": "شاي بنكهة الفواكه.",
      "img": "photos/tea-cup-2.jpg",
      "options": []
    },
    {
      "id": "hot-3",
      "cat": "hot",
      "name": "شاي لاتيه",
      "price": 30,
      "desc": "شاي بالحليب الكريمي.",
      "img": "photos/tea-cup-3.jpg",
      "options": []
    },
    {
      "id": "hot-4",
      "cat": "hot",
      "name": "أعشاب",
      "price": 20,
      "desc": "مشروب أعشاب طبيعي.",
      "img": "photos/hot-chocolate-2.jpg",
      "options": []
    },
    {
      "id": "hot-5",
      "cat": "hot",
      "name": "كوكتيل أعشاب",
      "price": 25,
      "desc": "بلسون / نعناع / كركديه.",
      "img": "photos/coffee-cup-1.jpg",
      "options": []
    },
    {
      "id": "hot-6",
      "cat": "hot",
      "name": "قرفة / جنزبيل",
      "price": 25,
      "desc": "ساخن بالماء.",
      "img": "photos/tea-cup-1.jpg",
      "options": []
    },
    {
      "id": "hot-7",
      "cat": "hot",
      "name": "قرفة / جنزبيل بالحليب",
      "price": 30,
      "desc": "ساخن بالحليب.",
      "img": "photos/tea-cup-2.jpg",
      "options": []
    },
    {
      "id": "hot-8",
      "cat": "hot",
      "name": "كوفي ميكس",
      "price": 25,
      "desc": "قهوة سريعة كريمية.",
      "img": "photos/tea-cup-3.jpg",
      "options": []
    },
    {
      "id": "hot-9",
      "cat": "hot",
      "name": "فيتامين C",
      "price": 30,
      "desc": "برتقال + ليمون + عسل + قرفة.",
      "img": "photos/hot-chocolate-2.jpg",
      "options": []
    },
    {
      "id": "hot-10",
      "cat": "hot",
      "name": "سحلب مكسرات",
      "price": 40,
      "desc": "سحلب بالمكسرات.",
      "img": "photos/coffee-cup-1.jpg",
      "options": []
    },
    {
      "id": "hot-11",
      "cat": "hot",
      "name": "سحلب فواكه",
      "price": 40,
      "desc": "سحلب بالفواكه.",
      "img": "photos/tea-cup-1.jpg",
      "options": []
    },
    {
      "id": "hot-12",
      "cat": "hot",
      "name": "سحلب نوتيلا",
      "price": 40,
      "desc": "سحلب بالنوتيلا.",
      "img": "photos/tea-cup-2.jpg",
      "options": []
    },
    {
      "id": "hot-13",
      "cat": "hot",
      "name": "سحلب لوتس",
      "price": 40,
      "desc": "سحلب بنكهة اللوتس.",
      "img": "photos/tea-cup-3.jpg",
      "options": []
    },
    {
      "id": "cockatiel-1",
      "cat": "cockatiel",
      "name": "زبادي فواكه",
      "price": 50,
      "desc": "زبادي + مانجو + فراولة.",
      "img": "photos/milkshake-1.jpg",
      "options": []
    },
    {
      "id": "cockatiel-2",
      "cat": "cockatiel",
      "name": "فلوريدا",
      "price": 60,
      "desc": "مانجو + فراولة + جوافة.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "cockatiel-3",
      "cat": "cockatiel",
      "name": "هاي ميكس",
      "price": 60,
      "desc": "موز + مانجو + كيوي.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "cockatiel-4",
      "cat": "cockatiel",
      "name": "كازابلانكا",
      "price": 60,
      "desc": "جوافة + كيوي + مانجو + بلو + فانيليا.",
      "img": "photos/smoothie-1.jpg",
      "options": []
    },
    {
      "id": "cockatiel-5",
      "cat": "cockatiel",
      "name": "باور ميكس",
      "price": 60,
      "desc": "فانيليا + بلح + عسل + حلاوة + لوتس.",
      "img": "photos/milkshake-1.jpg",
      "options": []
    },
    {
      "id": "cockatiel-6",
      "cat": "cockatiel",
      "name": "بيناكولادا",
      "price": 50,
      "desc": "أناناس + فانيليا + جوز هند.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "frappe-1",
      "cat": "frappe",
      "name": "شينو كوفي",
      "price": 50,
      "desc": "فرابتشينو قهوة كريمي.",
      "img": "photos/frappe-1.jpg",
      "options": []
    },
    {
      "id": "frappe-2",
      "cat": "frappe",
      "name": "شينو أوريو",
      "price": 60,
      "desc": "فرابتشينو بالأوريو.",
      "img": "photos/frappe-2.jpg",
      "options": []
    },
    {
      "id": "frappe-3",
      "cat": "frappe",
      "name": "شينو لوتس",
      "price": 50,
      "desc": "فرابتشينو بنكهة اللوتس.",
      "img": "photos/frappe-3.jpg",
      "options": []
    },
    {
      "id": "frappe-4",
      "cat": "frappe",
      "name": "شينو نوتيلا",
      "price": 50,
      "desc": "فرابتشينو بالنوتيلا.",
      "img": "photos/iced-coffee-2.jpg",
      "options": []
    },
    {
      "id": "frappe-5",
      "cat": "frappe",
      "name": "شينو كراميل",
      "price": 50,
      "desc": "فرابتشينو بالكراميل.",
      "img": "photos/frappe-1.jpg",
      "options": []
    },
    {
      "id": "frappe-6",
      "cat": "frappe",
      "name": "شينو فسدق",
      "price": 60,
      "desc": "فرابتشينو بالفسدق.",
      "img": "photos/frappe-2.jpg",
      "options": []
    },
    {
      "id": "frappe-7",
      "cat": "frappe",
      "name": "شينو ميكس",
      "price": 60,
      "desc": "خلطة الشيف.",
      "img": "photos/frappe-3.jpg",
      "options": []
    },
    {
      "id": "fresh-1",
      "cat": "fresh",
      "name": "ليمون فريش",
      "price": 30,
      "desc": "ليمون طازج منعش.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-2",
      "cat": "fresh",
      "name": "ليمون نعناع",
      "price": 35,
      "desc": "ليمون مع نعناع طازج.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "fresh-3",
      "cat": "fresh",
      "name": "ليمون بلو",
      "price": 40,
      "desc": "ليمون بنكهة البلو.",
      "img": "photos/fresh-juice-3.jpg",
      "options": []
    },
    {
      "id": "fresh-4",
      "cat": "fresh",
      "name": "برتقال فريش",
      "price": 39,
      "desc": "برتقال طازج.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "fresh-5",
      "cat": "fresh",
      "name": "برتقال بلو",
      "price": 40,
      "desc": "برتقال بنكهة البلو.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-6",
      "cat": "fresh",
      "name": "زبادي عسل",
      "price": 40,
      "desc": "زبادي مع عسل طبيعي.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "fresh-7",
      "cat": "fresh",
      "name": "فراولة",
      "price": 40,
      "desc": "عصير فراولة طازج.",
      "img": "photos/fresh-juice-3.jpg",
      "options": []
    },
    {
      "id": "fresh-8",
      "cat": "fresh",
      "name": "جوافة",
      "price": 40,
      "desc": "عصير جوافة طازج.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "fresh-9",
      "cat": "fresh",
      "name": "بلح",
      "price": 40,
      "desc": "عصير بلح بالحليب.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-10",
      "cat": "fresh",
      "name": "رمان",
      "price": 40,
      "desc": "عصير رمان طبيعي.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "fresh-11",
      "cat": "fresh",
      "name": "بطيخ",
      "price": 40,
      "desc": "عصير بطيخ منعش.",
      "img": "photos/fresh-juice-3.jpg",
      "options": []
    },
    {
      "id": "fresh-12",
      "cat": "fresh",
      "name": "كيوي",
      "price": 40,
      "desc": "عصير كيوي طازج.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "fresh-13",
      "cat": "fresh",
      "name": "مانجو",
      "price": 40,
      "desc": "مانجو طازجة.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-14",
      "cat": "fresh",
      "name": "موز",
      "price": 40,
      "desc": "موز بالحليب.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "fresh-15",
      "cat": "fresh",
      "name": "عصير مكسرات",
      "price": 50,
      "desc": "كوكتيل مكسرات بالحليب.",
      "img": "photos/fresh-juice-3.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-1",
      "cat": "noodles-milk",
      "name": "ميلك أوريو",
      "price": 50,
      "desc": "ميلك شيك بالأوريو.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-2",
      "cat": "noodles-milk",
      "name": "ميلك لوتس",
      "price": 45,
      "desc": "ميلك شيك باللوتس.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-3",
      "cat": "noodles-milk",
      "name": "ميلك فسدق",
      "price": 65,
      "desc": "ميلك شيك بالفسدق.",
      "img": "photos/milkshake-1.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-4",
      "cat": "noodles-milk",
      "name": "ميلك نوتيلا",
      "price": 45,
      "desc": "ميلك شيك بالنوتيلا.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-5",
      "cat": "noodles-milk",
      "name": "ميلك ستيكرز",
      "price": 55,
      "desc": "ميلك شيك ستيكرز.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-6",
      "cat": "noodles-milk",
      "name": "ميلك مورو",
      "price": 65,
      "desc": "ميلك شيك مورو.",
      "img": "photos/milkshake-1.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-7",
      "cat": "noodles-milk",
      "name": "ميلك جيرسي",
      "price": 60,
      "desc": "بحليب الجيرسي.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-8",
      "cat": "noodles-milk",
      "name": "ميلك توينكز",
      "price": 55,
      "desc": "ميلك شيك توينكز.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-9",
      "cat": "noodles-milk",
      "name": "ميلك هوهوز",
      "price": 55,
      "desc": "ميلك شيك هوهوز.",
      "img": "photos/milkshake-1.jpg",
      "options": []
    },
    {
      "id": "noodles-milk-10",
      "cat": "noodles-milk",
      "name": "ميلك كومبو",
      "price": 60,
      "desc": "أوريو + توينكز + نوتيلا + مكسرات.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-1",
      "cat": "fresh-milk",
      "name": "ميلك بلوبيري",
      "price": 45,
      "desc": "حليب مع توت أزرق.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-2",
      "cat": "fresh-milk",
      "name": "ميلك ليمون نعناع",
      "price": 45,
      "desc": "حليب بليمون ونعناع.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-3",
      "cat": "fresh-milk",
      "name": "ميلك بلو",
      "price": 50,
      "desc": "حليب بنكهة البلو.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-4",
      "cat": "fresh-milk",
      "name": "ميلك كيوي",
      "price": 60,
      "desc": "حليب بالكيوي.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-5",
      "cat": "fresh-milk",
      "name": "ميلك فراولة",
      "price": 85,
      "desc": "حليب بالفراولة.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-6",
      "cat": "fresh-milk",
      "name": "ميلك ميكس توت",
      "price": 45,
      "desc": "حليب بمكس التوت.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-7",
      "cat": "fresh-milk",
      "name": "ميلك خوخ",
      "price": 45,
      "desc": "حليب بالخوخ.",
      "img": "photos/milkshake-3.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-8",
      "cat": "fresh-milk",
      "name": "ميلك أناناس",
      "price": 45,
      "desc": "حليب بالأناناس.",
      "img": "photos/milkshake-2.jpg",
      "options": []
    },
    {
      "id": "fresh-milk-9",
      "cat": "fresh-milk",
      "name": "ميلك ريقو بلس",
      "price": 45,
      "desc": "جوافة + ليمون + نعناع.",
      "img": "photos/fresh-juice-1.jpg",
      "options": []
    },
    {
      "id": "smoothies-1",
      "cat": "smoothies",
      "name": "موزي بلوبيري",
      "price": 40,
      "desc": "موز + بلوبيري.",
      "img": "photos/smoothie-1.jpg",
      "options": []
    },
    {
      "id": "smoothies-2",
      "cat": "smoothies",
      "name": "موزي ليمون نعناع",
      "price": 40,
      "desc": "موز + ليمون + نعناع.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-3",
      "cat": "smoothies",
      "name": "موزي بلو",
      "price": 45,
      "desc": "موز بنكهة البلو.",
      "img": "photos/smoothie-3.jpg",
      "options": []
    },
    {
      "id": "smoothies-4",
      "cat": "smoothies",
      "name": "موزي بطيخ",
      "price": 45,
      "desc": "موز + بطيخ.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-5",
      "cat": "smoothies",
      "name": "موزي رمان",
      "price": 45,
      "desc": "موز + رمان.",
      "img": "photos/smoothie-1.jpg",
      "options": []
    },
    {
      "id": "smoothies-6",
      "cat": "smoothies",
      "name": "موزي كيوي",
      "price": 50,
      "desc": "موز + كيوي.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-7",
      "cat": "smoothies",
      "name": "موزي مانجو",
      "price": 45,
      "desc": "موز + مانجو.",
      "img": "photos/smoothie-3.jpg",
      "options": []
    },
    {
      "id": "smoothies-8",
      "cat": "smoothies",
      "name": "موزي فراولة",
      "price": 45,
      "desc": "موز + فراولة.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-9",
      "cat": "smoothies",
      "name": "موزي تفاح",
      "price": 45,
      "desc": "موز + تفاح.",
      "img": "photos/smoothie-1.jpg",
      "options": []
    },
    {
      "id": "smoothies-10",
      "cat": "smoothies",
      "name": "موزي أناناس",
      "price": 45,
      "desc": "موز + أناناس.",
      "img": "photos/smoothie-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-11",
      "cat": "smoothies",
      "name": "موزي ميكس توت",
      "price": 45,
      "desc": "موز + مكس توت.",
      "img": "photos/smoothie-3.jpg",
      "options": []
    },
    {
      "id": "smoothies-12",
      "cat": "smoothies",
      "name": "موزي هالك",
      "price": 45,
      "desc": "خلطة هالك الخضراء.",
      "img": "photos/fresh-juice-2.jpg",
      "options": []
    },
    {
      "id": "smoothies-13",
      "cat": "smoothies",
      "name": "ليمون موزي نعناع",
      "price": 50,
      "desc": "ليمون + موز + نعناع.",
      "img": "photos/smoothie-1.jpg",
      "options": []
    },
    {
      "id": "desserts-1",
      "cat": "desserts",
      "name": "أم علي مكسرات",
      "price": 50,
      "desc": "أم علي بالمكسرات.",
      "img": "photos/cheesecake-2.jpg",
      "options": []
    },
    {
      "id": "desserts-2",
      "cat": "desserts",
      "name": "أم علي فواكه",
      "price": 55,
      "desc": "أم علي بالفواكه.",
      "img": "photos/cheesecake-3.jpg",
      "options": []
    },
    {
      "id": "desserts-3",
      "cat": "desserts",
      "name": "أم علي نوتيلا",
      "price": 50,
      "desc": "أم علي بالنوتيلا.",
      "img": "photos/croissant-1.jpg",
      "options": []
    },
    {
      "id": "desserts-4",
      "cat": "desserts",
      "name": "أم علي ميكس شوكليت",
      "price": 55,
      "desc": "بمكس الشوكولاتة.",
      "img": "photos/croissant-2.jpg",
      "options": []
    },
    {
      "id": "desserts-5",
      "cat": "desserts",
      "name": "أم علي VIP",
      "price": 65,
      "desc": "نوتيلا + وايت + توينكز + هوهوز + أوريو.",
      "img": "photos/croissant-3.jpg",
      "options": []
    },
    {
      "id": "desserts-6",
      "cat": "desserts",
      "name": "فروت سلاد",
      "price": 40,
      "desc": "تشكيلة فواكه طازجة.",
      "img": "photos/cheesecake-2.jpg",
      "options": []
    },
    {
      "id": "desserts-7",
      "cat": "desserts",
      "name": "أوريو مادلز",
      "price": 65,
      "desc": "حلى أوريو غني.",
      "img": "photos/cheesecake-3.jpg",
      "options": []
    },
    {
      "id": "desserts-8",
      "cat": "desserts",
      "name": "آيس كريم",
      "price": 40,
      "desc": "كرات آيس كريم.",
      "img": "photos/croissant-1.jpg",
      "options": []
    },
    {
      "id": "desserts-9",
      "cat": "desserts",
      "name": "شوكليت فروت",
      "price": 55,
      "desc": "فواكه مغطاة بالشوكولاتة.",
      "img": "photos/croissant-2.jpg",
      "options": []
    },
    {
      "id": "shisha-1",
      "cat": "shisha",
      "name": "شيشة سلوم",
      "price": 15,
      "desc": "تركيبة سلوم.",
      "img": "photos/shisha-1.jpg",
      "options": []
    },
    {
      "id": "shisha-2",
      "cat": "shisha",
      "name": "شيشة ف",
      "price": 15,
      "desc": "تركيبة خاصة.",
      "img": "photos/shisha-2.jpg",
      "options": []
    },
    {
      "id": "shisha-3",
      "cat": "shisha",
      "name": "شيشة فواكه",
      "price": 69,
      "desc": "نكهة فواكه.",
      "img": "photos/shisha-3.jpg",
      "options": []
    },
    {
      "id": "shisha-4",
      "cat": "shisha",
      "name": "شيشة مغربي",
      "price": 40,
      "desc": "معسل مغربي.",
      "img": "photos/shisha-1.jpg",
      "options": []
    },
    {
      "id": "shisha-5",
      "cat": "shisha",
      "name": "شيشة فاخر",
      "price": 20,
      "desc": "تركيبة فاخرة.",
      "img": "photos/shisha-2.jpg",
      "options": []
    },
    {
      "id": "shisha-6",
      "cat": "shisha",
      "name": "شيشة ميكس",
      "price": 65,
      "desc": "خلطة نكهات.",
      "img": "photos/shisha-3.jpg",
      "options": []
    },
    {
      "id": "shisha-7",
      "cat": "shisha",
      "name": "شيشة VIP آيس",
      "price": 75,
      "desc": "نكهة فاخرة مع آيس.",
      "img": "photos/shisha-1.jpg",
      "options": []
    },
    {
      "id": "shisha-8",
      "cat": "shisha",
      "name": "رفة حجر",
      "price": 50,
      "desc": "تغيير حجر.",
      "img": "photos/shisha-2.jpg",
      "options": []
    },
    {
      "id": "extras-1",
      "cat": "extras",
      "name": "إضافة حليب",
      "price": 5,
      "desc": "حليب إضافي.",
      "img": "",
      "options": []
    },
    {
      "id": "extras-2",
      "cat": "extras",
      "name": "إضافة فليفر",
      "price": 5,
      "desc": "نكهة إضافية.",
      "img": "",
      "options": []
    },
    {
      "id": "extras-3",
      "cat": "extras",
      "name": "إضافة آيس",
      "price": 5,
      "desc": "ثلج إضافي.",
      "img": "",
      "options": []
    },
    {
      "id": "extras-4",
      "cat": "extras",
      "name": "إضافة قرفة",
      "price": 5,
      "desc": "رشة قرفة.",
      "img": "",
      "options": []
    },
    {
      "id": "extras-5",
      "cat": "extras",
      "name": "إضافة ليمون",
      "price": 5,
      "desc": "شريحة ليمون.",
      "img": "",
      "options": []
    }
  ]
};
window.RESTAURANT = RESTAURANT;
