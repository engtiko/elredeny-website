export type PageId = 'home' | 'cnc' | 'sectors' | 'about' | 'rfq';

export type DivisionId =
  | 'cnc'
  | 'cnc_tools'
  | 'carbide'
  | 'molds'
  | 'polishing'
  | 'edm'
  | 'metrology'
  | 'manufacturing';

export type BrandName =
  | 'YCM'
  | 'TAIKAN'
  | 'ECOCA'
  | 'QIAO HONG'
  | 'MIMOTO'
  | 'INSIZE'
  | 'VERTEX'
  | 'BESDIA'
  | 'IQK'
  | 'SJC'
  | 'JDC'
  | 'DETRON'
  | 'DITRON'
  | 'WOOARDE'
  | 'JINYU'
  | 'YENPAX'
  | 'ELREDENY';

export interface ProductSpec {
  label: string;
  value: string;
}

export type BuyerGoalId =
  | 'precision_molds'
  | 'heavy_large'
  | 'mass_turning'
  | 'balanced_value';

export interface CncPerformanceScores {
  rigidity: number; // 1–100 الصلابة الهيكلية
  workEnvelope: number; // 1–100 سعة التشغيل والمشوار
  productivity: number; // 1–100 سرعة الإنتاجية
  precision: number; // 1–100 الدقة والثبات الحراري
}

export interface CncTechProfile {
  machineClass: string;
  origin: string;
  structure: string;
  workEnvelope: string;
  spindleOrChuck: string;
  toolSystem: string;
  controllerOptions: string;
  idealWorkload: string;
  recommendedMaterials: string;
  recommendedAccessories: string;
  keyAdvantage: string;
  bestGoals: BuyerGoalId[];
  scores: CncPerformanceScores;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  englishName: string;
  brand: BrandName;
  division: DivisionId;
  categoryLabel: string;
  unit: string;
  availability: string;
  image: string;
  description: string;
  specs: ProductSpec[];
  featured?: boolean;
  cncSubCategory?: 'milling' | 'lathe' | 'workholding';
  cncTechProfile?: CncTechProfile;
}

export interface RfqCartItem {
  product: ProductItem;
  quantity: number;
}

export interface QuotationSubmission {
  id: string;
  reference: string;
  companyName: string;
  engineerName: string;
  phone: string;
  email: string;
  inquiryType: string;
  notes: string;
  items: {
    productId: string;
    sku: string;
    name: string;
    brand: string;
    unit: string;
    quantity: number;
  }[];
  createdAt: string;
}

export interface DivisionMeta {
  id: DivisionId;
  title: string;
  englishTitle: string;
  summary: string;
  metric: string;
  image: string;
  gridSpan: string;
}
