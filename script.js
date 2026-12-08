const DEFAULT_PRODUCTS = [
    {
        id: 1,
        name: "iPhone 16 Pro Max 256GB",
        category: "phones",
        price: 68500,
        rating: 4.9,
        badge: "الأكثر مبيعاً",
        badgeType: "hot",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        description: "هاتف أبل الرائد بشاشة Super Retina XDR مقاس 6.9 بوصة وإطار تيتانيوم وأداء قوي للتصوير والاستخدام اليومي.",
        specs: ["شاشة 6.9 بوصة ProMotion 120Hz", "سعة تخزين 256 جيجا", "كاميرا رئيسية 48 ميجابكسل", "منفذ USB-C وبطارية تدوم طويلاً"]
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra 256GB",
        category: "phones",
        price: 54000,
        rating: 4.8,
        badge: "جديد",
        badgeType: "new",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
        description: "هاتف سامسونج الرائد مع قلم S Pen وشاشة Dynamic AMOLED 2X مضادة للانعكاس وكاميرا بدقة عالية.",
        specs: ["شاشة 6.8 بوصة QHD+ 120Hz", "رام 12 جيجا + تخزين 256 جيجا", "قلم S Pen مدمج", "بطارية 5000mAh وشحن 45 واط"]
    },
    {
        id: 3,
        name: "MacBook Air M3 13-inch 16GB/512GB",
        category: "laptops",
        price: 62000,
        rating: 4.9,
        badge: "الأكثر مبيعاً",
        badgeType: "hot",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        description: "لابتوب أبل النحيف والمثالي للبرمجة والدراسة والعمل اليومي بدون مروحة وصوت هادئ.",
        specs: ["شاشة Liquid Retina 13.6 بوصة", "رام 16 جيجا + SSD 512 جيجا", "تصميم نحيف وخفيف الوزن", "بطارية حتى 18 ساعة"]
    },
    {
        id: 4,
        name: "Lenovo Legion 5 Pro RTX 4060",
        category: "laptops",
        price: 58500,
        rating: 4.8,
        badge: "جديد",
        badgeType: "new",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
        description: "لابتوب ألعاب وأعمال ثقيلة مزود بكرت شاشة RTX 4060 وشاشة سريعة ونظام تبريد فعال.",
        specs: ["شاشة 16 بوصة 165Hz", "كرت شاشة NVIDIA RTX 4060", "رام 16 جيجا + SSD 1TB", "نظام تبريد Legion ColdFront"]
    },
    {
        id: 5,
        name: "Sony WH-1000XM5 Wireless Headphones",
        category: "accessories",
        price: 14800,
        rating: 4.9,
        badge: "الأكثر مبيعاً",
        badgeType: "hot",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        description: "سماعة رأس لاسلكية بعزل ضوضاء متقدم وجودة صوت واضحة للمكالمات والموسيقى والتركيز.",
        specs: ["عزل ضوضاء نشط متطور", "بطارية حتى 30 ساعة مع الشحن السريع", "اتصال متعدد الأجهزة Bluetooth", "وسائد أذن مريحة للاستخدام الطويل"]
    },
    {
        id: 6,
        name: "Anker Prime 65W GaN Charger",
        category: "accessories",
        price: 1850,
        rating: 4.7,
        badge: "عرض",
        badgeType: "",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        description: "شاحن سريع مدمج بتقنية GaN بقدرة 65 واط لشحن اللابتوبات والهواتف الذكية بأمان.",
        specs: ["قدرة إجمالية 65 واط", "منافذ متعددة USB-C وUSB-A", "حجم صغير للسفر والحقيبة", "حماية من الحرارة وارتفاع الجهد"]
    }
];

const REAL_CATALOG = {
    phones: [
        { name: "iPhone 15 128GB", brand: "Apple", basePrice: 43500, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80", extra: "شاشة 6.1 بوصة وكاميرا 48MP" },
        { name: "iPhone 15 Plus 256GB", brand: "Apple", basePrice: 51500, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80", extra: "شاشة 6.7 بوصة وبطارية كبيرة" },
        { name: "iPhone 14 128GB", brand: "Apple", basePrice: 36500, image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80", extra: "شاشة Super Retina XDR 6.1 بوصة" },
        { name: "iPhone 13 128GB", brand: "Apple", basePrice: 29800, image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80", extra: "أداء ثابت وحجم عملي مريح" },
        { name: "Samsung Galaxy S24 256GB", brand: "Samsung", basePrice: 38900, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80", extra: "شاشة AMOLED 120Hz وحجم مدمج" },
        { name: "Samsung Galaxy S23 FE 256GB", brand: "Samsung", basePrice: 27400, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80", extra: "كاميرا ثلاثية وتجربة سلسة" },
        { name: "Samsung Galaxy A55 5G 256GB", brand: "Samsung", basePrice: 19600, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80", extra: "إطار معدني وشاشة Super AMOLED" },
        { name: "Samsung Galaxy A35 5G 128GB", brand: "Samsung", basePrice: 14200, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80", extra: "شاشة 120Hz وبطارية 5000mAh" },
        { name: "Samsung Galaxy A25 5G 256GB", brand: "Samsung", basePrice: 11900, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80", extra: "قيمة مقابل السعر للاستخدام اليومي" },
        { name: "Samsung Galaxy A15 128GB", brand: "Samsung", basePrice: 7800, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", extra: "شاشة AMOLED وبطارية 5000mAh" },
        { name: "Xiaomi 14T Pro 512GB", brand: "Xiaomi", basePrice: 31800, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80", extra: "شاشة 144Hz وشحن سريع" },
        { name: "Xiaomi 14T 256GB", brand: "Xiaomi", basePrice: 23900, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80", extra: "أداء قوي وتصوير واضح" },
        { name: "Redmi Note 13 Pro+ 5G 256GB", brand: "Xiaomi", basePrice: 18700, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", extra: "شحن فائق السرعة وشاشة منحنية" },
        { name: "Redmi Note 13 Pro 256GB", brand: "Xiaomi", basePrice: 14900, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", extra: "شاشة AMOLED 120Hz" },
        { name: "Redmi Note 13 128GB", brand: "Xiaomi", basePrice: 9200, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80", extra: "مناسب للمهام اليومية والدراسة" },
        { name: "POCO X6 Pro 5G 512GB", brand: "POCO", basePrice: 17900, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80", extra: "أداء سريع للألعاب والتطبيقات" },
        { name: "Realme GT 6T 256GB", brand: "Realme", basePrice: 21200, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", extra: "سطوع عالٍ وشحن سريع" },
        { name: "Realme 12 Pro+ 256GB", brand: "Realme", basePrice: 19400, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80", extra: "عدسة بورتريه وتصميم أنيق" },
        { name: "Realme C67 256GB", brand: "Realme", basePrice: 8600, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80", extra: "سعة تخزين كبيرة وبطارية قوية" },
        { name: "Honor 200 5G 256GB", brand: "Honor", basePrice: 22500, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80", extra: "شاشة OLED وشحن سريع 100 واط" },
        { name: "Honor X9b 5G 256GB", brand: "Honor", basePrice: 16200, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", extra: "بطارية 5800mAh وتحمل عملي" },
        { name: "Honor X8b 512GB", brand: "Honor", basePrice: 12400, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80", extra: "نحيف وخفيف مع تخزين 512 جيجا" },
        { name: "OPPO Reno12 F 5G 256GB", brand: "OPPO", basePrice: 15800, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80", extra: "شاشة AMOLED وتصميم عصري" },
        { name: "Nothing Phone (2a) 256GB", brand: "Nothing", basePrice: 18900, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80", extra: "واجهة Glyph وإضاءة خلفية مميزة" }
    ],
    laptops: [
        { name: "MacBook Pro 14 M3 Pro 18GB/512GB", brand: "Apple", basePrice: 98000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80", extra: "شاشة Liquid Retina XDR وأداء احترافي" },
        { name: "MacBook Air M2 13.6-inch 8GB/256GB", brand: "Apple", basePrice: 48500, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80", extra: "تصميم خفيف وبطارية تدوم طويلاً" },
        { name: "MacBook Air M2 15-inch 16GB/512GB", brand: "Apple", basePrice: 66500, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80", extra: "شاشة كبيرة 15.3 بوصة للعمل المريح" },
        { name: "Lenovo ThinkPad E14 Gen 5 Core i7", brand: "Lenovo", basePrice: 37900, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80", extra: "لوحة مفاتيح ممتازة للبرمجة والكتابة" },
        { name: "Lenovo IdeaPad Slim 3i Core i5 13th", brand: "Lenovo", basePrice: 23400, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80", extra: "مناسب للطلاب والمهام المكتبية" },
        { name: "Lenovo LOQ 15 RTX 4050 16GB/512GB", brand: "Lenovo", basePrice: 44800, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "شاشة 144Hz وكرت شاشة RTX 4050" },
        { name: "Lenovo Yoga 7 2-in-1 Ryzen 7", brand: "Lenovo", basePrice: 46200, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", extra: "شاشة لمس قابلة للطي" },
        { name: "Dell Latitude 5440 Core i7 16GB/512GB", brand: "Dell", basePrice: 39500, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80", extra: "اعتمادية عالية للأعمال وتطوير البرمجيات" },
        { name: "Dell Inspiron 15 3520 Core i5 12th", brand: "Dell", basePrice: 21800, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80", extra: "شاشة 15.6 بوصة 120Hz" },
        { name: "Dell G15 5530 RTX 3050 16GB/512GB", brand: "Dell", basePrice: 38200, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "أداء جيد للألعاب والتصميم" },
        { name: "Dell XPS 13 Plus Core i7 16GB/1TB", brand: "Dell", basePrice: 74500, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80", extra: "تصميم راقٍ وشاشة عالية الدقة" },
        { name: "HP Victus 16 RTX 4060 16GB/1TB", brand: "HP", basePrice: 52900, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "شاشة 16.1 بوصة وتبريد قوي" },
        { name: "HP Pavilion 15 Ryzen 7 16GB/512GB", brand: "HP", basePrice: 28900, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", extra: "أداء سلس للعمل اليومي والترفيه" },
        { name: "HP EliteBook 840 G10 Core i7", brand: "HP", basePrice: 43200, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80", extra: "هيكل معدني خفيف ومنافذ حديثة" },
        { name: "HP Envy x360 14 Core i5", brand: "HP", basePrice: 35400, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80", extra: "تحويل مرن بين وضع اللابتوب والتابلت" },
        { name: "ASUS Vivobook 15 X1504 Core i5", brand: "ASUS", basePrice: 22600, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", extra: "خفيف وسهل الحمل للدراسة" },
        { name: "ASUS TUF Gaming A15 RTX 4060", brand: "ASUS", basePrice: 49800, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "متانة عالية وشاشة 144Hz" },
        { name: "ASUS Zenbook 14 OLED Ryzen 7", brand: "ASUS", basePrice: 45600, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80", extra: "شاشة OLED بألوان غنية" },
        { name: "Acer Nitro 5 AN515 RTX 4050", brand: "Acer", basePrice: 41500, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "مناسب للألعاب المتوسطة والحديثة" },
        { name: "Acer Aspire 5 Core i5 13th", brand: "Acer", basePrice: 24100, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80", extra: "منافذ متنوعة وتجربة مستقرة" },
        { name: "MSI Katana 15 RTX 4060", brand: "MSI", basePrice: 51200, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", extra: "أداء رسومي قوي ومعدل تحديث عالٍ" },
        { name: "MSI Modern 14 Core i5", brand: "MSI", basePrice: 25300, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", extra: "وزن خفيف وتصميم بسيط" },
        { name: "Huawei MateBook D15 Core i5", brand: "Huawei", basePrice: 26400, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80", extra: "حواف نحيفة وشحن سريع" },
        { name: "Huawei MateBook X Pro Core Ultra 7", brand: "Huawei", basePrice: 71000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80", extra: "شاشة لمس عالية الدقة ووزن خفيف" }
    ],
    accessories: [
        { name: "Anker PowerCore 20,000mAh 22.5W", brand: "Anker", basePrice: 1750, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", extra: "سعة 20,000 مللي أمبير لشحن متعدد" },
        { name: "Anker 737 Power Bank 24,000mAh 140W", brand: "Anker", basePrice: 4650, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", extra: "شاشة رقمية وشحن سريع للابتوبات" },
        { name: "AirPods Pro (2nd Gen) USB-C", brand: "Apple", basePrice: 9400, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", extra: "عزل ضوضاء وصوت محيطي" },
        { name: "Sony WF-1000XM5 Wireless Earbuds", brand: "Sony", basePrice: 8900, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", extra: "حجم صغير وعزل ضوضاء فعال" },
        { name: "JBL Tune 760NC Wireless Headphones", brand: "JBL", basePrice: 3650, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", extra: "صوت قوي وبطارية طويلة" },
        { name: "JBL Wave Buds TWS Earbuds", brand: "JBL", basePrice: 1950, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", extra: "مقاومة للرذاذ والغبار للاستخدام اليومي" },
        { name: "Logitech MX Master 3S Wireless Mouse", brand: "Logitech", basePrice: 4400, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80", extra: "تمرير سريع ونقرات هادئة" },
        { name: "Logitech G305 Lightspeed Gaming Mouse", brand: "Logitech", basePrice: 1850, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80", extra: "استجابة لاسلكية سريعة وخفيفة" },
        { name: "Keychron K2 Pro Mechanical Keyboard", brand: "Keychron", basePrice: 3950, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80", extra: "مفاتيح ميكانيكية وتوافق واسع" },
        { name: "Redragon K552 Kumara Mechanical Keyboard", brand: "Redragon", basePrice: 1650, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80", extra: "تصميم مدمج وإضاءة واضحة" },
        { name: "Ugreen Nexode 100W 4-Port GaN Charger", brand: "Ugreen", basePrice: 2450, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", extra: "4 منافذ لشحن أكثر من جهاز معاً" },
        { name: "Ugreen 7-in-1 USB-C Hub HDMI 4K", brand: "Ugreen", basePrice: 1550, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", extra: "منافذ HDMI وUSB وقارئ كروت" },
        { name: "Baseus 65W GaN Fast Charger", brand: "Baseus", basePrice: 1350, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", extra: "شحن سريع ومناسب للموبايل واللابتوب" },
        { name: "Baseus Folding Aluminum Laptop Stand", brand: "Baseus", basePrice: 820, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", extra: "تهوية أفضل وزاوية مريحة للكتابة" },
        { name: "Ugreen Braided USB-C to USB-C Cable 2m", brand: "Ugreen", basePrice: 420, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", extra: "غلاف مضفر متين وطول 2 متر" },
        { name: "Samsung 45W Super Fast Charger", brand: "Samsung", basePrice: 1290, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", extra: "شحن سريع متوافق مع هواتف سامسونج" },
        { name: "Samsung Galaxy Buds2 Pro", brand: "Samsung", basePrice: 5400, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", extra: "صوت نقي وملاءمة مريحة للأذن" },
        { name: "SanDisk Extreme Portable SSD 1TB", brand: "SanDisk", basePrice: 5850, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", extra: "نقل سريع للملفات الكبيرة والمشاريع" },
        { name: "Kingston NV2 1TB NVMe PCIe 4.0 SSD", brand: "Kingston", basePrice: 3100, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", extra: "ترقية سريعة لتخزين اللابتوب أو البي سي" },
        { name: "HyperX Cloud III Gaming Headset", brand: "HyperX", basePrice: 3850, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", extra: "ميكروفون واضح وراحة في الجلسات الطويلة" },
        { name: "Razer DeathAdder Essential Gaming Mouse", brand: "Razer", basePrice: 1150, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80", extra: "تصميم مريح لليد اليمنى ودقة حركة" },
        { name: "Anker 321 MagGo Magnetic Wireless Charger", brand: "Anker", basePrice: 1490, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", extra: "شحن لاسلكي مغناطيسي ثابت" },
        { name: "SteelSeries QcK Large Desk Mat", brand: "SteelSeries", basePrice: 690, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80", extra: "سطح انزلاق متوازن وقاعدة ثابتة" },
        { name: "Orashly Portable Monitor 15.6 FHD", brand: "Orashly", basePrice: 6950, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", extra: "شاشة إضافية محمولة للعمل والبرمجة" }
    ]
};

const FALLBACK_IMAGES = {
    phones: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    laptops: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    accessories: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
};

function generate120Products() {
    const items = [...DEFAULT_PRODUCTS];
    const categories = ["phones", "laptops", "accessories"];
    const colorOrVariant = ["أسود", "أزرق", "فضي", "تيتانيوم", "أبيض"];
    let nextId = items.length + 1;

    while (items.length < 120) {
        const catKey = categories[(nextId - 1) % categories.length];
        const pool = REAL_CATALOG[catKey];
        const slotIndex = Math.floor((nextId - 7) / categories.length);
        const item = pool[slotIndex % pool.length];
        const variant = colorOrVariant[nextId % colorOrVariant.length];

        const rating = Number((4.2 + ((nextId % 8) * 0.1)).toFixed(1));
        const badgeRoll = nextId % 4;
        const badge = badgeRoll === 1 ? "الأكثر مبيعاً" : badgeRoll === 2 ? "جديد" : badgeRoll === 3 ? "عرض" : "";
        const badgeType = badgeRoll === 1 ? "hot" : badgeRoll === 2 ? "new" : "";

        items.push({
            id: nextId,
            name: `${item.name} - ${variant}`,
            category: catKey,
            price: item.basePrice,
            rating,
            badge,
            badgeType,
            image: item.image,
            description: `${item.name} بلون ${variant} من ${item.brand}. ${item.extra}.`,
            specs: [
                `الماركة: ${item.brand}`,
                `اللون / الإصدار: ${variant}`,
                item.extra,
                `التقييم: ${rating} من 5`
            ]
        });

        nextId++;
    }

    return items.slice(0, 120);
}

function getStorageJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function setStorageJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // تجاهل خطأ امتلاء التخزين إن حدث
    }
}

let products = getStorageJson("techstore_products_v3", null);
if (!Array.isArray(products) || products.length === 0) {
    products = generate120Products();
    setStorageJson("techstore_products_v3", products);
}

let cart = getStorageJson("techstore_cart_v1", []);
let wishlist = getStorageJson("techstore_wishlist_v1", []);
let compareList = getStorageJson("techstore_compare_v1", []);
let orders = getStorageJson("techstore_orders_v1", []);
let users = getStorageJson("techstore_users_v1", []);
let currentUser = getStorageJson("techstore_current_user_v1", null);

let activeCategory = "all";
let activePriceRange = "all";
let searchQuery = "";
let activeSort = "default";
let appliedDiscountRate = 0;

function formatPrice(num) {
    const val = Number(num) || 0;
    return `${val.toLocaleString("en-US")} ج.م`;
}

function getCategoryLabel(cat) {
    if (cat === "phones") return "موبايلات";
    if (cat === "laptops") return "لابتوبات";
    if (cat === "accessories") return "إكسسوارات";
    return "عام";
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

function saveProducts() {
    setStorageJson("techstore_products_v3", products);
}

function saveCart() {
    setStorageJson("techstore_cart_v1", cart);
}

function saveWishlist() {
    setStorageJson("techstore_wishlist_v1", wishlist);
}

function saveCompare() {
    setStorageJson("techstore_compare_v1", compareList);
}

function saveOrders() {
    setStorageJson("techstore_orders_v1", orders);
}

function saveUsers() {
    setStorageJson("techstore_users_v1", users);
}

function saveCurrentUser() {
    setStorageJson("techstore_current_user_v1", currentUser);
}

function initTheme() {
    const savedTheme = localStorage.getItem("techstore_theme_v1");
    const isDark = savedTheme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    updateThemeIcon(isDark);

    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const nextDark = !document.body.classList.contains("dark-mode");
            document.body.classList.toggle("dark-mode", nextDark);
            localStorage.setItem("techstore_theme_v1", nextDark ? "dark" : "light");
            updateThemeIcon(nextDark);
        });
    }
}

function updateThemeIcon(isDark) {
    const toggleBtn = document.getElementById("themeToggle");
    if (!toggleBtn) return;
    toggleBtn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

function renderUserArea() {
    const userArea = document.getElementById("userArea");
    if (!userArea) return;

    if (currentUser && currentUser.name) {
        userArea.innerHTML = `
            <span class="user-greeting">أهلاً، ${currentUser.name}</span>
            <a href="orders.html" class="login-link"><i class="fa-solid fa-box"></i> طلباتي</a>
            <a href="admin.html" class="login-link"><i class="fa-solid fa-sliders"></i> الإدارة</a>
            <button type="button" id="logoutBtn" class="login-link logout-btn"><i class="fa-solid fa-right-from-bracket"></i> خروج</button>
        `;
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                currentUser = null;
                saveCurrentUser();
                renderUserArea();
                showToast("تم تسجيل الخروج");
            });
        }
    } else {
        userArea.innerHTML = `
            <a href="orders.html" class="login-link"><i class="fa-solid fa-box"></i> طلباتي</a>
            <a href="admin.html" class="login-link"><i class="fa-solid fa-sliders"></i> الإدارة</a>
            <a href="login.html" class="login-link"><i class="fa-solid fa-user"></i> دخول</a>
        `;
    }
}

function updateBadges() {
    const cartCountEl = document.getElementById("cartCount");
    const wishCountEl = document.getElementById("wishlistCount");
    const cmpCountEl = document.getElementById("compareCount");

    const totalQty = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
    if (wishCountEl) wishCountEl.textContent = wishlist.length;
    if (cmpCountEl) cmpCountEl.textContent = compareList.length;
}

function addToCart(productId) {
    const prod = products.find((p) => Number(p.id) === Number(productId));
    if (!prod) return;

    const existing = cart.find((item) => Number(item.id) === Number(productId));
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: prod.id,
            name: prod.name,
            price: Number(prod.price) || 0,
            image: prod.image || FALLBACK_IMAGES[prod.category] || FALLBACK_IMAGES.accessories,
            qty: 1
        });
    }

    saveCart();
    updateBadges();
    renderCartSidebar();
    renderCheckoutSummary();

    const cartBtn = document.getElementById("cartToggle");
    if (cartBtn) {
        cartBtn.classList.remove("cart-bump");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("cart-bump");
    }

    showToast(`تمت إضافة "${prod.name}" للسلة`);
}

function updateCartQty(productId, delta) {
    const idx = cart.findIndex((item) => Number(item.id) === Number(productId));
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }

    saveCart();
    updateBadges();
    renderCartSidebar();
    renderCheckoutSummary();
}

function removeFromCart(productId) {
    cart = cart.filter((item) => Number(item.id) !== Number(productId));
    saveCart();
    updateBadges();
    renderCartSidebar();
    renderCheckoutSummary();
    showToast("تم حذف المنتج من السلة");
}

function renderCartSidebar() {
    const cartItemsEl = document.getElementById("cartItems");
    const cartTotalEl = document.getElementById("cartTotal");
    if (!cartItemsEl || !cartTotalEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:24px 0;">سلة المشتريات فارغة حالياً.</p>`;
        cartTotalEl.textContent = formatPrice(0);
        return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart.map((item) => {
        const itemTotal = (Number(item.price) || 0) * (Number(item.qty) || 1);
        total += itemTotal;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div style="color:var(--accent); font-weight:800; font-size:0.88rem;">${formatPrice(item.price)}</div>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" data-cart-dec="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-cart-inc="${item.id}">+</button>
                    </div>
                </div>
                <button type="button" class="remove-item" data-cart-del="${item.id}" title="حذف">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    }).join("");

    cartTotalEl.textContent = formatPrice(total);

    cartItemsEl.querySelectorAll("[data-cart-dec]").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(btn.dataset.cartDec, -1));
    });
    cartItemsEl.querySelectorAll("[data-cart-inc]").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(btn.dataset.cartInc, 1));
    });
    cartItemsEl.querySelectorAll("[data-cart-del]").forEach((btn) => {
        btn.addEventListener("click", () => removeFromCart(btn.dataset.cartDel));
    });
}

function toggleWishlist(productId) {
    const idNum = Number(productId);
    const exists = wishlist.includes(idNum);
    if (exists) {
        wishlist = wishlist.filter((id) => id !== idNum);
        showToast("تمت الإزالة من المفضلة");
    } else {
        wishlist.push(idNum);
        showToast("تمت الإضافة للمفضلة");
    }
    saveWishlist();
    updateBadges();
    renderWishlistSidebar();
    renderProductsGrid();
}

function renderWishlistSidebar() {
    const listEl = document.getElementById("wishlistItems");
    if (!listEl) return;

    const favProducts = products.filter((p) => wishlist.includes(Number(p.id)));
    if (favProducts.length === 0) {
        listEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:24px 0;">لا توجد منتجات في المفضلة.</p>`;
        return;
    }

    listEl.innerHTML = favProducts.map((prod) => `
        <div class="cart-item">
            <img src="${prod.image}" alt="${prod.name}">
            <div class="cart-item-info">
                <h4><a href="product.html?id=${prod.id}">${prod.name}</a></h4>
                <div style="color:var(--accent); font-weight:800; font-size:0.88rem;">${formatPrice(prod.price)}</div>
                <div style="display:flex; gap:6px; margin-top:6px;">
                    <button type="button" class="add-to-cart" style="padding:5px 8px; font-size:0.78rem;" data-wish-add="${prod.id}">للسلة</button>
                    <button type="button" class="danger-btn" style="padding:5px 8px;" data-wish-rem="${prod.id}">إزالة</button>
                </div>
            </div>
        </div>
    `).join("");

    listEl.querySelectorAll("[data-wish-add]").forEach((btn) => {
        btn.addEventListener("click", () => addToCart(btn.dataset.wishAdd));
    });
    listEl.querySelectorAll("[data-wish-rem]").forEach((btn) => {
        btn.addEventListener("click", () => toggleWishlist(btn.dataset.wishRem));
    });
}

function toggleCompare(productId) {
    const idNum = Number(productId);
    const exists = compareList.includes(idNum);
    if (exists) {
        compareList = compareList.filter((id) => id !== idNum);
        showToast("تمت الإزالة من المقارنة");
    } else {
        if (compareList.length >= 3) {
            showToast("يمكن مقارنة حتى 3 منتجات كحد أقصى");
            return;
        }
        compareList.push(idNum);
        showToast("تمت الإضافة للمقارنة");
    }
    saveCompare();
    updateBadges();
    renderProductsGrid();
}

function openCompareModal() {
    const modal = document.getElementById("compareModal");
    const body = document.getElementById("compareBody");
    if (!modal || !body) return;

    const items = products.filter((p) => compareList.includes(Number(p.id)));
    if (items.length < 2) {
        showToast("اختر منتجين على الأقل للمقارنة");
        return;
    }

    body.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3>مقارنة المنتجات</h3>
            <button type="button" id="closeCompareBtn" class="close-btn"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div style="overflow-x:auto;">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>البند</th>
                        ${items.map((p) => `<th>${p.name}</th>`).join("")}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>الصورة</strong></td>
                        ${items.map((p) => `<td><img src="${p.image}" alt="${p.name}" style="width:84px; height:64px; object-fit:cover; margin:0 auto; border-radius:8px;"></td>`).join("")}
                    </tr>
                    <tr>
                        <td><strong>السعر</strong></td>
                        ${items.map((p) => `<td style="color:var(--accent); font-weight:800;">${formatPrice(p.price)}</td>`).join("")}
                    </tr>
                    <tr>
                        <td><strong>القسم</strong></td>
                        ${items.map((p) => `<td>${getCategoryLabel(p.category)}</td>`).join("")}
                    </tr>
                    <tr>
                        <td><strong>التقييم</strong></td>
                        ${items.map((p) => `<td>${p.rating || "4.5"} ★</td>`).join("")}
                    </tr>
                    <tr>
                        <td><strong>المواصفات</strong></td>
                        ${items.map((p) => `<td style="font-size:0.82rem;">${Array.isArray(p.specs) ? p.specs.join(" • ") : ""}</td>`).join("")}
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    modal.classList.add("active");
    document.getElementById("closeCompareBtn").addEventListener("click", () => modal.classList.remove("active"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    }, { once: true });
}

function openQuickView(productId) {
    const modal = document.getElementById("quickViewModal");
    const body = document.getElementById("quickViewBody");
    const prod = products.find((p) => Number(p.id) === Number(productId));
    if (!modal || !body || !prod) return;

    body.innerHTML = `
        <button type="button" id="closeQvBtn" class="close-btn" style="float:left;"><i class="fa-solid fa-xmark"></i></button>
        <div class="modal-grid" style="clear:both; margin-top:10px;">
            <img src="${prod.image}" alt="${prod.name}">
            <div>
                <span style="font-size:0.82rem; color:var(--text-muted);">${getCategoryLabel(prod.category)} • ${prod.rating || 4.5} ★</span>
                <h2 style="margin:6px 0 10px;">${prod.name}</h2>
                <div style="font-size:1.25rem; font-weight:900; color:var(--accent); margin-bottom:10px;">${formatPrice(prod.price)}</div>
                <p style="color:var(--text-muted); font-size:0.92rem;">${prod.description || ""}</p>
                <ul class="specs-list">
                    ${(prod.specs || []).map((s) => `<li style="padding:4px 0;">• ${s}</li>`).join("")}
                </ul>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" id="qvAddCart" class="add-to-cart">إضافة للسلة</button>
                    <a href="product.html?id=${prod.id}" class="login-link">صفحة المنتج الكاملة</a>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.getElementById("closeQvBtn").addEventListener("click", () => modal.classList.remove("active"));
    document.getElementById("qvAddCart").addEventListener("click", () => {
        addToCart(prod.id);
        modal.classList.remove("active");
    });
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    }, { once: true });
}

function getFilteredProducts() {
    return products.filter((p) => {
        if (activeCategory !== "all" && p.category !== activeCategory) return false;

        const price = Number(p.price) || 0;
        if (activePriceRange === "under5000" && price >= 5000) return false;
        if (activePriceRange === "5000to25000" && (price < 5000 || price > 25000)) return false;
        if (activePriceRange === "over25000" && price <= 25000) return false;

        if (searchQuery.trim() !== "") {
            const q = searchQuery.trim().toLowerCase();
            const matchName = String(p.name || "").toLowerCase().includes(q);
            const matchCat = getCategoryLabel(p.category).toLowerCase().includes(q);
            if (!matchName && !matchCat) return false;
        }

        return true;
    }).sort((a, b) => {
        if (activeSort === "price-asc") return (Number(a.price) || 0) - (Number(b.price) || 0);
        if (activeSort === "price-desc") return (Number(b.price) || 0) - (Number(a.price) || 0);
        if (activeSort === "rating-desc") return (Number(b.rating) || 0) - (Number(a.rating) || 0);
        return Number(a.id) - Number(b.id);
    });
}

function renderProductsGrid() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const list = getFilteredProducts();
    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:32px 0;">لا توجد منتجات مطابقة للبحث أو الفلترة الحالية.</p>`;
        return;
    }

    grid.innerHTML = list.map((prod) => {
        const isFav = wishlist.includes(Number(prod.id));
        const isCmp = compareList.includes(Number(prod.id));
        const badgeHtml = prod.badge
            ? `<span class="product-badge ${prod.badgeType || ""}">${prod.badge}</span>`
            : "";

        return `
            <article class="product-card">
                ${badgeHtml}
                <button type="button" class="fav-float-btn ${isFav ? "active" : ""}" data-fav-id="${prod.id}" title="المفضلة">
                    <i class="fa-solid fa-heart"></i>
                </button>
                <button type="button" class="cmp-float-btn ${isCmp ? "active" : ""}" data-cmp-id="${prod.id}" title="مقارنة">
                    <i class="fa-solid fa-code-compare"></i>
                </button>
                <div class="img-wrapper">
                    <img src="${prod.image}" alt="${prod.name}" class="product-img" data-open-id="${prod.id}">
                </div>
                <div class="product-info">
                    <div class="product-meta-top">
                        <span>${getCategoryLabel(prod.category)}</span>
                        <span>${prod.rating || 4.5} ★</span>
                    </div>
                    <a href="product.html?id=${prod.id}" class="product-title">${prod.name}</a>
                    <div class="product-price">${formatPrice(prod.price)}</div>
                    <div class="card-actions-row">
                        <button type="button" class="quick-view-btn" data-qv-id="${prod.id}" title="معاينة سريعة">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                        <button type="button" class="add-to-cart" data-add-id="${prod.id}">
                            <i class="fa-solid fa-cart-plus"></i> إضافة للسلة
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
        el.addEventListener("click", () => {
            window.location.href = `product.html?id=${el.dataset.openId}`;
        });
    });
    grid.querySelectorAll("[data-qv-id]").forEach((btn) => {
        btn.addEventListener("click", () => openQuickView(btn.dataset.qvId));
    });
    grid.querySelectorAll("[data-add-id]").forEach((btn) => {
        btn.addEventListener("click", () => addToCart(btn.dataset.addId));
    });
    grid.querySelectorAll("[data-fav-id]").forEach((btn) => {
        btn.addEventListener("click", () => toggleWishlist(btn.dataset.favId));
    });
    grid.querySelectorAll("[data-cmp-id]").forEach((btn) => {
        btn.addEventListener("click", () => toggleCompare(btn.dataset.cmpId));
    });
}

function initIndexControls() {
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value || "";
            renderProductsGrid();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            activeSort = e.target.value;
            renderProductsGrid();
        });
    }

    document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn[data-category]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.category;
            renderProductsGrid();
        });
    });

    document.querySelectorAll(".price-chip[data-price]").forEach((chip) => {
        chip.addEventListener("click", () => {
            document.querySelectorAll(".price-chip[data-price]").forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            activePriceRange = chip.dataset.price;
            renderProductsGrid();
        });
    });
}

function initSidebarsAndScroll() {
    const cartSidebar = document.getElementById("cartSidebar");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartToggle = document.getElementById("cartToggle");
    const closeCart = document.getElementById("closeCart");

    if (cartToggle && cartSidebar && cartOverlay) {
        cartToggle.addEventListener("click", () => {
            renderCartSidebar();
            cartSidebar.classList.add("active");
            cartOverlay.classList.add("active");
        });
    }
    if (closeCart && cartSidebar && cartOverlay) {
        closeCart.addEventListener("click", () => {
            cartSidebar.classList.remove("active");
            cartOverlay.classList.remove("active");
        });
    }
    if (cartOverlay && cartSidebar) {
        cartOverlay.addEventListener("click", () => {
            cartSidebar.classList.remove("active");
            cartOverlay.classList.remove("active");
        });
    }

    const wishSidebar = document.getElementById("wishlistSidebar");
    const wishOverlay = document.getElementById("wishlistOverlay");
    const wishToggle = document.getElementById("wishlistToggle");
    const closeWish = document.getElementById("closeWishlist");

    if (wishToggle && wishSidebar && wishOverlay) {
        wishToggle.addEventListener("click", () => {
            renderWishlistSidebar();
            wishSidebar.classList.add("active");
            wishOverlay.classList.add("active");
        });
    }
    if (closeWish && wishSidebar && wishOverlay) {
        closeWish.addEventListener("click", () => {
            wishSidebar.classList.remove("active");
            wishOverlay.classList.remove("active");
        });
    }
    if (wishOverlay && wishSidebar) {
        wishOverlay.addEventListener("click", () => {
            wishSidebar.classList.remove("active");
            wishOverlay.classList.remove("active");
        });
    }

    const compareToggle = document.getElementById("compareToggle");
    if (compareToggle) {
        compareToggle.addEventListener("click", openCompareModal);
    }

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            scrollTopBtn.classList.toggle("show", window.scrollY > 260);
        });
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

function initProductDetailsPage() {
    const box = document.getElementById("productDetails");
    if (!box) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = Number(params.get("id")) || (products[0] ? products[0].id : 1);
    const prod = products.find((p) => Number(p.id) === idParam) || products[0];

    if (!prod) {
        box.innerHTML = `<p>المنتج غير متوفر.</p>`;
        return;
    }

    document.title = `${prod.name} | TechStore`;
    box.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}">
        <div>
            <span style="color:var(--text-muted); font-size:0.88rem;">${getCategoryLabel(prod.category)} • ${prod.rating || 4.5} ★</span>
            <h1 style="margin:8px 0 12px; font-size:1.5rem;">${prod.name}</h1>
            <div style="font-size:1.35rem; font-weight:900; color:var(--accent); margin-bottom:12px;">${formatPrice(prod.price)}</div>
            <p style="color:var(--text-muted);">${prod.description || ""}</p>
            <ul class="specs-list">
                ${(prod.specs || []).map((s) => `<li style="padding:5px 0;">• ${s}</li>`).join("")}
            </ul>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" id="detailAddCart" class="add-to-cart" style="padding:12px 18px;">
                    <i class="fa-solid fa-cart-plus"></i> إضافة للسلة
                </button>
                <a href="index.html" class="login-link">العودة للمتجر</a>
            </div>
        </div>
    `;

    document.getElementById("detailAddCart").addEventListener("click", () => addToCart(prod.id));
}

function renderCheckoutSummary() {
    const itemsEl = document.getElementById("summaryItems");
    const totalEl = document.getElementById("summaryTotal");
    if (!itemsEl || !totalEl) return;

    if (cart.length === 0) {
        itemsEl.innerHTML = `<p style="color:var(--text-muted);">السلة فارغة.</p>`;
        totalEl.textContent = formatPrice(0);
        return;
    }

    let subtotal = 0;
    itemsEl.innerHTML = cart.map((item) => {
        const lineTotal = (Number(item.price) || 0) * (Number(item.qty) || 1);
        subtotal += lineTotal;
        return `
            <div class="summary-item">
                <span>${item.name} × ${item.qty}</span>
                <strong>${formatPrice(lineTotal)}</strong>
            </div>
        `;
    }).join("");

    const finalTotal = Math.round(subtotal * (1 - appliedDiscountRate));
    totalEl.textContent = formatPrice(finalTotal);
}

function initCheckoutPage() {
    const form = document.getElementById("checkoutForm");
    if (!form) return;

    if (currentUser) {
        const nameInput = document.getElementById("custName");
        if (nameInput && !nameInput.value) nameInput.value = currentUser.name || "";
    }

    renderCheckoutSummary();

    const couponBtn = document.getElementById("applyCouponBtn");
    const couponInput = document.getElementById("couponInput");
    if (couponBtn && couponInput) {
        couponBtn.addEventListener("click", () => {
            const code = (couponInput.value || "").trim().toUpperCase();
            if (code === "TECH10") {
                appliedDiscountRate = 0.1;
                renderCheckoutSummary();
                showToast("تم تطبيق خصم 10% بنجاح");
            } else {
                appliedDiscountRate = 0;
                renderCheckoutSummary();
                showToast("كود الخصم غير صحيح");
            }
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            showToast("أضف منتجات للسلة أولاً");
            return;
        }

        const subtotal = cart.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.qty) || 1)), 0);
        const total = Math.round(subtotal * (1 - appliedDiscountRate));

        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-6)}`,
            date: new Date().toLocaleDateString("ar-EG"),
            status: "تم التأكيد",
            customerName: document.getElementById("custName").value.trim(),
            phone: document.getElementById("custPhone").value.trim(),
            city: document.getElementById("custCity").value.trim(),
            address: document.getElementById("custAddress").value.trim(),
            paymentMethod: document.getElementById("paymentMethod").value,
            items: [...cart],
            total
        };

        orders.unshift(newOrder);
        saveOrders();

        cart = [];
        appliedDiscountRate = 0;
        saveCart();
        updateBadges();
        renderCheckoutSummary();
        form.reset();

        showToast("تم تأكيد طلبك بنجاح!");
        setTimeout(() => {
            window.location.href = "orders.html";
        }, 700);
    });
}

function initOrdersPage() {
    const listEl = document.getElementById("ordersList");
    if (!listEl) return;

    const clearBtn = document.getElementById("clearOrdersBtn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            orders = [];
            saveOrders();
            initOrdersPage();
            showToast("تم مسح سجل الطلبات");
        });
    }

    if (orders.length === 0) {
        listEl.innerHTML = `<div class="order-card" style="text-align:center; color:var(--text-muted);">لا توجد طلبات مسجلة حتى الآن.</div>`;
        return;
    }

    listEl.innerHTML = orders.map((ord) => `
        <article class="order-card">
            <div class="order-top">
                <strong>رقم الطلب: ${ord.id}</strong>
                <span class="order-badge">${ord.status || "تم التأكيد"}</span>
            </div>
            <div class="order-meta">
                <div><strong>العميل:</strong> ${ord.customerName}</div>
                <div><strong>الموبايل:</strong> ${ord.phone}</div>
                <div><strong>المحافظة:</strong> ${ord.city}</div>
                <div><strong>طريقة الدفع:</strong> ${ord.paymentMethod}</div>
                <div><strong>التاريخ:</strong> ${ord.date}</div>
            </div>
            <div class="order-items-box">
                ${(ord.items || []).map((it) => `
                    <div class="summary-item">
                        <span>${it.name} × ${it.qty}</span>
                        <span>${formatPrice((Number(it.price) || 0) * (Number(it.qty) || 1))}</span>
                    </div>
                `).join("")}
            </div>
            <div class="order-bottom">
                <strong>الإجمالي</strong>
                <strong style="color:var(--accent);">${formatPrice(ord.total)}</strong>
            </div>
        </article>
    `).join("");
}

function renderAdminProductsList() {
    const listEl = document.getElementById("adminProductsList");
    if (!listEl) return;

    listEl.innerHTML = products.map((prod) => `
        <div class="admin-prod-item">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <img src="${prod.image}" alt="${prod.name}">
                <div style="min-width:0;">
                    <div style="font-weight:800; font-size:0.9rem;">${prod.name}</div>
                    <div style="font-size:0.82rem; color:var(--accent); font-weight:800;">${formatPrice(prod.price)} • ${getCategoryLabel(prod.category)}</div>
                </div>
            </div>
            <div class="admin-prod-actions">
                <button type="button" class="edit-price-btn" data-edit-price="${prod.id}">تعديل السعر</button>
                <button type="button" class="danger-btn" data-del-prod="${prod.id}">حذف</button>
            </div>
        </div>
    `).join("");

    listEl.querySelectorAll("[data-edit-price]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idNum = Number(btn.dataset.editPrice);
            const target = products.find((p) => Number(p.id) === idNum);
            if (!target) return;
            const input = prompt(`أدخل السعر الجديد للمنتج (${target.name}):`, target.price);
            if (input === null) return;
            const parsed = Number(input);
            if (!Number.isFinite(parsed) || parsed <= 0) {
                showToast("أدخل سعراً صحيحاً أكبر من صفر");
                return;
            }
            target.price = parsed;
            saveProducts();
            renderAdminProductsList();
            showToast("تم تحديث السعر");
        });
    });

    listEl.querySelectorAll("[data-del-prod]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idNum = Number(btn.dataset.delProd);
            products = products.filter((p) => Number(p.id) !== idNum);
            saveProducts();
            renderAdminProductsList();
            showToast("تم حذف المنتج");
        });
    });
}

function initAdminPage() {
    const form = document.getElementById("addProductForm");
    const resetBtn = document.getElementById("resetProductsBtn");
    if (!form && !resetBtn) return;

    renderAdminProductsList();

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const category = document.getElementById("prodCategory").value;
            const rawSpecs = document.getElementById("prodSpecs").value || "";
            const specs = rawSpecs
                .split("،")
                .map((s) => s.trim())
                .filter(Boolean);

            const maxId = products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
            const newProd = {
                id: maxId + 1,
                name: document.getElementById("prodName").value.trim(),
                category,
                price: Number(document.getElementById("prodPrice").value) || 0,
                rating: Number(document.getElementById("prodRating").value) || 4.7,
                badge: "جديد",
                badgeType: "new",
                image: (document.getElementById("prodImage").value || "").trim() || FALLBACK_IMAGES[category] || FALLBACK_IMAGES.accessories,
                description: (document.getElementById("prodDesc").value || "").trim() || "منتج جديد مضاف من لوحة الإدارة.",
                specs: specs.length > 0 ? specs : [`الفئة: ${getCategoryLabel(category)}`, "متوفر للشحن"]
            };

            products.unshift(newProd);
            saveProducts();
            renderAdminProductsList();
            form.reset();
            showToast("تمت إضافة المنتج بنجاح");
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            products = generate120Products();
            saveProducts();
            renderAdminProductsList();
            showToast("تمت استعادة الـ 120 منتج الافتراضيين");
        });
    }
}

function initAuthPage() {
    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    if (!loginTab || !registerTab || !loginForm || !registerForm) return;

    loginTab.addEventListener("click", () => {
        loginTab.classList.add("active");
        registerTab.classList.remove("active");
        loginForm.style.display = "block";
        registerForm.style.display = "none";
    });

    registerTab.addEventListener("click", () => {
        registerTab.classList.add("active");
        loginTab.classList.remove("active");
        registerForm.style.display = "block";
        loginForm.style.display = "none";
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;

        if (users.some((u) => u.email === email)) {
            showToast("هذا البريد مسجل بالفعل");
            return;
        }

        const newUser = { name, email, password };
        users.push(newUser);
        saveUsers();

        currentUser = { name, email };
        saveCurrentUser();
        renderUserArea();
        showToast(`مرحباً بك يا ${name}`);
        setTimeout(() => {
            window.location.href = "index.html";
        }, 600);
    });

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const found = users.find((u) => u.email === email && u.password === password);
        if (found) {
            currentUser = { name: found.name, email: found.email };
        } else {
            const fallbackName = email.split("@")[0] || "مستخدم";
            currentUser = { name: fallbackName, email };
        }

        saveCurrentUser();
        renderUserArea();
        showToast(`تم تسجيل الدخول بنجاح`);
        setTimeout(() => {
            window.location.href = "index.html";
        }, 600);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderUserArea();
    updateBadges();
    renderCartSidebar();
    renderWishlistSidebar();
    initSidebarsAndScroll();

    initIndexControls();
    renderProductsGrid();

    initProductDetailsPage();
    initCheckoutPage();
    initOrdersPage();
    initAdminPage();
    initAuthPage();
});