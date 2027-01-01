/* مطعم أكل بيتي — نسخة احتياطية محلية */
const RESTAURANT = {
  "slug": "zozo",
  "name": "مطعم أكل بيتي",
  "tagline": "أكل بيتي طازة — توصيل لحد باب البيت",
  "about": "مطبخ بيتي بيعمل أكل البيت الحقيقي كل يوم: أطباق رئيسية، حلويات بيتي، ومشروبات. توصيل لكل المناطق اللي تحت.",
  "logo": "",
  "cover": "",
  "logoMark": "",
  "serviceMode": "takeaway",
  "address": "سيدي جابر، الإسكندرية",
  "hours": "يوميًا من ١٢ الظهر لـ١٢ بالليل",
  "api": "https://nd-menu-api.wageb-eg.workers.dev",
  "whatsapp": "201041665487",
  "phone": "01041665487",
  "currency": "ج.م",
  "theme": {
    "accent": "#c96a3f"
  },
  "deliveryFee": 20,
  "minOrder": 100,
  "prepTime": 45,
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
      "fee": 25
    },
    {
      "name": "سبورتنج",
      "fee": 20
    }
  ],
  "payment": {
    "cashOnDelivery": true,
    "onlineUrl": ""
  },
  "payments": [
    {
      "id": "cash",
      "name": "كاش عند الاستلام",
      "kind": "cash",
      "enabled": true,
      "detail": "ادفع كاش للمندوب."
    },
    {
      "id": "vodafone",
      "name": "فودافون كاش",
      "kind": "wallet",
      "enabled": false,
      "detail": "",
      "number": ""
    },
    {
      "id": "instapay",
      "name": "إنستاباي",
      "kind": "instapay",
      "enabled": true,
      "detail": "",
      "number": ""
    },
    {
      "id": "visa",
      "name": "فيزا عند الاستلام",
      "kind": "visa",
      "enabled": true,
      "detail": "ماكينة المندوب."
    }
  ],
  "categories": [
    {
      "id": "daily",
      "name": "أكل بيتي يومي",
      "short": "يومي"
    },
    {
      "id": "dishes",
      "name": "أطباق",
      "short": "أطباق"
    },
    {
      "id": "sweets",
      "name": "حلويات بيتي",
      "short": "حلويات"
    },
    {
      "id": "drinks",
      "name": "مشروبات",
      "short": "مشروبات"
    }
  ],
  "items": [
    {
      "id": "i1",
      "cat": "daily",
      "name": "كفتة بالطحينة",
      "price": 95,
      "desc": "كفتة بلدي في صينية طحينة وسلطة.",
      "img": "",
      "options": []
    },
    {
      "id": "i2",
      "cat": "daily",
      "name": "مكرونة بالبشاميل",
      "price": 85,
      "desc": "مكرونة باللحمة المفرومة والبشاميل في الفرن.",
      "img": "",
      "options": []
    },
    {
      "id": "i3",
      "cat": "daily",
      "name": "مسقعة باللحمة",
      "price": 75,
      "desc": "باذنجان وفلفل وطماطم باللحمة المفرومة.",
      "img": "",
      "options": []
    },
    {
      "id": "i4",
      "cat": "daily",
      "name": "بامية باللحمة",
      "price": 90,
      "desc": "بامية بلدي باللحمة الضاني والطماطم.",
      "img": "",
      "options": []
    },
    {
      "id": "i5",
      "cat": "daily",
      "name": "رز معمر بالفراخ",
      "price": 85,
      "desc": "رز معمر باللبن والفراخ في الفرن.",
      "img": "",
      "options": []
    },
    {
      "id": "i6",
      "cat": "daily",
      "name": "صينية بطاطس بالفراخ",
      "price": 85,
      "desc": "بطاطس وفراخ في صينية بالتوابل.",
      "img": "",
      "options": []
    },
    {
      "id": "i7",
      "cat": "daily",
      "name": "ورق عنب",
      "price": 70,
      "desc": "ورق عنب بيتي بالزيت والسمنة.",
      "img": "",
      "options": []
    },
    {
      "id": "i8",
      "cat": "dishes",
      "name": "فتة باللحمة",
      "price": 110,
      "desc": "فتة رز بالخبز واللحمة والصصة.",
      "img": "",
      "options": []
    },
    {
      "id": "i9",
      "cat": "dishes",
      "name": "رقاق باللحمة",
      "price": 95,
      "desc": "رقاق باللحمة والمرقة في الفرن.",
      "img": "",
      "options": []
    },
    {
      "id": "i10",
      "cat": "dishes",
      "name": "حمام محشي",
      "price": 160,
      "desc": "حمام محشي رز بالكبد والقوانص.",
      "img": "",
      "options": []
    },
    {
      "id": "i11",
      "cat": "dishes",
      "name": "صينية كوارع",
      "price": 120,
      "desc": "كوارع مطبوخة على نار هادية.",
      "img": "",
      "options": []
    },
    {
      "id": "i12",
      "cat": "sweets",
      "name": "أم علي",
      "price": 45,
      "desc": "أم علي بالمكسرات واللبن.",
      "img": "",
      "options": []
    },
    {
      "id": "i13",
      "cat": "sweets",
      "name": "رز بلبن",
      "price": 35,
      "desc": "رز بلبن بالقشطة.",
      "img": "",
      "options": []
    },
    {
      "id": "i14",
      "cat": "sweets",
      "name": "بسبوسة",
      "price": 40,
      "desc": "بسبوسة بالسمنة البلدي.",
      "img": "",
      "options": []
    },
    {
      "id": "i15",
      "cat": "sweets",
      "name": "كنافة بالكريمة",
      "price": 55,
      "desc": "كنافة طازة بالكريمة.",
      "img": "",
      "options": []
    },
    {
      "id": "i16",
      "cat": "drinks",
      "name": "شاي",
      "price": 15,
      "desc": "شاي مصري.",
      "img": "",
      "options": []
    },
    {
      "id": "i17",
      "cat": "drinks",
      "name": "عصير مانجو",
      "price": 40,
      "desc": "مانجو طبيعي.",
      "img": "",
      "options": []
    },
    {
      "id": "i18",
      "cat": "drinks",
      "name": "تمر هندي",
      "price": 20,
      "desc": "تمر هندي بارد.",
      "img": "",
      "options": []
    }
  ],
  "tablesClosed": [],
  "updatedAt": 1798804585975,
  "payNumber": ""
};
window.RESTAURANT = RESTAURANT;
