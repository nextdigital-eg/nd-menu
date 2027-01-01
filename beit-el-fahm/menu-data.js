/* بيت الفحم — نسخة احتياطية محلية */
const RESTAURANT = {
  "name": "بيت الفحم",
  "tagline": "مشاوي على الفحم… وطعم بلدي أصيل",
  "about": "لحوم بلدي طازة تتشوى على الفحم كل يوم، وساندوتشات تتعمل على الطلب.",
  "logo": "",
  "cover": "https://nextdigital-eg.github.io/nd-menu/photos/hero-grill.jpg",
  "address": "الإسكندرية – سموحة، شارع فوزي معاذ",
  "hours": "يوميًا من ١٢ الظهر لـ ٢ بعد منتصف الليل",
  "slug": "beit-el-fahm",
  "api": "https://nd-menu-api.wageb-eg.workers.dev",
  "whatsapp": "201041665487",
  "currency": "ج.م",
  "theme": {
    "accent": "#d9b46a"
  },
  "deliveryFee": 15,
  "minOrder": 60,
  "prepTime": 25,
  "zones": [
    {
      "name": "سموحة",
      "fee": 15
    },
    {
      "name": "سيدي جابر",
      "fee": 20
    },
    {
      "name": "الأزاريطة",
      "fee": 20
    },
    {
      "name": "العصافرة",
      "fee": 30
    }
  ],
  "payment": {
    "cashOnDelivery": true,
    "onlineUrl": ""
  },
  "categories": [
    {
      "id": "sandwiches",
      "name": "ساندوتشات",
      "short": "ساندوتشات"
    },
    {
      "id": "grills",
      "name": "مشاوي ووجبات",
      "short": "مشاوي"
    },
    {
      "id": "starters",
      "name": "مقبلات",
      "short": "مقبلات"
    },
    {
      "id": "drinks",
      "name": "مشروبات",
      "short": "مشروبات"
    },
    {
      "id": "desserts",
      "name": "حلويات",
      "short": "حلويات"
    }
  ],
  "items": [
    {
      "id": "shawarma-beef",
      "cat": "sandwiches",
      "name": "شاورما لحم",
      "price": 95,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/shawarma-beef.jpg",
      "badge": "الأكثر طلبًا",
      "featured": true,
      "desc": "لحم بلدي متتبل ومتشوي على السيخ، مع طحينة وخيار مخلل.",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "عربي",
              "price": 0
            },
            {
              "name": "صاج",
              "price": 5
            },
            {
              "name": "باجيت",
              "price": 8
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "جبنة شيدر",
              "price": 12
            },
            {
              "name": "بطاطس جوه الساندوتش",
              "price": 8
            },
            {
              "name": "مخلل زيادة",
              "price": 0
            },
            {
              "name": "حار",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "shawarma-chicken",
      "cat": "sandwiches",
      "name": "شاورما فراخ",
      "price": 80,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/shawarma-chicken.jpg",
      "desc": "فراخ متبلة على السيخ مع تومية وبطاطس، تتلف في خبز طازة.",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "عربي",
              "price": 0
            },
            {
              "name": "صاج",
              "price": 5
            },
            {
              "name": "باجيت",
              "price": 8
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "جبنة شيدر",
              "price": 10
            },
            {
              "name": "بطاطس جوه الساندوتش",
              "price": 8
            },
            {
              "name": "مخلل زيادة",
              "price": 0
            },
            {
              "name": "حار",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "burger-double",
      "cat": "sandwiches",
      "name": "برجر دوبل",
      "price": 165,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/burger-double.jpg",
      "badge": "الأكثر طلبًا",
      "featured": true,
      "desc": "قطعتين لحم بقري مع جبنة شيدر سايحة وصوص البيت.",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "بريوش",
              "price": 0
            },
            {
              "name": "كايزر",
              "price": 0
            },
            {
              "name": "بريوش بالسمسم",
              "price": 5
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "جبنة زيادة",
              "price": 15
            },
            {
              "name": "بيكون",
              "price": 25
            },
            {
              "name": "حلقات بصل",
              "price": 10
            },
            {
              "name": "مخلل",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "burger-classic",
      "cat": "sandwiches",
      "name": "برجر كلاسيك",
      "price": 120,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/burger-classic.jpg",
      "desc": "قطعة لحم ١٥٠ جرام، جبنة وخس وطماطم وصوص خاص.",
      "options": [
        {
          "type": "single",
          "name": "نوع الخبز",
          "choices": [
            {
              "name": "بريوش",
              "price": 0
            },
            {
              "name": "كايزر",
              "price": 0
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "جبنة زيادة",
              "price": 12
            },
            {
              "name": "بيكون",
              "price": 25
            }
          ]
        }
      ]
    },
    {
      "id": "mixed-grill",
      "cat": "grills",
      "name": "مشاوي مشكلة",
      "price": 420,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/mixed-grill.jpg",
      "badge": "الأكثر طلبًا",
      "featured": true,
      "desc": "كباب وكفتة وشيش طاووق مع أرز بالخلطة وسلطة وخبز.",
      "options": [
        {
          "type": "single",
          "name": "الحجم",
          "choices": [
            {
              "name": "يكفي فردين",
              "price": 0
            },
            {
              "name": "يكفي ٤ أفراد",
              "price": 380
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "طحينة زيادة",
              "price": 10
            },
            {
              "name": "أرز زيادة",
              "price": 25
            },
            {
              "name": "خبز بلدي",
              "price": 8
            }
          ]
        }
      ]
    },
    {
      "id": "shawarma-plate",
      "cat": "grills",
      "name": "صحن شاورما لحم",
      "price": 230,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/shawarma-plate.jpg",
      "desc": "شاورما لحم مقطعة على الصينية مع بطاطس ومخلل وطحينة وخبز.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "طحينة زيادة",
              "price": 10
            },
            {
              "name": "بطاطس زيادة",
              "price": 20
            },
            {
              "name": "جبنة سايحة",
              "price": 15
            }
          ]
        }
      ]
    },
    {
      "id": "kofta",
      "cat": "grills",
      "name": "كفتة مشوية",
      "price": 190,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/kofta.jpg",
      "desc": "كفتة لحم بلدي مشوية على الفحم، مع طحينة وسلطة وخبز.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "طحينة زيادة",
              "price": 10
            },
            {
              "name": "أرز بالخلطة",
              "price": 30
            },
            {
              "name": "جبنة مشوية",
              "price": 20
            }
          ]
        }
      ]
    },
    {
      "id": "shish-tawook",
      "cat": "grills",
      "name": "شيش طاووق",
      "price": 175,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/shish-tawook.jpg",
      "desc": "صدور فراخ متبلة بالزبادي والليمون، مع تومية وخبز.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "تومية زيادة",
              "price": 8
            },
            {
              "name": "بطاطس جانبية",
              "price": 25
            },
            {
              "name": "أرز",
              "price": 30
            }
          ]
        }
      ]
    },
    {
      "id": "rice-chicken",
      "cat": "grills",
      "name": "رز بخاري بالفراخ",
      "price": 155,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/rice-chicken.jpg",
      "desc": "أرز بسمتي بالبهارات مع ربع فرخة مشوية وصوص.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "صوص زيادة",
              "price": 5
            },
            {
              "name": "سلطة",
              "price": 10
            },
            {
              "name": "زبادي بالخيار",
              "price": 12
            }
          ]
        }
      ]
    },
    {
      "id": "hummus",
      "cat": "starters",
      "name": "حمص بالطحينة",
      "price": 55,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/hummus.jpg",
      "desc": "حمص كريمي بالطحينة وزيت الزيتون، مع خبز محمص.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "صنوبر",
              "price": 15
            },
            {
              "name": "خبز زيادة",
              "price": 5
            }
          ]
        }
      ]
    },
    {
      "id": "fattoush",
      "cat": "starters",
      "name": "فتوش",
      "price": 60,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/fattoush.jpg",
      "desc": "خس وطماطم وخيار ونعنع مع خبز محمص ودبس رمان.",
      "options": []
    },
    {
      "id": "fries",
      "cat": "starters",
      "name": "بطاطس مقلية",
      "price": 45,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/fries.jpg",
      "desc": "بطاطس مقرمشة بتوابل البيت مع صوص تومية.",
      "options": [
        {
          "type": "single",
          "name": "الحجم",
          "choices": [
            {
              "name": "وسط",
              "price": 0
            },
            {
              "name": "كبير",
              "price": 15
            }
          ]
        },
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "جبنة سايحة",
              "price": 12
            },
            {
              "name": "تومية زيادة",
              "price": 5
            }
          ]
        }
      ]
    },
    {
      "id": "mango",
      "cat": "drinks",
      "name": "عصير مانجو",
      "price": 45,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/mango.jpg",
      "desc": "مانجو طبيعي باللبن، يتعمل على الطلب.",
      "options": [
        {
          "type": "single",
          "name": "الحجم",
          "choices": [
            {
              "name": "وسط",
              "price": 0
            },
            {
              "name": "كبير",
              "price": 10
            }
          ]
        }
      ]
    },
    {
      "id": "lemon-mint",
      "cat": "drinks",
      "name": "ليمون بالنعناع",
      "price": 35,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/lemon-mint.jpg",
      "desc": "ليمون طازة ونعنع مخفوق، ساقع على الآخر.",
      "options": [
        {
          "type": "single",
          "name": "الحجم",
          "choices": [
            {
              "name": "وسط",
              "price": 0
            },
            {
              "name": "كبير",
              "price": 8
            }
          ]
        }
      ]
    },
    {
      "id": "kunafa",
      "cat": "desserts",
      "name": "كنافة بالكريمة",
      "price": 75,
      "img": "https://nextdigital-eg.github.io/nd-menu/photos/kunafa.jpg",
      "desc": "كنافة ناعمة بالكريمة والقشطة مع شربات خفيف.",
      "options": [
        {
          "type": "multi",
          "name": "إضافات",
          "choices": [
            {
              "name": "مكسرات",
              "price": 10
            },
            {
              "name": "قشطة زيادة",
              "price": 12
            }
          ]
        }
      ]
    }
  ],
  "updatedAt": 1798731416815,
  "payments": [
    {
      "id": "cash",
      "name": "كاش عند التسليم",
      "kind": "cash",
      "detail": "",
      "note": "",
      "enabled": true
    },
    {
      "id": "vodafone",
      "name": "فودافون كاش",
      "kind": "wallet",
      "detail": "01000000000",
      "note": "حوّل على الرقم ده وابعت صورة التحويل على واتساب",
      "enabled": true
    },
    {
      "id": "instapay",
      "name": "إنستاباي",
      "kind": "instapay",
      "detail": "demo@instapay",
      "note": "ابعت التحويل على الحساب ده",
      "enabled": true
    },
    {
      "id": "card",
      "name": "فيزا عند الاستلام",
      "kind": "card",
      "detail": "",
      "note": "جهاز الكارت مع المندوب",
      "enabled": false
    },
    {
      "id": "link",
      "name": "لينك دفع أونلاين",
      "kind": "link",
      "detail": "",
      "note": "",
      "enabled": false
    }
  ]
};
window.RESTAURANT = RESTAURANT;
