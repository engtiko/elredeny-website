/* El Redeny Company — Real Catalog Data (from official 19-page catalog) */
window.ELREDENY_COMPANY = {
  whatsapp: '201020076343',
  phones: ['01020076343', '01080804767', '01091737499'],
  email: 'sales@elredeny.com',
  facebook: 'https://www.facebook.com/elredeny.cnc.2025',
  website: 'www.elredeny.com'
};

window.ELREDENY_CATEGORIES = [
  {
    id: 1, slug: 'mold-accessories',
    ar: 'إكسسوارات القوالب والإسطمبات', en: 'Mold Accessories',
    desc_ar: 'دلائل وجلب وسوست وبنوز طرد ومصبات حقن لقوالب البلاستيك والتشكيل.',
    desc_en: 'Guide pillars, bushings, die springs, ejector pins, and sprue bushings.',
    thumb: 'assets/images/products/guide-pins.jpg'
  },
  {
    id: 2, slug: 'polishing-finishing',
    ar: 'أدوات التلميع وتشطيب الأسطح', en: 'Polishing & Finishing',
    desc_ar: 'مبارد Besdia، حجارة سيراميك يابانية، معجون دايموند، وهاندات تلميع هوائية.',
    desc_en: 'Besdia files, Japanese ceramic stones, diamond paste, and air die grinders.',
    thumb: 'assets/images/products/besdia-files.jpg'
  },
  {
    id: 3, slug: 'edm-wire',
    ar: 'أسلاك ومستلزمات الواير كت EDM', en: 'EDM Wire & Supplies',
    desc_ar: 'أسلاك نحاس وموليبدينوم يابانية، أسلاك مجلفنة بالزنك، وجيل واير كت.',
    desc_en: 'Japanese brass wire, zinc-coated wire, molybdenum wire, and EDM gels.',
    thumb: 'assets/images/products/edm-wire-iqk.jpg'
  },
  {
    id: 4, slug: 'tools-carbide-metrology',
    ar: 'عدد القطع والكربيد وأدوات القياس', en: 'Cutting Tools & Metrology',
    desc_ar: 'إندميلات ولقم كربيد، بوكليزات ديجيتال وساعة، وميكرومترات دقيقة.',
    desc_en: 'Carbide end mills, milling & turning inserts, calipers, and micrometers.',
    thumb: 'assets/images/products/carbide-endmills.jpg'
  },
  {
    id: 5, slug: 'manufacturing-cnc',
    ar: 'التصنيع والسبائك الخاصة CNC', en: 'Custom CNC & Alloys',
    desc_ar: 'تصنيع أعمدة وجلب وفلانشات حسب الرسم الهندسي، ونحاس بريليوم للقوالب.',
    desc_en: 'Custom shafts, bushings, flanges to CAD drawings, and beryllium copper.',
    thumb: 'assets/images/products/cnc-precision-shafts.jpg'
  },
  {
    id: 6, slug: 'cnc-tools',
    ar: 'تجهيزات ومعدات الفريزة والورش', en: 'CNC Tooling & Equipment',
    desc_ar: 'مغناطيس فريزة، مناجل هيدروليك، ماكينات سن إندميل، ومثاقب مغناطيسية.',
    desc_en: 'Magnetic chucks, hydraulic vises, end mill sharpeners, and magnetic drills.',
    thumb: 'assets/images/products/wooarde-hydraulic-vise.jpg'
  },
  {
    id: 7, slug: 'cnc-machines',
    ar: 'ماكينات الفريزة والمخارط CNC', en: 'CNC Milling & Lathes',
    desc_ar: 'مراكز تشغيل رأسية ومخارط CNC من YCM وTaikan وECOCA وMIMOTO.',
    desc_en: 'Vertical machining centers and CNC lathes from YCM, Taikan, ECOCA, and MIMOTO.',
    thumb: 'assets/images/products/taikan-tv1270s.jpg'
  }
];

window.ELREDENY_PRODUCTS = [
  // Category 1
  { sku:'ER-MA-001', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'guide-pins.jpg', ar:'دلايل إسطمبات (مرحلة / مرحلتين)', en:'Guide Pillars / Pins (Single & Two-Stage)', spec_ar:'صلب مقسى ومعالج حرارياً لثبات المحاذاة في قوالب الحقن والضغط.', spec_en:'Hardened, heat-treated steel for reliable mold alignment.' },
  { sku:'ER-MA-002', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'leader-pin-m5-m20.jpg', ar:'مسمار دليل (M5 إلى M20)', en:'Shoulder / Stop Guide Pin M5–M20', spec_ar:'المقاسات: M5, M6, M7, M10, M12, M16, M20.', spec_en:'Sizes M5 through M20 with high wear resistance.' },
  { sku:'ER-MA-003', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'guide-bushings.jpg', ar:'جلب دلائل إسطمبات', en:'Guide Bushings', spec_ar:'مطابقة لمقاسات الدلايل لضمان انزلاق سلس وتقليل الاحتكاك.', spec_en:'Matched guide bushings for smooth sliding inside the mold.' },
  { sku:'ER-MA-004', cat:1, brand:'El Redeny', unit_ar:'طقم', unit_en:'Set', img:'conic-taper-lock.jpg', ar:'كونيك إسطمبات (عدل ومسلوب)', en:'Conic Taper Interlock (Straight & Tapered)', spec_ar:'لضبط السنترة الدقيقة بين نصفي القالب.', spec_en:'Precision centering between mold halves.' },
  { sku:'ER-MA-005', cat:1, brand:'HSS', unit_ar:'قطعة', unit_en:'Pc', img:'hss-punches.jpg', ar:'سنبك تخريم HSS', en:'HSS Punch Pins', spec_ar:'مقاسات من 2 مم إلى 12 مم — صلب سرعات عالية.', spec_en:'2mm to 12mm high-speed steel punches for stamping dies.' },
  { sku:'ER-MA-006', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'die-springs.jpg', ar:'سوست إسطمبات', en:'Die Springs', spec_ar:'أحمال خفيفة ومتوسطة وثقيلة بأطوال متعددة.', spec_en:'Light, medium, and heavy-load standard die springs.' },
  { sku:'ER-MA-007', cat:1, brand:'PROGRESSIVE', unit_ar:'قطعة', unit_en:'Pc', img:'mold-counter.jpg', ar:'عداد إسطمبات', en:'Mold Cycle Counter', spec_ar:'موديل Progressive لتسجيل عدد ضربات القالب بدقة.', spec_en:'Progressive counter for tracking mold cycles and maintenance.' },
  { sku:'ER-MA-008', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'ejector-pin.jpg', ar:'بنز طرد حراري', en:'Nitrided Ejector Pin', spec_ar:'سطح صلب مقاوم للتآكل مع قلب مرن لقوالب الحقن.', spec_en:'Hardened nitrided surface with ductile core.' },
  { sku:'ER-MA-009', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'ejector-sleeve.jpg', ar:'جراب طارد', en:'Ejector Sleeve', spec_ar:'لطرد الأجزاء الأسطوانية والبنوز بدقة بدون تشويه.', spec_en:'Hollow sleeve for clean ejection of cylindrical parts.' },
  { sku:'ER-MA-010', cat:1, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'sprue-bushing.jpg', ar:'مصب حقن', en:'Sprue Bushing', spec_ar:'صلب مقسى بمجرى مخروطي مصقول لتدفق الخامات.', spec_en:'Hardened steel bushing with polished tapered channel.' },

  // Category 2
  { sku:'ER-PF-011', cat:2, brand:'Besdia', unit_ar:'طقم', unit_en:'Set', img:'besdia-files.jpg', ar:'مبارد تلميع ترددي Besdia (12 قطعة)', en:'Besdia Diamond Reciprocating Files (12 Pcs)', spec_ar:'خشانات من 140 إلى 400 للتلميع والتشطيب الدقيق.', spec_en:'12-piece set, grits #140 to #400 for precision finishing.' },
  { sku:'ER-PF-012', cat:2, brand:'El Redeny', unit_ar:'سرنجة 5 جم', unit_en:'5g Syringe', img:'diamond-paste.jpg', ar:'معجون تلميع سيراميك دايموند (#3000)', en:'Ceramic Diamond Lapping Paste #3000', spec_ar:'خشانة 3000 للوصول إلى درجة تلميع المرآة.', spec_en:'High-concentration paste for mirror-finish polishing.' },
  { sku:'ER-PF-013', cat:2, brand:'El Redeny', unit_ar:'علبة', unit_en:'Box', img:'gum-elastic.jpg', ar:'مطاط تلميع GUM ELASTIC', en:'GUM ELASTIC Polishing Points', spec_ar:'لتنعيم التجاويف والمنحنيات دون حفر المعدن.', spec_en:'Rubberized points for smooth cavities without gouging.' },
  { sku:'ER-PF-014', cat:2, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'abrasive-flaps.jpg', ar:'صنفرة تلميع دائرية', en:'Abrasive Flap Wheels', spec_ar:'خشانات 60 / 240 / 400 / 600.', spec_en:'Available in grits #60, #240, #400, and #600.' },
  { sku:'ER-PF-015', cat:2, brand:'Japan', unit_ar:'قطعة', unit_en:'Pc', img:'ceramic-stones.jpg', ar:'حجارة تلميع سيراميك يابانية', en:'Japanese Ceramic Polishing Stones', spec_ar:'خشانات 180 / 220 / 400 / 600 / 800 / 1000.', spec_en:'Made in Japan. Grits #180 to #1000 for EDM mark removal.' },
  { sku:'ER-PF-016', cat:2, brand:'Bellstone', unit_ar:'قطعة', unit_en:'Pc', img:'oil-stones.jpg', ar:'حجارة جاز / زيت Bellstone', en:'Bellstone Oil Polishing Stones', spec_ar:'مقاس 130×13×5 مم — خشانات 240 حتى 2000.', spec_en:'130×13×5mm stones in grits #240 through #2000.' },
  { sku:'ER-PF-017', cat:2, brand:'Taiwan', unit_ar:'جهاز', unit_en:'Unit', img:'micro-die-grinder.jpg', ar:'هاند تلميع عدل (Micro Air Grinder)', en:'Micro Air Die Grinder (Straight)', spec_ar:'75,000 لفة/دقيقة — ضغط 90 PSI — كوليت 3 مم.', spec_en:'75,000 rpm, 90 PSI air pressure, 3mm collet.' },
  { sku:'ER-PF-018', cat:2, brand:'TSH Taiwan', unit_ar:'جهاز', unit_en:'Unit', img:'ultrasound-grinder.jpg', ar:'هاند تلميع ترددي (Ultrasound)', en:'Pneumatic Ultrasound Reciprocating Grinder', spec_ar:'80,000 لفة/دقيقة — ضغط 90 PSI — كوليت 3 مم.', spec_en:'80,000 rpm, 90 PSI, 3mm collet — Taiwan.' },
  { sku:'ER-PF-019', cat:2, brand:'Taiwan', unit_ar:'جهاز', unit_en:'Unit', img:'angle-die-grinder.jpg', ar:'هاند تلميع زاوية 90°', en:'90° Air Die Grinder', spec_ar:'23,500 لفة/دقيقة — للوصول للأماكن الضيقة والزوايا.', spec_en:'23,500 rpm, 90 PSI — ideal for tight corners.' },
  { sku:'ER-PF-020', cat:2, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'felt-bob-x3.jpg', ar:'لباد تلميع آكس 3 مم', en:'Wool Felt Polishing Bobs (3mm Shank)', spec_ar:'أشكال هرمي وأسطواني ودائري بمقاسات متعددة.', spec_en:'Cone, cylinder, and wheel shapes on 3mm shanks.' },
  { sku:'ER-PF-021', cat:2, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'mounted-stones.jpg', ar:'حجارة رمل على آكس 3 مم', en:'Mounted Abrasive Stones (3mm Shank)', spec_ar:'أشكال هرمي 19×16×3 مم ودائري 20×4×3 مم.', spec_en:'Mounted stones in conical and cylindrical profiles.' },

  // Category 3
  { sku:'ER-ED-022', cat:3, brand:'IQK Japan', unit_ar:'بكرة 5 كجم', unit_en:'5kg Spool', img:'edm-wire-iqk.jpg', ar:'سلك واير مستمر ياباني IQK 0.25mm', en:'EDM Brass Wire IQK Japan 0.25mm (5kg)', spec_ar:'القطر 0.25 مم — قوة الشد 1080N.', spec_en:'0.25mm Japanese brass wire, 1080N tensile strength.' },
  { sku:'ER-ED-023', cat:3, brand:'SDC', unit_ar:'بكرة', unit_en:'Spool', img:'zinc-coated-wire-sdc.jpg', ar:'سلك نحاس مجلفن بالزنك SDC', en:'Zinc-Coated EDM Wire SDC', spec_ar:'مقاومة عالية للتآكل وأداء قطع ثابت (أسعار خاصة للكميات).', spec_en:'High-speed cutting, corrosion resistant. Bulk pricing available.' },
  { sku:'ER-ED-024', cat:3, brand:'JDC / JINMING', unit_ar:'بكرة 2000م', unit_en:'2000m Spool', img:'edm-molybdenum-jdc.jpg', ar:'سلك واير ترددي JDC موليبدينوم', en:'EDM Molybdenum Wire JDC 0.18mm (2000m)', spec_ar:'القطر 0.18 مم — الطول 2000 م — مزود بالتنجستين.', spec_en:'0.18mm molybdenum wire with tungsten alloy, 2000m spool.' },
  { sku:'ER-ED-025', cat:3, brand:'JR3A', unit_ar:'عبوة', unit_en:'Bottle', img:'gel-wire-jr3a.jpg', ar:'جيل واير أخضر JR3A', en:'EDM Gel Wire JR3A (Green)', spec_ar:'تبريد مثالي وثبات التفريغ لماكينات الواير الترددي.', spec_en:'Stable discharge coolant gel for reciprocating wire EDM.' },
  { sku:'ER-ED-026', cat:3, brand:'JR3B', unit_ar:'عبوة', unit_en:'Bottle', img:'gel-wire-jr3b.jpg', ar:'جيل واير أزرق JR3B', en:'EDM Gel Wire JR3B (Blue)', spec_ar:'يطيل عمر السلك ويحسن نعومة سطح القطع.', spec_en:'Extends wire life and improves cut surface finish.' },

  // Category 4
  { sku:'ER-TC-027', cat:4, brand:'SS10', unit_ar:'قطعة', unit_en:'Pc', img:'carbide-tips-ss10.jpg', ar:'فصوص كربيد SS10', en:'Carbide Brazed Tips SS10', spec_ar:'صلادة عالية للخراطة والتشكيل والأعمال الشاقة.', spec_en:'Solid carbide tips for heavy-duty turning and shaping.' },
  { sku:'ER-TC-028', cat:4, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'carbide-endmills.jpg', ar:'إندميل كربيد Precision Machining', en:'Carbide End Mills (Micro / Performance / Ball)', spec_ar:'أدوات دقيقة R0.5–R2.0، وأداء 3–8 مم، وأطراف كروية.', spec_en:'Micro R0.5–R2.0, performance 3–8mm, and ball nose.' },
  { sku:'ER-TC-029', cat:4, brand:'TP724', unit_ar:'علبة 10 قطع', unit_en:'Box (10)', img:'apmt-inserts.jpg', ar:'لقم تفريز كربيد APMT1604PDER-H2', en:'Carbide Milling Inserts APMT1604PDER-H2', spec_ar:'جريد TP724 — العبوة 10 قطع.', spec_en:'Grade TP724 milling inserts, 10 pieces per box.' },
  { sku:'ER-TC-030', cat:4, brand:'T0520', unit_ar:'علبة 10 قطع', unit_en:'Box (10)', img:'vbmt-inserts.jpg', ar:'لقم خراطة كربيد VBMT160404-PM', en:'Carbide Turning Inserts VBMT160404-PM', spec_ar:'جريد T0520 — للخراطة الدقيقة — 10 قطع.', spec_en:'Grade T0520 turning inserts, 10 pieces per box.' },
  { sku:'ER-TC-031', cat:4, brand:'INSIZE', unit_ar:'قطعة', unit_en:'Pc', img:'insize-caliper.jpg', ar:'بوكليز ديجيتال INSIZE', en:'INSIZE Digital Vernier Caliper', spec_ar:'بالعلبة الأصلية وشهادة المعايرة.', spec_en:'Original case with calibration certificate.' },
  { sku:'ER-TC-032', cat:4, brand:'DITRON', unit_ar:'قطعة', unit_en:'Pc', img:'ditron-dial-caliper.jpg', ar:'بوكليز ساعة DITRON', en:'DITRON Dial Caliper (Shock-Proof)', spec_ar:'دقة 0.02 مم — حماية ضد الصدمات Double-Way.', spec_en:'0.02mm accuracy with double-way shock protection.' },
  { sku:'ER-TC-033', cat:4, brand:'DETRON', unit_ar:'قطعة', unit_en:'Pc', img:'detron-digital-caliper.jpg', ar:'بوكليز ديجيتال DETRON 150 مم', en:'DETRON Digital Caliper 150mm', spec_ar:'شاشة LCD للقياس الخارجي والداخلي والأعماق.', spec_en:'Clear LCD for OD, ID, and depth measurement.' },
  { sku:'ER-TC-034', cat:4, brand:'El Redeny', unit_ar:'قطعة', unit_en:'Pc', img:'micrometer-0-25.jpg', ar:'ميكرومتر خارجي 0–25 مم', en:'Outside Micrometer 0–25mm (0.01mm)', spec_ar:'دقة 0.01 مم مع مفتاح معايرة وقابض احتكاك.', spec_en:'0.01mm graduation with calibration key and ratchet.' },

  // Category 5
  { sku:'ER-MF-035', cat:5, brand:'El Redeny Mfg', unit_ar:'حسب الطلب', unit_en:'Custom', img:'cnc-precision-shafts.jpg', ar:'تصنيع أعمدة وقطع غيار CNC دقيقة', en:'Custom CNC Shafts & Precision Spare Parts', spec_ar:'ستانلس، صلب، نحاس، ألومنيوم، بلاستيك، إنكونيل. تفاوت ±0.001 بوصة.', spec_en:'Stainless, steel, copper, aluminum, Inconel. ±0.001" tolerance.' },
  { sku:'ER-MF-036', cat:5, brand:'El Redeny Mfg', unit_ar:'حسب الطلب', unit_en:'Custom', img:'cnc-spare-rings.jpg', ar:'تصنيع حلقات وجلب وفلانشات CNC', en:'Custom CNC Rings, Bushings & Flanges', spec_ar:'تنفيذ حسب الرسم الهندسي أو العينة.', spec_en:'Machined to drawing or sample reverse engineering.' },
  { sku:'ER-MF-037', cat:5, brand:'El Redeny', unit_ar:'حجر', unit_en:'Wheel', img:'diamond-wheel.jpg', ar:'حجر ألماظ لتجليخ الكربيد والفولاذ', en:'Precision Diamond Grinding Wheel', spec_ar:'مثالي لقوالب الكربيد وسكاكين الخراطة.', spec_en:'Designed for carbide dies and cutting tool grinding.' },
  { sku:'ER-MF-038', cat:5, brand:'El Redeny', unit_ar:'كجم / قطعة', unit_en:'kg / Pc', img:'beryllium-copper.jpg', ar:'نحاس بريليوم للقوالب والأقطاب', en:'Beryllium Copper Alloy', spec_ar:'متوفر خام أو مشغل حسب الرسم لقوالب الحقن.', spec_en:'High thermal conductivity alloy, raw or machined.' },
  { sku:'ER-MF-039', cat:5, brand:'El Redeny Mfg', unit_ar:'طقم', unit_en:'Set', img:'ejector-pins-slides.jpg', ar:'بنوز وسلايدات مكونات صناعية دقيقة', en:'Precision Mold Pins & Slides', spec_ar:'مكونات تشغيل عالية الاعتمادية لقوالب الحقن والضغط.', spec_en:'High-precision components for injection and stamping molds.' },
  { sku:'ER-MF-040', cat:5, brand:'El Redeny Mfg', unit_ar:'حسب الطلب', unit_en:'Custom', img:'cnc-custom-plates.jpg', ar:'أقراص ومشغولات CNC مخصصة', en:'Custom Machined Slotted Discs & Plates', spec_ar:'تشغيل فريزة CNC وواير كت حسب المواصفات.', spec_en:'CNC milled and wire-EDM slotted discs to spec.' },

  // Category 6
  { sku:'ER-CT-041', cat:6, brand:'VETEX', unit_ar:'قطعة', unit_en:'Pc', img:'vetex-magnetic-chuck.jpg', ar:'مغناطيس فريزة VETEX (25 نيوتن)', en:'VETEX Permanent Magnetic Chuck (25N)', spec_ar:'تثبيت آمن ودقيق لشغلات الفريزة CNC.', spec_en:'Strong holding force for accurate CNC milling.' },
  { sku:'ER-CT-042', cat:6, brand:'YENPAX', unit_ar:'ماكينة', unit_en:'Machine', img:'endmill-sharpener.jpg', ar:'ماكينة سن الإندميلات YENPAX / BG-13', en:'End Mill Sharpening Machine (YENPAX / BG-13)', spec_ar:'إعادة شحذ أدوات القطع لتقليل تكلفة الاستهلاك.', spec_en:'Precision re-grinding to reduce workshop tooling cost.' },
  { sku:'ER-CT-043', cat:6, brand:'Jinyu', unit_ar:'ماكينة', unit_en:'Machine', img:'jinyu-mag-drill.jpg', ar:'مثقاب مغناطيسي Jinyu JY28', en:'Jinyu Magnetic Drill JY28 (1200W)', spec_ar:'230V — قدرة 1200W — قطر حتى 28 مم — قوة 12000N.', spec_en:'1200W, up to 28mm drill, 12000N magnetic force.' },
  { sku:'ER-CT-044', cat:6, brand:'WOOARDE', unit_ar:'قطعة', unit_en:'Pc', img:'wooarde-hydraulic-vise.jpg', ar:'منجلة هيدروليك 8 بوصة WOOARDE', en:'WOOARDE 8" Hydraulic Machine Vise', spec_ar:'موديل MC DYV-6-300 لتثبيت هيدروليكي عالٍ.', spec_en:'Model DYV-6-300 heavy-duty hydraulic clamping.' },

  // Category 7
  { sku:'ER-MC-045', cat:7, brand:'YCM', unit_ar:'ماكينة', unit_en:'Machine', img:'ycm-cv102a.jpg', ar:'ماكينة فريزة CNC YCM CV102A', en:'YCM CV102A Vertical Machining Center', spec_ar:'مركز تشغيل رأسي عالي الصلابة لأعمال القوالب والإنتاج.', spec_en:'Rigid VMC for mold making and production runs.' },
  { sku:'ER-MC-046', cat:7, brand:'QIAO HONG', unit_ar:'ماكينة', unit_en:'Machine', img:'qiao-hong-vmc.jpg', ar:'ماكينة فريزة CNC QIAO HONG', en:'QIAO HONG Vertical Machining Center', spec_ar:'هيكل متين ووحدة تحكم صناعية متطورة.', spec_en:'Heavy-frame VMC with modern industrial controller.' },
  { sku:'ER-MC-047', cat:7, brand:'Taikan', unit_ar:'ماكينة', unit_en:'Machine', img:'taikan-tv1270s.jpg', ar:'ماكينة فريزة CNC Taikan T-V1270S', en:'Taikan T-V1270S CNC Milling Machine', spec_ar:'مشوار تشغيل كبير لأعمال الإسطمبات الثقيلة.', spec_en:'Large travel VMC for heavy mold and die work.' },
  { sku:'ER-MC-048', cat:7, brand:'Taikan', unit_ar:'ماكينة', unit_en:'Machine', img:'taikan-tv1685s.jpg', ar:'ماكينة فريزة CNC Taikan T-V1685S', en:'Taikan T-V1685S Heavy Duty VMC', spec_ar:'للمشغولات الكبيرة والقوالب الصناعية الضخمة.', spec_en:'Heavy-duty machining center for large industrial molds.' },
  { sku:'ER-MC-049', cat:7, brand:'ECOCA', unit_ar:'ماكينة', unit_en:'Machine', img:'ecoca-sl8.jpg', ar:'مخرطة CNC ECOCA SL-8', en:'ECOCA SL-8 CNC Slant-Bed Lathe', spec_ar:'سرير مائل لإنتاج الأعمدة والقطع الدوارة بدقة.', spec_en:'Slant-bed CNC lathe for precision shafts and turned parts.' },
  { sku:'ER-MC-050', cat:7, brand:'MIMOTO CNC', unit_ar:'ماكينة', unit_en:'Machine', img:'mimoto-lathe.jpg', ar:'مخرطة CNC MIMOTO', en:'MIMOTO CNC Turning Center', spec_ar:'لتشغيل المعادن والأجزاء المتكررة بكفاءة عالية.', spec_en:'Modern turning center for repeatable production.' }
];
