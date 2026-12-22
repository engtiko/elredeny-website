import { BrandName, DivisionMeta, ProductItem } from '../types';

export const COMPANY_INFO = {
  arabicName: 'شركة الرديني',
  englishName: 'EL REDENY COMPANY',
  shortBrand: 'الرديني CNC',
  website: 'www.elredeny.com',
  websiteUrl: 'https://elredeny.com',
  email: 'sales@elredeny.com',
  whatsapp: '201020076343',
  facebookUrl: 'https://www.facebook.com/elredeny.cnc.2025',
  phones: [
    { display: '01020076343', international: '+201020076343', label: 'المبيعات والدعم الفني' },
    { display: '01080804767', international: '+201080804767', label: 'الماكينات وعروض الأسعار' },
    { display: '01091737499', international: '+201091737499', label: 'قسم عدد القطع والكربيد' },
  ],
  secondaryPhones: [] as { display: string; international: string; label: string }[],
  catalogPdfUrl: '/assets/aistudio/_______________4a2d2148.pdf',
};

export const CATALOG_IMAGES = {
  // CNC Machines (Pages 16–19)
  ycmCv102a: '/assets/catalog/cnc-ycm-cv102a.jpg',
  qiaoHong: '/assets/catalog/cnc-qiao-hong.jpg',
  taikanTv1270s: '/assets/catalog/cnc-taikan-tv1270s.jpg',
  taikanTv1685s: '/assets/catalog/cnc-taikan-tv1685s.jpg',
  ecocaSl8: '/assets/catalog/cnc-ecoca-sl8.jpg',
  mimotoLathe: '/assets/catalog/cnc-mimoto-lathe.jpg',

  // CNC Tools & Workholding (Pages 12–15)
  vertexMagnet: '/assets/catalog/cnc-vertex-magnet-25n.jpg',
  endmillGrinders: '/assets/catalog/cnc-endmill-grinders.jpg',
  jinyuJy28: '/assets/catalog/cnc-jinyu-jy28.jpg',
  wooardeVise: '/assets/catalog/cnc-wooarde-vise.jpg',

  // Carbide & Cutting Tools (Pages 6, 7, 9)
  apmtInserts: '/assets/catalog/carbide-apmt-inserts.jpg',
  vbmtInserts: '/assets/catalog/carbide-vbmt-inserts.jpg',
  endmillsSeries: '/assets/catalog/carbide-endmills-series.jpg',
  ss10Tips: '/assets/catalog/carbide-ss10-tips.jpg',

  // Mold Accessories (Page 2)
  moldPillars: '/assets/catalog/mold-pillars-bushings.jpg',
  moldPunches: '/assets/catalog/mold-punch-springs-ejector.jpg',

  // Polishing & Surface Finishing (Pages 3, 4, 5)
  polishingBesdia: '/assets/catalog/polishing-besdia-paste.jpg',
  polishingCeramic: '/assets/catalog/polishing-ceramic-oil-stones.jpg',
  polishingMicroGrinder: '/assets/catalog/polishing-micro-grinder.jpg',
  polishingUltrasound90: '/assets/catalog/polishing-ultrasound-90deg.jpg',
  polishingFeltSand: '/assets/catalog/polishing-felt-sand-stones.jpg',

  // EDM Wire & Consumables (Pages 5, 6)
  edmIqkGelMoly: '/assets/catalog/edm-iqk-gel-moly.jpg',
  edmSjcZinc: '/assets/catalog/edm-sjc-zinc-wire.jpg',

  // Metrology (Pages 7, 8)
  insizeCaliper: '/assets/catalog/metrology-insize-caliper.jpg',
  ditronDial: '/assets/catalog/metrology-ditron-dial.jpg',
  detronDigital: '/assets/catalog/metrology-detron-digital.jpg',
  micrometer: '/assets/catalog/metrology-micrometer.jpg',

  // Manufacturing Department (Pages 10, 11)
  mfgDepartment: '/assets/catalog/mfg-department-parts.jpg',
  mfgShafts: '/assets/catalog/mfg-cnc-shafts.jpg',
  mfgDiscs: '/assets/catalog/mfg-cnc-discs.jpg',
  mfgPrecisionPins: '/assets/catalog/mfg-precision-pins.jpg',
  mfgDiamondWheels: '/assets/catalog/mfg-diamond-wheels.jpg',
  mfgBerylliumCopper: '/assets/catalog/mfg-beryllium-copper.jpg',
};

export interface BrandPartner {
  name: BrandName | string;
  origin: string;
  specialty: string;
}

export const GLOBAL_BRANDS: BrandPartner[] = [
  { name: 'YCM', origin: 'تايوان', specialty: 'مراكز تفريز CNC عالية الصلابة' },
  { name: 'TAIKAN', origin: 'آسيا', specialty: 'ماكينات CNC متعددة المحاور' },
  { name: 'ECOCA', origin: 'تايوان', specialty: 'مخارط CNC دقيقة' },
  { name: 'QIAO HONG', origin: 'تايوان', specialty: 'فرايز CNC للأحمال الثقيلة' },
  { name: 'MIMOTO CNC', origin: 'دولي', specialty: 'مخارط CNC بفرش مائل' },
  { name: 'INSIZE', origin: 'دولي', specialty: 'أدوات القياس والمعايرة' },
  { name: 'VERTEX', origin: 'تايوان', specialty: 'مغناطيسات ومناجل ومستلزمات CNC' },
  { name: 'BESDIA', origin: 'تايوان', specialty: 'مبارد تلميع ترددي وعدد اسطمبات' },
  { name: 'IQK JAPAN', origin: 'اليابان', specialty: 'سلك واير كات مستمر 1080N' },
  { name: 'DETRON', origin: 'تايوان', specialty: 'كاليبرات ديجيتال ومعدات قياس' },
  { name: 'WOOARDE', origin: 'دولي', specialty: 'مناجل هيدروليك لماكينات CNC' },
  { name: 'SJC', origin: 'دولي', specialty: 'سلك نحاس مجلفن بالزنك للواير كات' },
];

export const DIVISIONS: DivisionMeta[] = [
  {
    id: 'cnc',
    title: 'ماكينات CNC (فرايز ومخارط)',
    englishTitle: 'CNC MILLING & LATHE',
    summary:
      'توريد مراكز التفريز الرأسية YCM CV102A و Taikan T-V1270S / T-V1685S و Qiao Hong، ومخارط Ecoca SL-8 و Mimoto CNC.',
    metric: '6 طرازات رائدة',
    image: CATALOG_IMAGES.ycmCv102a,
    gridSpan: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'molds',
    title: 'مستلزمات الاسطمبات',
    englishTitle: 'MOLD ACCESSORIES',
    summary:
      'دلائل مرحلة ومرحلتين، جلب دلائل، مسامير M5–M20، كونيك عدل ومسلوب، سنبك تخريم HSS 2–12 مم، سوست وبنز طرد حراري.',
    metric: '10 خطوط رئيسية',
    image: CATALOG_IMAGES.moldPillars,
    gridSpan: 'lg:col-span-5',
  },
  {
    id: 'carbide',
    title: 'عدد القطع واللقم الكربيد',
    englishTitle: 'CARBIDE & MILLING TOOLS',
    summary:
      'لقم فريزة APMT1604PDER-H2 TP724 ولقم خراطة VBMT160404-PM TC520، فصوص كربيد SS10، وإندميلات كربيد دقيقة R0.5–8mm.',
    metric: 'TP724 · TC520 · SS10',
    image: CATALOG_IMAGES.apmtInserts,
    gridSpan: 'lg:col-span-5',
  },
  {
    id: 'edm',
    title: 'سلك ومستهلكات الواير كات EDM',
    englishTitle: 'EDM WIRE & CONSUMABLES',
    summary:
      'سلك ياباني IQK قطر 0.25 مم بشد 1080N، سلك نحاس مجلفن SJC، سلك ترددي JDC موليبدينوم 0.18 مم 2000 متر، وجيل واير JR3A / JR3B.',
    metric: '0.18mm — 0.25mm',
    image: CATALOG_IMAGES.edmSjcZinc,
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'polishing',
    title: 'التلميع وتشطيب الأسطح',
    englishTitle: 'POLISHING & AIR GRINDERS',
    summary:
      'هاند تلميع هواء تايواني حتى 80,000 RPM، مبارد Besdia ترددية، حجارة سيراميك يابانية، حجارة زيت Bellstone، ومعجون دايموند 3000#.',
    metric: 'حتى 80,000 RPM',
    image: CATALOG_IMAGES.polishingBesdia,
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'metrology',
    title: 'أدوات القياس الدقيقة',
    englishTitle: 'METROLOGY & INSPECTION',
    summary:
      'كاليبرات ديجيتال INSIZE الأصلية بشهادة معايرة، كاليبر ساعة DITRON مقاوم للصدمات، كاليبر ديجيتال DETRON وميكرومتر 0–25 مم.',
    metric: 'دقة 0.01mm',
    image: CATALOG_IMAGES.insizeCaliper,
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'cnc_tools',
    title: 'تجهيزات ومناجل ماكينات CNC',
    englishTitle: 'CNC TOOLS & WORKHOLDING',
    summary:
      'مغناطيس فريزة Vertex قوة شد 25N، منجلة هيدروليك Wooarde 8 بوصة، ماكينات سن إندميل BG-16 / Yenpax، ومتقاب مغناطيسي Jinyu JY28.',
    metric: '25N · 12000N · 8"',
    image: CATALOG_IMAGES.vertexMagnet,
    gridSpan: 'lg:col-span-6',
  },
  {
    id: 'manufacturing',
    title: 'قسم التصنيع الدقيق بالـ CNC',
    englishTitle: 'MANUFACTURING DEPARTMENT',
    summary:
      'تنفيذ كافة قطع الغيار الدقيقة من Stainless Steel, Inconel, Hastelloy, Duplex, Copper بأقطار 0.0004"–1.25" وتوريد نحاس بريليوم وحجر ألماظ.',
    metric: '0.0004" – 1.25"',
    image: CATALOG_IMAGES.mfgShafts,
    gridSpan: 'lg:col-span-6',
  },
];

export const PRODUCTS: ProductItem[] = [
  // ===================== 1. CNC MACHINES (Pages 16–19) =====================
  {
    id: 'ycm-cv102a',
    sku: 'YCM-CV102A',
    name: 'مركز تفريز رأسي CNC طراز YCM CV102A',
    englishName: 'YCM CV102A Vertical Machining Center',
    brand: 'YCM',
    division: 'cnc',
    cncSubCategory: 'milling',
    categoryLabel: 'فرايز CNC',
    unit: 'ماكينة',
    availability: 'متاح بالتعاقد والفحص',
    image: CATALOG_IMAGES.ycmCv102a,
    description:
      'ماكينة تفريز رأسية تايوانية عالية الاعتمادية بهيكل زهر MEEHANITE مصمم لتشغيل قوالب الاسطمبات وقطع الغيار الدقيقة بثبات حراري ممتاز.',
    specs: [
      { label: 'الطراز', value: 'CV102A' },
      { label: 'الفئة', value: 'CNC Milling Machine' },
      { label: 'المنشأ', value: 'تايوان' },
    ],
    featured: true,
    cncTechProfile: {
      machineClass: 'مركز تفريز رأسي VMC متوسط — فئة الاسطمبات الدقيقة',
      origin: 'تايوان (YCM الأصلية)',
      structure: 'هيكل زهر MEEHANITE عالي التخميد للاهتزازات',
      workEnvelope: 'مشوار فئة 1020 × 520 × 540 مم (تُؤكد بالتجهيز)',
      spindleOrChuck: 'سبندل BT40 عالي الثبات الحراري (8,000–10,000 RPM)',
      toolSystem: 'مخزن عدد أوتوماتيكي ATC سريع التبديل (24 أداة)',
      controllerOptions: 'FANUC / MXP (حسب تجهيز الماكينة)',
      idealWorkload: 'اسطمبات الحقن والتشكيل وقطع الغيار عالية الدقة',
      recommendedMaterials: 'صلب اسطمبات H13/P20، استانلس، ألومنيوم، نحاس',
      recommendedAccessories: 'منجلة هيدروليك Wooarde 8" · إندميلات الرديني',
      keyAdvantage: 'أعلى ثبات حراري وتشطيب سطحي ممتاز لقوالب الاسطمبات الدقيقة',
      bestGoals: ['precision_molds', 'balanced_value'],
      scores: {
        rigidity: 91,
        workEnvelope: 76,
        productivity: 86,
        precision: 96,
      },
    },
  },
  {
    id: 'qiao-hong-cnc',
    sku: 'QH-VMC-SERIES',
    name: 'ماكينة تفريز CNC طراز Qiao Hong',
    englishName: 'Qiao Hong CNC Vertical Milling Machine',
    brand: 'QIAO HONG',
    division: 'cnc',
    cncSubCategory: 'milling',
    categoryLabel: 'فرايز CNC',
    unit: 'ماكينة',
    availability: 'متاح للتوريد',
    image: CATALOG_IMAGES.qiaoHong,
    description:
      'فريزة CNC بصلابة هيكلية عالية ودلائل منزلقة مصممة للقطع القوي على الصلب والزهر بأقل اهتزاز ممكن.',
    specs: [
      { label: 'الماركة', value: 'QIAO HONG' },
      { label: 'الفئة', value: 'CNC Milling Machine' },
      { label: 'الأداء', value: 'صلابة قطع عالية' },
    ],
    cncTechProfile: {
      machineClass: 'فريزة CNC رأسية ثقيلة — قطع قوي وتخشن مستمر',
      origin: 'تايوان',
      structure: 'فرش ثقيل بدلائل Box Way ممتصة للصدمات',
      workEnvelope: 'فئة متوسطة إلى ثقيلة (تُحدد حسب الموديل المتاح)',
      spindleOrChuck: 'سبندل عالي العزم BT40 / BT50 للقطع الثقيل',
      toolSystem: 'مخزن عدد ATC للقطع المتعدد',
      controllerOptions: 'FANUC / Mitsubishi / Syntec (حسب التجهيز)',
      idealWorkload: 'تشغيل قطع الصلب والزهر والتفريز الخشن والعميق',
      recommendedMaterials: 'صلب كربوني، زهر رمادي، سبائك صلبة، قوالب كبس',
      recommendedAccessories: 'مغناطيس فريزة Vertex 25N · لقم APMT1604 TP724',
      keyAdvantage: 'صلابة استثنائية في القطع الثقيل وتكلفة تشغيل اقتصادية ممتازة',
      bestGoals: ['heavy_large', 'balanced_value'],
      scores: {
        rigidity: 94,
        workEnvelope: 80,
        productivity: 82,
        precision: 88,
      },
    },
  },
  {
    id: 'taikan-tv1270s',
    sku: 'TK-TV1270S',
    name: 'ماكينة تفريز رأسية CNC طراز Taikan T-V1270S',
    englishName: 'Taikan T-V1270S Heavy-Duty VMC',
    brand: 'TAIKAN',
    division: 'cnc',
    cncSubCategory: 'milling',
    categoryLabel: 'فرايز CNC',
    unit: 'ماكينة',
    availability: 'متاح بالتعاقد والفحص',
    image: CATALOG_IMAGES.taikanTv1270s,
    description:
      'مركز تفريز رأسي بفرش واسع للقطع الثقيل وإنتاج الاسطمبات المتوسطة والكبيرة مع دقة تمركز عالية واستجابة سريعة للمحاور.',
    specs: [
      { label: 'الطراز', value: 'T-V1270S' },
      { label: 'الفئة', value: 'CNC Milling Center' },
      { label: 'التطبيق', value: 'اسطمبات وقطع ثقيلة' },
    ],
    featured: true,
    cncTechProfile: {
      machineClass: 'مركز تفريز رأسي VMC متطور — فئة 1270 متعددة المهام',
      origin: 'آسيا (Taikan CNC)',
      structure: 'تصميم عمود عريض مع دلائل خطية عالية الاستجابة',
      workEnvelope: 'مشوار فئة 1200 × 700 × 650 مم (طاولة واسعة)',
      spindleOrChuck: 'سبندل BT40 عالي السرعة (10,000–12,000 RPM)',
      toolSystem: 'مخزن عدد ذراعي Arm-Type ATC (24 أداة)',
      controllerOptions: 'FANUC / Mitsubishi (تجهيز صناعي معتمد)',
      idealWorkload: 'توازن مثالي بين الاسطمبات المتوسطة والإنتاج السريع',
      recommendedMaterials: 'صلب، استانلس، ألومنيوم، قوالب حقن وكبس',
      recommendedAccessories: 'منجلة هيدروليك Wooarde 8" · كاليبر INSIZE',
      keyAdvantage: 'أفضل توازن بين سعة الطاولة الكبيرة وسرعة التحرك والإنتاجية',
      bestGoals: ['balanced_value', 'precision_molds'],
      scores: {
        rigidity: 89,
        workEnvelope: 88,
        productivity: 94,
        precision: 92,
      },
    },
  },
  {
    id: 'taikan-tv1685s',
    sku: 'TK-TV1685S',
    name: 'ماكينة تفريز رأسية كبيرة طراز Taikan T-V1685S',
    englishName: 'Taikan T-V1685S Large-Format VMC',
    brand: 'TAIKAN',
    division: 'cnc',
    cncSubCategory: 'milling',
    categoryLabel: 'فرايز CNC',
    unit: 'ماكينة',
    availability: 'متاح بالتعاقد والفحص',
    image: CATALOG_IMAGES.taikanTv1685s,
    description:
      'طاولة تشغيل ضخمة ومشوار طولي موسّع مخصص لورش الاسطمبات الثقيلة وهياكل الماكينات الصناعية بأداء مستمر.',
    specs: [
      { label: 'الطراز', value: 'T-V1685S' },
      { label: 'الفئة', value: 'Large CNC Milling' },
      { label: 'التحمل', value: 'تشغيل صناعي ثقيل' },
    ],
    featured: true,
    cncTechProfile: {
      machineClass: 'مركز تفريز رأسي كبير الحجم — فئة 1685 للأحمال الضخمة',
      origin: 'آسيا (Taikan CNC)',
      structure: 'قاعدة زهر مقواة متعددة الدعامات لتحمل الأوزان الثقيلة',
      workEnvelope: 'مشوار فئة 1600 × 850 × 750 مم (أكبر سعة تشغيل)',
      spindleOrChuck: 'سبندل عزم عالٍ BT50 / BT40 ثقيل للقطع العميق',
      toolSystem: 'مخزن عدد صناعي ATC للعدد الثقيلة (24 أداة)',
      controllerOptions: 'FANUC / Mitsubishi',
      idealWorkload: 'اسطمبات السيارات والأجهزة المنزلية وهياكل الماكينات',
      recommendedMaterials: 'كتل الصلب الثقيلة، الزهر، القوالب الكبيرة',
      recommendedAccessories: 'مغناطيس Vertex 25N · لقم فريزة APMT1604',
      keyAdvantage: 'أكبر مشوار وسعة طاولة في المعرض للشغلات والاسطمبات العملاقة',
      bestGoals: ['heavy_large'],
      scores: {
        rigidity: 97,
        workEnvelope: 99,
        productivity: 87,
        precision: 90,
      },
    },
  },
  {
    id: 'ecoca-sl8',
    sku: 'ECOCA-SL8',
    name: 'مخرطة CNC تايوانية طراز Ecoca SL-8',
    englishName: 'Ecoca SL-8 CNC Turning Center',
    brand: 'ECOCA',
    division: 'cnc',
    cncSubCategory: 'lathe',
    categoryLabel: 'مخارط CNC',
    unit: 'ماكينة',
    availability: 'متاح بالتعاقد والفحص',
    image: CATALOG_IMAGES.ecocaSl8,
    description:
      'مخرطة CNC عالية الدقة من شركة Ecoca التايوانية للإنتاج الكمي لقطع الغيار والأعمدة والجلب بمعدلات تشغيل متواصلة.',
    specs: [
      { label: 'الطراز', value: 'SL-8' },
      { label: 'الفئة', value: 'CNC Lathe' },
      { label: 'المنشأ', value: 'تايوان' },
    ],
    featured: true,
    cncTechProfile: {
      machineClass: 'مخرطة CNC تايوانية بفرش مائل — ظرف 8 بوصة',
      origin: 'تايوان (ECOCA الأصلية)',
      structure: 'فرش مائل من قطعة واحدة عالي الصلابة وتصريف سلس للرايش',
      workEnvelope: 'فئة ظرف هيدروليك 8 بوصة لتشغيل الأعمدة والفلانشات',
      spindleOrChuck: 'ظرف هيدروليك 8" مع غراب متحرك هيدروليك',
      toolSystem: 'برج عدد هيدروليك / سيرفو متعدد المحطات (8–12 محطة)',
      controllerOptions: 'FANUC (اعتمادية صناعية عالية)',
      idealWorkload: 'خراطة كمية دقيقة لقطع الغيار والأعمدة والجلب الهيدروليكية',
      recommendedMaterials: 'صلب، استانلس، نحاس، ألومنيوم، تفلون وبلاستيك هندسي',
      recommendedAccessories: 'لقم خراطة VBMT160404-PM TC520 · ميكرومتر 0–25mm',
      keyAdvantage: 'جودة تصنيع تايوانية فائقة ودقة تكرارية مستمرة لخطوط الإنتاج',
      bestGoals: ['mass_turning', 'precision_molds'],
      scores: {
        rigidity: 92,
        workEnvelope: 78,
        productivity: 93,
        precision: 95,
      },
    },
  },
  {
    id: 'mimoto-cnc-lathe',
    sku: 'MIMOTO-SLANT',
    name: 'مخرطة CNC بفرش مائل طراز Mimoto CNC',
    englishName: 'Mimoto Slant-Bed CNC Lathe',
    brand: 'MIMOTO',
    division: 'cnc',
    cncSubCategory: 'lathe',
    categoryLabel: 'مخارط CNC',
    unit: 'ماكينة',
    availability: 'متاح للتوريد',
    image: CATALOG_IMAGES.mimotoLathe,
    description:
      'مخرطة CNC بفرش مائل توفر تصريفاً ممتازاً للرايش وسرعة تبديل عالية للبرج لإنتاج قطع الخراطة الدقيقة.',
    specs: [
      { label: 'الماركة', value: 'MIMOTO CNC' },
      { label: 'التصميم', value: 'Slant-Bed Lathe' },
      { label: 'الاستخدام', value: 'خراطة كمية ودقيقة' },
    ],
    cncTechProfile: {
      machineClass: 'مخرطة CNC بفرش مائل سريعة — إنتاج كمي اقتصادي',
      origin: 'دولي (Mimoto CNC)',
      structure: 'فرش مائل مدمج مع دلائل خطية عالية سرعة التنقل',
      workEnvelope: 'مناسبة لقطع الغيار الصغيرة والمتوسطة والوصلات',
      spindleOrChuck: 'ظرف هيدروليك سريع الاستجابة مع تحكم سرعة متغير',
      toolSystem: 'برج عدد أوتوماتيكي سريع التبديل لتقليل زمن الدورة',
      controllerOptions: 'FANUC / GSK / Syntec (حسب التجهيز)',
      idealWorkload: 'ورش الإنتاج الكمي السريع للقطع الأسطوانية والمسننة',
      recommendedMaterials: 'صلب طري، نحاس، ألومنيوم، استانلس، خامات هندسية',
      recommendedAccessories: 'لقم خراطة VBMT160404-PM · كاليبر DETRON',
      keyAdvantage: 'سرعة دورة تشغيل عالية واستثمار اقتصادي ممتاز للتوسع السريع',
      bestGoals: ['mass_turning', 'balanced_value'],
      scores: {
        rigidity: 84,
        workEnvelope: 74,
        productivity: 96,
        precision: 89,
      },
    },
  },

  // ===================== 2. CNC TOOLS & WORKHOLDING (Pages 12–15) =====================
  {
    id: 'vertex-magnetic-chuck-25n',
    sku: 'VTX-MAG-25N',
    name: 'مغناطيس فريزة CNC من VERTEX قوة شد 25 نيوتن',
    englishName: 'VERTEX 25N Permanent Magnetic Chuck for CNC Milling',
    brand: 'VERTEX',
    division: 'cnc_tools',
    cncSubCategory: 'workholding',
    categoryLabel: 'تجهيزات CNC',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.vertexMagnet,
    description:
      'قاعدة تثبيت مغناطيسية دائمة فائقة القوة من Vertex بقوة شد 25 نيوتن مصممة خصيصاً لتثبيت الشغلات على ماكينات الفريزة CNC.',
    specs: [
      { label: 'قوة الشد', value: '25 N' },
      { label: 'التوافق', value: 'فرايز CNC' },
      { label: 'الماركة', value: 'VERTEX' },
    ],
    featured: true,
  },
  {
    id: 'wooarde-hydraulic-vise-8',
    sku: 'WOO-DYV-6-300',
    name: 'منجلة هيدروليك 8 بوصة WOOARDE طراز DYV-6-300',
    englishName: 'WOOARDE 8" Hydraulic Compact Machine Vise',
    brand: 'WOOARDE',
    division: 'cnc_tools',
    cncSubCategory: 'workholding',
    categoryLabel: 'مناجل CNC',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.wooardeVise,
    description:
      'منجلة هيدروليكية مدمجة مقاس 8 بوصة لمراكز التشغيل CNC توفر قوة ربط متجانسة دون رفع الشغلة لضمان دقة التوازي.',
    specs: [
      { label: 'المقاس', value: '8 بوصة' },
      { label: 'الموديل', value: 'MC DYV-6-300' },
      { label: 'النوع', value: 'هيدروليك CNC' },
    ],
    featured: true,
  },
  {
    id: 'endmill-grinder-bg16',
    sku: 'YNP-BG16-GRIND',
    name: 'ماكينات سن الإندميلات والبنط طراز BG-16 / YENPAX',
    englishName: 'BG-16 / YENPAX Precision End Mill Grinders',
    brand: 'YENPAX',
    division: 'cnc_tools',
    cncSubCategory: 'workholding',
    categoryLabel: 'ماكينات سن العدد',
    unit: 'ماكينة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.endmillGrinders,
    description:
      'ماكينات مكتبية دقيقة لإعادة سن الإندميلات الكربيد و HSS بزوايا قياسية لتخفيض تكلفة عدد القطع داخل الورش والمصانع.',
    specs: [
      { label: 'الموديلات', value: 'BG-16 · YENPAX' },
      { label: 'الوظيفة', value: 'سن الإندميلات' },
      { label: 'التشغيل', value: 'سريع ودقيق' },
    ],
  },
  {
    id: 'jinyu-jy28-magdrill',
    sku: 'JNY-JY28-1200W',
    name: 'متقاب مغناطيسي Jinyu طراز JY28 بقدرة 1200 وات',
    englishName: 'Jinyu JY28 Magnetic Core Drilling Machine',
    brand: 'JINYU',
    division: 'cnc_tools',
    cncSubCategory: 'workholding',
    categoryLabel: 'معدات الثقب',
    unit: 'ماكينة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.jinyuJy28,
    description:
      'متقاب مغناطيسي قوي بقدرة 1200 وات وقوة جذب 12000 نيوتن لثقب الهياكل المعدنية والصلب حتى قطر 28 مم بمشوار 200 مم.',
    specs: [
      { label: 'القدرة / الجهد', value: '1200W · 230V' },
      { label: 'قوة الجذب', value: '12,000 N' },
      { label: 'أقصى قطر / مشوار', value: '28mm / 200mm' },
    ],
  },

  // ===================== 3. CARBIDE & CUTTING TOOLS (Pages 6, 7, 9) =====================
  {
    id: 'apmt1604pder-tp724',
    sku: 'APMT1604PDER-H2',
    name: 'لقم فريزة كربيد APMT1604PDER-H2 درجة TP724',
    englishName: 'Carbide Milling Inserts APMT1604PDER-H2 (TP724)',
    brand: 'ELREDENY',
    division: 'carbide',
    categoryLabel: 'لقم فريزة',
    unit: 'علبة (10 لقم)',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.apmtInserts,
    description:
      'لقم فريزة كربيد عالية المقاومة للحرارة والتآكل بدرجة TP724 مخصصة لتفريز الكتف والأسطح للصلب والسبائك الهندسية.',
    specs: [
      { label: 'الكود', value: 'APMT1604PDER-H2' },
      { label: 'الدرجة', value: 'TP724' },
      { label: 'العبوة', value: '10 لقم / علبة' },
    ],
    featured: true,
  },
  {
    id: 'vbmt160404-tc520',
    sku: 'VBMT160404-PM',
    name: 'لقم خراطة كربيد VBMT160404-PM درجة TC520',
    englishName: 'Carbide Turning Inserts VBMT160404-PM (TC520)',
    brand: 'ELREDENY',
    division: 'carbide',
    categoryLabel: 'لقم خراطة',
    unit: 'علبة (10 لقم)',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.vbmtInserts,
    description:
      'لقم خراطة معينية الشكل بكاسر رايش PM ودرجة TC520 تمنح تشطيباً سطحياً ممتازاً وثباتاً عالياً في الخراطة الدقيقة ونصف التشطيب.',
    specs: [
      { label: 'الكود', value: 'VBMT160404-PM' },
      { label: 'الدرجة', value: 'TC520' },
      { label: 'العبوة', value: '10 لقم / علبة' },
    ],
    featured: true,
  },
  {
    id: 'elredeny-carbide-endmills',
    sku: 'ERD-EM-SERIES',
    name: 'إندميلات كربيد دقيقة (Micro & Performance & Ball Nose)',
    englishName: 'Elredeny Solid Carbide End Mills Series',
    brand: 'ELREDENY',
    division: 'carbide',
    categoryLabel: 'إندميلات كربيد',
    unit: 'قطعة',
    availability: 'متوفر كافة المقاسات',
    image: CATALOG_IMAGES.endmillsSeries,
    description:
      'تشكيلة إندميلات كربيد صلب تشمل السلسلة الدقيقة R0.5–R2.0 وسلسلة الأداء 3.0mm–8.0mm والأطراف الكروية Ball Nose لاسطمبات الحقن والتشكيل.',
    specs: [
      { label: 'السلسلة الدقيقة', value: 'R0.5 – R2.0' },
      { label: 'سلسلة الأداء', value: '3.0mm – 8.0mm' },
      { label: 'الأنواع', value: 'Flat & Ball Nose' },
    ],
    featured: true,
  },
  {
    id: 'ss10-carbide-tips',
    sku: 'CARBIDE-SS10',
    name: 'فصوص كربيد SS10 للخراطة والتشكيل',
    englishName: 'SS10 Brazed Carbide Tips',
    brand: 'ELREDENY',
    division: 'carbide',
    categoryLabel: 'فصوص كربيد',
    unit: 'علبة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.ss10Tips,
    description:
      'فصوص كربيد تينجستن خامة SS10 عالية الصلادة للحام على أقلام الخراطة وعدد التشكيل الخاصة داخل الورش الصناعية.',
    specs: [
      { label: 'الخامة', value: 'SS10 Carbide' },
      { label: 'الاستخدام', value: 'لحام وتصنيع الأقلام' },
      { label: 'التوفر', value: 'كافة المقاسات' },
    ],
  },

  // ===================== 4. MOLD ACCESSORIES (Page 2) =====================
  {
    id: 'mold-guide-pillars-bushings',
    sku: 'MLD-GP-BOLT-CONE',
    name: 'دلائل (مرحلة / مرحلتين)، جلب دلائل، مسامير M5–M20 وكونيك',
    englishName: 'Guide Pillars, Bushings, Bolts (M5–M20) & Locating Cones',
    brand: 'ELREDENY',
    division: 'molds',
    categoryLabel: 'مستلزمات اسطمبات',
    unit: 'طقم / قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.moldPillars,
    description:
      'مجموعة التوجيه والمحاذاة الكاملة للاسطمبات: دلائل مرحلة ومرحلتين، جلب دلائل مقساة، مسامير دليل M5–M20، وكونيك عدل ومسلوب.',
    specs: [
      { label: 'الدلائل', value: 'مرحلة / مرحلتين + جلب' },
      { label: 'المسامير', value: 'M5–M20' },
      { label: 'الكونيك', value: 'عدل / مسلوب' },
    ],
    featured: true,
  },
  {
    id: 'mold-ejector-punch-springs',
    sku: 'MLD-HSS-EJP-SPR',
    name: 'سنبك تخريم HSS (2–12 مم)، سوست، عداد، بنز طرد ومصب حقن',
    englishName: 'HSS Punches, Die Springs, Mold Counter, Ejector Pins & Sprue',
    brand: 'ELREDENY',
    division: 'molds',
    categoryLabel: 'مكونات اسطمبات',
    unit: 'طقم / قطعة',
    availability: 'متوفر كافة الأشكال',
    image: CATALOG_IMAGES.moldPunches,
    description:
      'سنبك تخريم HSS بجميع الأشكال من 2–12 مم، سوست اسطمبات، عداد اسطمبات، بنز طرد حراري، جراب طارد، ومصب حقن مقسى.',
    specs: [
      { label: 'سنبك HSS', value: '2 – 12 مم كافة الأشكال' },
      { label: 'الطرد والحقن', value: 'بنز حراري · جراب · مصب' },
      { label: 'ملحقات', value: 'سوست + عداد اسطمبات' },
    ],
  },

  // ===================== 5. POLISHING & SURFACE FINISHING (Pages 3, 4, 5) =====================
  {
    id: 'besdia-polishing-files-12',
    sku: 'BSD-FILE-PASTE',
    name: 'مبارد تلميع ترددي BESDIA (12 قطعة) ومعجون دايموند 3000# و GUM ELASTIC',
    englishName: 'BESDIA Reciprocating Files (12 Pcs), Diamond Paste 3000# & Gum Elastic',
    brand: 'BESDIA',
    division: 'polishing',
    categoryLabel: 'خامات تلميع',
    unit: 'طقم / عبوة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.polishingBesdia,
    description:
      'مبارد تلميع ترددي أصلية من Besdia (12 قطعة خشانة 140~400) مع معجون تلميع سيراميك دايموند خشانة 3000# (5 جم) وأحجار GUM ELASTIC.',
    specs: [
      { label: 'مبارد BESDIA', value: '12 قطعة · 140~400' },
      { label: 'معجون دايموند', value: '3000# · 5 جم' },
      { label: 'إضافات', value: 'GUM ELASTIC' },
    ],
    featured: true,
  },
  {
    id: 'ceramic-oil-stones-sandpaper',
    sku: 'POL-JP-CER-OIL',
    name: 'حجارة سيراميك يابانية، حجارة جاز (زيت) 130×13×5 وصنفرة',
    englishName: 'Japanese Ceramic Stones, Bellstone Oil Stones & Polishing Discs',
    brand: 'ELREDENY',
    division: 'polishing',
    categoryLabel: 'حجارة وصنفرة تلميع',
    unit: 'عبوة / قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.polishingCeramic,
    description:
      'حجارة تلميع سيراميك يابانية الصنع (180–1000)، حجارة جاز/زيت مقاس 130×13×5 مم (240–2000)، وصنفرة خشانة 60 سمك 10 مم و 240/400/600 سمك 5 مم.',
    specs: [
      { label: 'سيراميك ياباني', value: '180 / 220 / 400–1000' },
      { label: 'حجارة زيت', value: '130×13×5 · 240–2000' },
      { label: 'صنفرة', value: '60 (10mm) · 240–600 (5mm)' },
    ],
  },
  {
    id: 'air-grinder-micro-75k',
    sku: 'TW-MICRO-75K',
    name: 'هاند تلميع هواء عدل تايواني 75,000 لفة/دقيقة',
    englishName: 'Taiwan Micro Air Die Grinder (75,000 RPM)',
    brand: 'ELREDENY',
    division: 'polishing',
    categoryLabel: 'أجهزة تلميع هواء',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.polishingMicroGrinder,
    description:
      'هاند تلميع هوائي عدل صناعة تايوانية عالية الدقة بمعدل دوران 75,000 دورة/الدقيقة وضغط هواء 90 PSI وكوليت 3 مم لتشطيب وتلميع الاسطمبات.',
    specs: [
      { label: 'السرعة', value: '75,000 RPM' },
      { label: 'ضغط الهواء', value: '90 PSI' },
      { label: 'الكوليت / المنشأ', value: '3 مم · تايوان' },
    ],
    featured: true,
  },
  {
    id: 'air-grinder-ultrasound-90deg',
    sku: 'TW-ULTRA-80K-90',
    name: 'هاند تلميع ترددي 80,000 RPM وهاند زاوية 90° (23,500 RPM)',
    englishName: 'Pneumatic Ultrasound Grinder (80K) & 90° Air Die Grinder (23.5K)',
    brand: 'ELREDENY',
    division: 'polishing',
    categoryLabel: 'أجهزة تلميع هواء',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.polishingUltrasound90,
    description:
      'هاند تلميع ترددي تايواني 80,000 دورة/دقيقة وهاند زاوية 90° بسرعة 23,500 دورة/دقيقة بضغط 90 PSI وكوليت 3 مم للوصول للتجاويف الضيقة.',
    specs: [
      { label: 'ترددي', value: '80,000 RPM' },
      { label: 'زاوية 90°', value: '23,500 RPM' },
      { label: 'الضغط / الكوليت', value: '90 PSI · 3 مم' },
    ],
  },
  {
    id: 'felt-bobs-sand-stones',
    sku: 'POL-FELT-SAND-3MM',
    name: 'لباد إكس 3 (هرمي / أسطواني / دائري) وحجارة رمل 3 مم',
    englishName: '3mm Shank Felt Polishing Bobs & Mounted Abrasive Stones',
    brand: 'ELREDENY',
    division: 'polishing',
    categoryLabel: 'ملحقات تلميع 3 مم',
    unit: 'عبوة / قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.polishingFeltSand,
    description:
      'لباد تلميع بشانك 3 مم (هرمي 12×16 مم، أسطواني 16×19×3 مم، دائري 5×30 مم) مع حجارة رمل (هرمي 19×16×3، دائري 20×4×3).',
    specs: [
      { label: 'لباد إكس 3', value: 'هرمي · أسطواني · دائري' },
      { label: 'حجارة رمل', value: '19×16×3 · 20×4×3' },
      { label: 'مقاس الشانك', value: '3 مم' },
    ],
  },

  // ===================== 6. EDM WIRE & CONSUMABLES (Pages 5–6) =====================
  {
    id: 'edm-wire-iqk-japan',
    sku: 'IQK-EDM-025-JDC',
    name: 'سلك واير ياباني IQK 0.25mm وسلك ترددي JDC 0.18mm وجيل JR3A/JR3B',
    englishName: 'IQK Japan EDM Wire 0.25mm, JDC Molybdenum 0.18mm & Gel JR3A/JR3B',
    brand: 'IQK',
    division: 'edm',
    categoryLabel: 'سلك ومستهلكات EDM',
    unit: 'بكرة / عبوة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.edmIqkGelMoly,
    description:
      'سلك واير مستمر ياباني IQK (0.25mm · 5KG · شد 1080N)، سلك ترددي موليبدينوم JDC بالتنجستين (0.18mm · 2000M)، وجيل واير أخضر JR3A وأزرق JR3B.',
    specs: [
      { label: 'سلك IQK ياباني', value: '0.25mm · 5KG · 1080N' },
      { label: 'سلك ترددي JDC', value: '0.18mm · 2000M' },
      { label: 'جيل واير', value: 'JR3A أخضر · JR3B أزرق' },
    ],
    featured: true,
  },
  {
    id: 'edm-wire-sjc-zinc',
    sku: 'SJC-ZINC-025-5KG',
    name: 'سلك نحاس مستمر مجلفن بالزنك SJC قطر 0.25 مم',
    englishName: 'SJC Zinc-Coated Continuous EDM Wire 0.25mm',
    brand: 'SJC',
    division: 'edm',
    categoryLabel: 'سلك واير مجلفن',
    unit: 'بكرة (5 كجم)',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.edmSjcZinc,
    description:
      'سلك نحاس مطلي بالزنك بمقاومة ممتازة للتآكل والصدأ وقوة شد 1000N/mm² يرفع سرعة القطع ويحسن جودة السطح في ماكينات EDM مع خصم خاص للكميات.',
    specs: [
      { label: 'القطر', value: '0.25 mm' },
      { label: 'قوة الشد', value: '1000 N/mm²' },
      { label: 'الطلاء / الوزن', value: 'مجلفن بالزنك · 5 KG' },
    ],
  },

  // ===================== 7. METROLOGY TOOLS (Pages 7–8) =====================
  {
    id: 'insize-digital-caliper',
    sku: 'INS-CAL-DIG-150',
    name: 'كاليبر ديجيتال INSIZE الأصلي بشهادة معايرة',
    englishName: 'INSIZE Original Digital Caliper with Calibration Certificate',
    brand: 'INSIZE',
    division: 'metrology',
    categoryLabel: 'أدوات قياس',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.insizeCaliper,
    description:
      'كاليبر ديجيتال INSIZE الأصلي بالعلبة الخضراء وشهادة المعايرة المصنعية من الاستانلس ستيل المقسى بدقة 0.01 مم وأداء احترافي موثوق.',
    specs: [
      { label: 'الدقة', value: '0.01 mm' },
      { label: 'الماركة', value: 'INSIZE الأصلي' },
      { label: 'المرفقات', value: 'شهادة معايرة' },
    ],
    featured: true,
  },
  {
    id: 'ditron-dial-caliper',
    sku: 'DIT-DIAL-SP',
    name: 'كاليبر ساعة DITRON مقاوم للصدمات (Double-Way Shock-Proof)',
    englishName: 'DITRON Double-Way Shock-Proof Dial Caliper',
    brand: 'DITRON',
    division: 'metrology',
    categoryLabel: 'أدوات قياس',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.ditronDial,
    description:
      'كاليبر ساعة ميكانيكي فائق التحمل من DITRON بآلية مقاومة للصدمات في الاتجاهين لقراءة سريعة وموثوقة بدقة 0.02 مم داخل الورش.',
    specs: [
      { label: 'الآلية', value: 'Double-Way Shock-Proof' },
      { label: 'النوع', value: 'Dial Caliper' },
      { label: 'الماركة', value: 'DITRON' },
    ],
  },
  {
    id: 'detron-digital-caliper',
    sku: 'DET-DIG-150',
    name: 'كاليبر ديجيتال DETRON مقاس 0–150 مم',
    englishName: 'DETRON Stainless Steel Digital Caliper 0–150mm',
    brand: 'DETRON',
    division: 'metrology',
    categoryLabel: 'أدوات قياس',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.detronDigital,
    description:
      'كاليبر ديجيتال DETRON بمقاس 0–150 مم مع تحويل فوري بين البوصة والملليمتر وشاشة قراءة واضحة للفحص السريع.',
    specs: [
      { label: 'المدى', value: '0 – 150 mm' },
      { label: 'التحويل', value: 'inch / mm' },
      { label: 'الماركة', value: 'DETRON' },
    ],
  },
  {
    id: 'outside-micrometer-0-25',
    sku: 'MIC-EXT-0-25',
    name: 'ميكرومتر خارجي 0–25 مم بدقة 0.01 مم',
    englishName: 'Precision Outside Micrometer 0–25mm (0.01mm)',
    brand: 'ELREDENY',
    division: 'metrology',
    categoryLabel: 'أدوات قياس',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.micrometer,
    description:
      'ميكرومتر قياس خارجي 0–25 مم بدقة 0.01 مم مزود بمفتاح معايرة وقفل تثبيت لقياس الأقطار والسماكات الحساسة.',
    specs: [
      { label: 'المدى', value: '0 – 25 mm' },
      { label: 'الدقة', value: '0.01 mm' },
      { label: 'النوع', value: 'ميكرومتر خارجي' },
    ],
  },

  // ===================== 8. MANUFACTURING DEPARTMENT (Pages 10–11) =====================
  {
    id: 'custom-cnc-spare-parts',
    sku: 'ERD-MFG-CNC',
    name: 'تصنيع قطع الغيار الدقيقة بالـ CNC حسب الرسم أو العينة',
    englishName: 'Custom Precision CNC Spare Parts Manufacturing',
    brand: 'ELREDENY',
    division: 'manufacturing',
    categoryLabel: 'قسم التصنيع',
    unit: 'طلب تشغيل',
    availability: 'تنفيذ حسب المواصفة',
    image: CATALOG_IMAGES.mfgDepartment,
    description:
      'تنفيذ كافة قطع الغيار على ماكينات CNC حديثة من خامات Mild Steel, Stainless Steel, Copper, Inconel, Hastelloy, Plastic, Aluminum, Duplex بأقطار من 0.0004" إلى 1.25".',
    specs: [
      { label: 'مدى الأقطار', value: '0.0004" – 1.25"' },
      { label: 'الخامات الخاصة', value: 'Inconel · Hastelloy · Duplex' },
      { label: 'الرسومات', value: 'STEP · DWG · SolidWorks' },
    ],
    featured: true,
  },
  {
    id: 'diamond-grinding-wheels',
    sku: 'ERD-DIA-WHEEL',
    name: 'حجر ألماظ لتجليخ وصقل الفولاذ وقوالب الكربيد وسكاكين الخراطة',
    englishName: 'High-Precision Industrial Diamond Grinding Wheels',
    brand: 'ELREDENY',
    division: 'manufacturing',
    categoryLabel: 'أحجار تجليخ ألماظ',
    unit: 'قطعة',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.mfgDiamondWheels,
    description:
      'أحجار ألماظ عالية الجودة لتجليخ وصقل جميع أنواع الفولاذ والمعادن القاسية، قوالب الكربيد، وأقلام وسكاكين الخراطة بأعلى دقة سطح.',
    specs: [
      { label: 'الخامة', value: 'Industrial Diamond' },
      { label: 'التطبيق', value: 'قوالب الكربيد والفولاذ' },
      { label: 'الأداء', value: 'تجليخ وصقل فائق الدقة' },
    ],
  },
  {
    id: 'beryllium-copper-alloy',
    sku: 'ERD-BECU-ALLOY',
    name: 'نحاس بريليوم عالي الجودة للاسطمبات',
    englishName: 'High-Conductivity Beryllium Copper Alloy for Molds',
    brand: 'ELREDENY',
    division: 'manufacturing',
    categoryLabel: 'خامات اسطمبات خاصة',
    unit: 'قطعة / كجم',
    availability: 'متوفر في المخزن',
    image: CATALOG_IMAGES.mfgBerylliumCopper,
    description:
      'نحاس بريليوم أصلي عالي التوصيل الحراري والصلادة لتحسين كفاءة التبريد وتقليل زمن دورة الإنتاج في اسطمبات حقن البلاستيك.',
    specs: [
      { label: 'الخامة', value: 'Beryllium Copper' },
      { label: 'الاستخدام', value: 'قوالب واسطمبات الحقن' },
      { label: 'التوفر', value: 'أقراص وبارات ومشغولات' },
    ],
  },
];

export const MANUFACTURING_GALLERY = [
  {
    src: CATALOG_IMAGES.mfgDepartment,
    title: 'قسم التصنيع الدقيق بالـ CNC — تنفيذ حسب الرسم أو العينة',
  },
  {
    src: CATALOG_IMAGES.mfgShafts,
    title: 'أعمدة وجلب دقيقة مصنّعة على ماكينات CNC',
  },
  {
    src: CATALOG_IMAGES.mfgDiscs,
    title: 'أقراص وقطع هندسية مقساة ومجلخة بدقة ميكرونية',
  },
  {
    src: CATALOG_IMAGES.mfgPrecisionPins,
    title: 'بنوز ومكونات صناعية عالية الدقة',
  },
  {
    src: CATALOG_IMAGES.mfgDiamondWheels,
    title: 'أحجار ألماظ لتجليخ الكربيد والفولاذ المقسى',
  },
  {
    src: CATALOG_IMAGES.mfgBerylliumCopper,
    title: 'نحاس بريليوم عالي التوصيل الحراري للاسطمبات',
  },
];

export interface QuickBundle {
  id: string;
  title: string;
  subtitle: string;
  items: { productId: string; quantity: number }[];
}

export const QUICK_RFQ_BUNDLES: QuickBundle[] = [
  {
    id: 'bundle-milling-edm',
    title: 'باقة التشغيل السريع (لقم APMT + سلك ياباني IQK + كاليبر INSIZE)',
    subtitle: 'الأكثر طلباً لورش الاسطمبات والتشغيل اليومي',
    items: [
      { productId: 'apmt1604pder-tp724', quantity: 5 },
      { productId: 'edm-wire-iqk-japan', quantity: 2 },
      { productId: 'insize-digital-caliper', quantity: 1 },
    ],
  },
  {
    id: 'bundle-mold-polishing',
    title: 'باقة تلميع الاسطمبات (هاند هواء تايواني + مبارد Besdia + حجارة سيراميك)',
    subtitle: 'تجهيز كامل لمرحلة تشطيب وتلميع قوالب الحقن',
    items: [
      { productId: 'air-grinder-micro-75k', quantity: 1 },
      { productId: 'besdia-polishing-files-12', quantity: 1 },
      { productId: 'ceramic-oil-stones-sandpaper', quantity: 2 },
    ],
  },
];

export const MANUFACTURING_MATERIALS = [
  { name: 'Stainless Steel', arabic: 'استانلس ستيل' },
  { name: 'Mild Steel', arabic: 'صلب كربوني' },
  { name: 'Inconel', arabic: 'إنكونيل (سبائك حرارية)' },
  { name: 'Hastelloy', arabic: 'هاستيلوي مقاوم للتآكل' },
  { name: 'Duplex', arabic: 'دوبلكس ستيل' },
  { name: 'Copper & Beryllium Copper', arabic: 'نحاس ونحاس بريليوم' },
  { name: 'Aluminum', arabic: 'ألومنيوم صناعي' },
  { name: 'Engineering Plastic', arabic: 'بلاستيك هندسي' },
];
