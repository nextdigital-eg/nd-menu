/* ============================================================
   كوشباشي — بيانات المطعم (نسخة احتياطية محلية)
   المنيو بيقرأ من السيرفر، ولو النت قطع بيشتغل من الملف ده.
   ============================================================ */
const RESTAURANT = {
  "name": "كوشباشي",
  "tagline": "برجر وسندوتشات تركية",
  "about": "برجر وسندوتشات تركية فاخرة منذ ١٩٩٠ — لحوم تتشوى على الطلب وخبز يتحمّص بالزبدة.",
  "logo": "photos/logo.jpg",
  "cover": "photos/koshbashi-sandwich.jpg",
  "address": "الإسكندرية – سموحة، شارع النصر، البستان ٣",
  "hours": "يوميًا من ١ الظهر لـ ٢ بعد منتصف الليل",
  "slug": "kushbashi",
  "api": "https://nd-menu-api.wageb-eg.workers.dev",
  "whatsapp": "201044894442",
  "currency": "ج.م",
  "theme": {
    "accent": "#c9a227"
  },
  "deliveryFee": 20,
  "minOrder": 100,
  "prepTime": 35,
  "zones": [
    {
      "name": "سموحة",
      "fee": 20
    },
    {
      "name": "سيدي جابر",
      "fee": 25
    },
    {
      "name": "الأزاريطة",
      "fee": 25
    },
    {
      "name": "العصافرة",
      "fee": 35
    },
    {
      "name": "المنتزه",
      "fee": 40
    }
  ],
  "payment": {
    "cashOnDelivery": true,
    "onlineUrl": ""
  },
  "categories": [
    {
      "id": "main-dishes",
      "name": "الأطباق الرئيسية",
      "short": "رئيسية"
    },
    {
      "id": "smash",
      "name": "سماش برجر",
      "short": "سماش"
    },
    {
      "id": "american",
      "name": "أمريكان برجر",
      "short": "أمريكان"
    },
    {
      "id": "koshbashi",
      "name": "ساندوتشات كوشباشي",
      "short": "ساندوتشات"
    },
    {
      "id": "chicken",
      "name": "برجر الدجاج",
      "short": "دجاج"
    },
    {
      "id": "sides",
      "name": "المقبلات",
      "short": "مقبلات"
    },
    {
      "id": "drinks",
      "name": "المشروبات",
      "short": "مشروبات"
    },
    {
      "id": "sauces",
      "name": "الصوصات",
      "short": "صوصات"
    },
    {
      "id": "extras",
      "name": "إضافات",
      "short": "إضافات"
    }
  ],
  "items": [
    {
      "id": "main-dishes-1",
      "cat": "main-dishes",
      "name": "جي سي ٩٠",
      "price": 287,
      "desc": "يكفي فردين. ورك دجاج ٤٠٠ جرام مع أرز بسمتي بالخلطة وبطاطس، رامكين رانش، رامكين صوص باربيكيو، وخبز.",
      "img": "photos/rice-chicken.jpg",
      "options": []
    },
    {
      "id": "main-dishes-2",
      "cat": "main-dishes",
      "name": "بيري ريس لحم ودجاج",
      "price": 404,
      "desc": "دجاج على الفحم ٢٠٠ جرام وبريسكت ٢٥٠ جرام مع أرز بسمتي بالخلطة وبطاطس وخبز، يُقدم مع العسل وصوص الباربكيو.",
      "img": "photos/mixed-grill.jpg",
      "options": []
    },
    {
      "id": "main-dishes-3",
      "cat": "main-dishes",
      "name": "بريسكت كوشباشي بيف",
      "price": 521,
      "desc": "بريسكت بقري ٥٠٠ جرام مع أرز بالخلطة وبطاطس وخبز، رامكين عسل ورامكين باربيكيو.",
      "img": "photos/hero-grill.jpg",
      "options": []
    },
    {
      "id": "smash-1",
      "cat": "smash",
      "name": "إيزي سماش",
      "price": 136,
      "desc": "شريحة لحم بقري مغطاة بالجبن والصوص الخاص داخل خبز محمص بالزبدة.",
      "img": "photos/smash-easy.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ],
      "badge": "الأكثر طلباً",
      "featured": true
    },
    {
      "id": "smash-2",
      "cat": "smash",
      "name": "كراميلايز سماش",
      "price": 145,
      "desc": "شريحة لحم بقري مع البصل المكرمل وصوص الجبنة والصوص الخاص.",
      "img": "photos/burger-double.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "smash-3",
      "cat": "smash",
      "name": "بينير سماش",
      "price": 157,
      "desc": "شريحة لحم بقري تعلوها أصابع الجبن المقلية المقرمشة مغمورة بصوص الجبنة.",
      "img": "photos/smash-eki.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "smash-4",
      "cat": "smash",
      "name": "تشيشتك سماش",
      "price": 171,
      "desc": "شريحة لحم بقري مع المشروم الطازج المطهو بالصوص البني الغني والجبن.",
      "img": "photos/burger-classic.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "smash-5",
      "cat": "smash",
      "name": "كارشم فرايد سماش",
      "price": 178,
      "desc": "لحم بقري مع أصابع الجبن وحلقات البصل المقلية والجبن الذائب.",
      "img": "photos/burger-double.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "smash-6",
      "cat": "smash",
      "name": "إي كي سماش",
      "price": 203,
      "desc": "شريحتان من اللحم مع مضاعفة الجبن والخبز المحمص بالزبدة والصوص الخاص.",
      "img": "photos/smash-eki.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ],
      "badge": "الأكثر طلباً"
    },
    {
      "id": "smash-7",
      "cat": "smash",
      "name": "كارشم بيف سماش",
      "price": 224,
      "desc": "بيف بيكون وبسطرمة فوق شريحة لحم مع صوص الجبنة والصوص الخاص.",
      "img": "photos/burger-classic.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ],
      "badge": "توقيع كوشباشي"
    },
    {
      "id": "american-1",
      "cat": "american",
      "name": "أوريجينال أمريكان برجر",
      "price": 178,
      "desc": "١٥٠ جرام لحم بقري مشوي مع الشيدر وصوص الجبنة والخس والطماطم والمخلل.",
      "img": "photos/american-burger.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "american-2",
      "cat": "american",
      "name": "سبايسي أمريكان برجر",
      "price": 187,
      "desc": "١٥٠ جرام لحم بقري مشوي مع الهالبينو الحار والشيدر وصوص الجبنة والخس.",
      "img": "photos/american-burger.jpg",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "كايزر بريتزل",
              "price": 0
            },
            {
              "name": "كايزر بطاطس",
              "price": 0
            }
          ]
        }
      ],
      "hot": true
    },
    {
      "id": "koshbashi-1",
      "cat": "koshbashi",
      "name": "إيزي كوشباشي",
      "price": 245,
      "desc": "٢٥٠ جرام لحم مطهو ببطء ومشوي على الفحم مع الخس والطماطم والمخلل.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": [],
      "badge": "توقيع كوشباشي"
    },
    {
      "id": "koshbashi-2",
      "cat": "koshbashi",
      "name": "رانش كوشباشي",
      "price": 265,
      "desc": "٢٥٠ جرام لحم مشوي مع صوص الرانش والصوص الخاص وحلقات البصل المقرمشة.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": []
    },
    {
      "id": "koshbashi-3",
      "cat": "koshbashi",
      "name": "بينير كوشباشي",
      "price": 266,
      "desc": "٢٥٠ جرام لحم مشوي مع الأجبان والموزاريلا وصوص الرانش داخل توست فرنسي.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": []
    },
    {
      "id": "koshbashi-4",
      "cat": "koshbashi",
      "name": "صوان كوشباشي",
      "price": 262,
      "desc": "٢٥٠ جرام لحم مع البصل المكرمل وصوص الجبنة والخس والطماطم.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": []
    },
    {
      "id": "koshbashi-5",
      "cat": "koshbashi",
      "name": "مانتار كوشباشي",
      "price": 280,
      "desc": "٢٥٠ جرام لحم مع صوص المشروم البني وصوص الجبنة والطماطم والجرجير.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": []
    },
    {
      "id": "koshbashi-6",
      "cat": "koshbashi",
      "name": "كوتر بيف كوشباشي",
      "price": 297,
      "desc": "٢٥٠ جرام لحم مع البسطرمة والبيف بيكون وصوص الجبنة والخضروات.",
      "img": "photos/koshbashi-sandwich.jpg",
      "options": [],
      "badge": "توقيع كوشباشي"
    },
    {
      "id": "chicken-1",
      "cat": "chicken",
      "name": "تافوك هوت هاني",
      "price": 160,
      "desc": "دجاج مقرمش مع الطماطم والمخلل والصوص الكريمي في خبز محمص.",
      "img": "photos/chicken-burger.jpg",
      "options": []
    },
    {
      "id": "chicken-2",
      "cat": "chicken",
      "name": "تافوك بوت",
      "price": 145,
      "desc": "٢٠٠ جرام أفخاذ دجاج متبّلة ومشوية مع صوص الجبنة والخضروات في خبز بريوش.",
      "img": "photos/chicken-burger.jpg",
      "options": []
    },
    {
      "id": "chicken-3",
      "cat": "chicken",
      "name": "تافوك جوسو",
      "price": 157,
      "desc": "صدر دجاج مقلي مع الصوص الكريمي والمخلل والخس والطماطم.",
      "img": "photos/chicken-burger.jpg",
      "options": []
    },
    {
      "id": "sides-1",
      "cat": "sides",
      "name": "بطاطس كرينكل (كبير)",
      "price": 40,
      "desc": "بطاطس كرينكل ذهبية مقرمشة.",
      "img": "photos/fries.jpg",
      "options": [],
      "badge": "الأكثر طلباً"
    },
    {
      "id": "sides-2",
      "cat": "sides",
      "name": "حلقات بصل (٧ قطع)",
      "price": 42,
      "desc": "سبع حلقات بصل ذهبية مقرمشة.",
      "img": "photos/onion-rings.jpg",
      "options": []
    },
    {
      "id": "sides-3",
      "cat": "sides",
      "name": "أصابع موزاريلا (٤ قطع)",
      "price": 51,
      "desc": "أربع أصابع موزاريلا مقلية حتى الذوبان.",
      "img": "photos/mozzarella.jpg",
      "options": []
    },
    {
      "id": "sides-4",
      "cat": "sides",
      "name": "بطاطس كرينكل (عائلي)",
      "price": 60,
      "desc": "بطاطس كرينكل ذهبية بالحجم العائلي.",
      "img": "photos/fries.jpg",
      "options": []
    },
    {
      "id": "sides-5",
      "cat": "sides",
      "name": "بطاطس كارشم",
      "price": 84,
      "desc": "بطاطس مقرمشة مع صوص الجبنة وقطع الهالبينو الحارة.",
      "img": "photos/fries.jpg",
      "options": [],
      "badge": "الأكثر طلباً",
      "hot": true
    },
    {
      "id": "sides-6",
      "cat": "sides",
      "name": "كيما كرينكل",
      "price": 98,
      "desc": "بطاطس ذهبية مع اللحم المفروم المتبّل والبصل وصوص الجبنة.",
      "img": "photos/fries.jpg",
      "options": [],
      "badge": "توقيع كوشباشي"
    },
    {
      "id": "drinks-1",
      "cat": "drinks",
      "name": "مياه معدنية ٥٠٠ مل",
      "price": 15,
      "desc": "",
      "img": "photos/cola.jpg",
      "options": []
    },
    {
      "id": "drinks-2",
      "cat": "drinks",
      "name": "كولا (مشروب غازي)",
      "price": 24,
      "desc": "",
      "img": "photos/cola.jpg",
      "options": []
    },
    {
      "id": "sauces-1",
      "cat": "sauces",
      "name": "كاتشب",
      "price": 8,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-2",
      "cat": "sauces",
      "name": "مايونيز",
      "price": 10,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-3",
      "cat": "sauces",
      "name": "صوص جبنة",
      "price": 16,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-4",
      "cat": "sauces",
      "name": "باربكيو",
      "price": 8,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-5",
      "cat": "sauces",
      "name": "سويت تشيلي",
      "price": 12,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-6",
      "cat": "sauces",
      "name": "عسل نحل",
      "price": 12,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": []
    },
    {
      "id": "sauces-7",
      "cat": "sauces",
      "name": "صوص كوشباشي",
      "price": 12,
      "desc": "",
      "img": "photos/sauce.jpg",
      "options": [],
      "badge": "توقيع كوشباشي"
    },
    {
      "id": "extras-1",
      "cat": "extras",
      "name": "خيار مخلل",
      "price": 8,
      "desc": "",
      "img": "",
      "options": []
    },
    {
      "id": "extras-2",
      "cat": "extras",
      "name": "هالبينو",
      "price": 8,
      "desc": "",
      "img": "",
      "options": [],
      "hot": true
    },
    {
      "id": "extras-3",
      "cat": "extras",
      "name": "مشروم",
      "price": 21,
      "desc": "",
      "img": "",
      "options": []
    },
    {
      "id": "extras-4",
      "cat": "extras",
      "name": "بسطرمة",
      "price": 28,
      "desc": "",
      "img": "",
      "options": []
    },
    {
      "id": "extras-5",
      "cat": "extras",
      "name": "بيف بيكون",
      "price": 42,
      "desc": "",
      "img": "",
      "options": []
    },
    {
      "id": "extras-6",
      "cat": "extras",
      "name": "قطعة برجر إضافية",
      "price": 49,
      "desc": "",
      "img": "",
      "options": []
    }
  ]
};
window.RESTAURANT = RESTAURANT;
