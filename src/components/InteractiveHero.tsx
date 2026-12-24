import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { CATALOG_IMAGES, COMPANY_INFO } from '../data/catalog';
import { PageId } from '../types';
import { GoldenStrandsBg } from './GoldenStrandsBg';

const HERO_HEADER_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_4s8q614s8q614s8q_5570eab8.jpg';

interface InteractiveHeroProps {
  onNavigate: (page: PageId) => void;
}

interface MachineHighlight {
  id: string;
  productId: string;
  code: string;
  title: string;
  titleEn: string;
  metric: string;
  image: string;
  detail: string;
  detailEn: string;
}

const MACHINE_HIGHLIGHTS: MachineHighlight[] = [
  {
    id: 'ycm',
    productId: 'ycm-cv102a',
    code: 'YCM CV102A',
    title: 'مركز تفريز رأسي CNC تايواني',
    titleEn: 'Taiwanese CNC Vertical Machining Center',
    metric: 'CNC MILLING MACHINE',
    image: CATALOG_IMAGES.ycmCv102a,
    detail:
      'هيكل زهر MEEHANITE عالي الصلابة لتشغيل قوالب الاسطمبات وقطع الغيار بثبات هندسي متواصل.',
    detailEn:
      'High-rigidity MEEHANITE cast structure engineered for continuous mold and spare parts machining.',
  },
  {
    id: 'taikan',
    productId: 'taikan-tv1270s',
    code: 'TAIKAN T-V1270S',
    title: 'فريزة CNC ثقيلة للمشاوير الواسعة',
    titleEn: 'Heavy-Duty Wide-Travel CNC Mill',
    metric: 'T-V1270S · T-V1685S',
    image: CATALOG_IMAGES.taikanTv1270s,
    detail:
      'متوفرة بطرازي T-V1270S و T-V1685S لتغطية متطلبات الورش الثقيلة وإنتاج الاسطمبات المتوسطة والكبيرة.',
    detailEn:
      'Available in T-V1270S and T-V1685S models for heavy workshops and medium-to-large mold production.',
  },
  {
    id: 'qiaohong',
    productId: 'qiao-hong-cnc',
    code: 'QIAO HONG',
    title: 'ماكينة تفريز CNC للأحمال الثقيلة',
    titleEn: 'Heavy-Load CNC Milling Center',
    metric: 'CNC MILLING CENTER',
    image: CATALOG_IMAGES.qiaoHong,
    detail:
      'صلابة هيكلية عالية ودلائل منزلقة مصممة للقطع القوي على الصلب والزهر بأقل اهتزاز ممكن.',
    detailEn:
      'Superior structural rigidity and box ways designed for heavy cutting on steel and cast iron.',
  },
  {
    id: 'ecoca',
    productId: 'ecoca-sl8',
    code: 'ECOCA SL-8',
    title: 'مخرطة CNC تايوانية للإنتاج الدقيق',
    titleEn: 'Taiwanese Precision CNC Lathe',
    metric: 'CNC LATHE MACHINE',
    image: CATALOG_IMAGES.ecocaSl8,
    detail:
      'أداء موثوق في خراطة الأعمدة والجلب وقطع الغيار الصناعية بمعدلات تكرارية دقيقة.',
    detailEn:
      'Reliable performance turning shafts, bushings, and industrial spare parts with high repeatability.',
  },
];

export function InteractiveHero({ onNavigate }: InteractiveHeroProps) {
  const { isEn, isLight, t } = usePreferences();
  const trackRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('ycm');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Phase 1: Initial hero text rises slightly & fades out as the golden rays sweep
  const heroOpacity = useTransform(scrollYProgress, [0, 0.24, 0.36], [1, 0.4, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.36], [0, -56]);
  const heroPointer = useTransform(scrollYProgress, (v) => (v > 0.32 ? 'none' : 'auto'));
  const heroVis = useTransform(scrollYProgress, (v) => (v > 0.37 ? 'hidden' : 'visible'));

  // Subtle ambient background image fades gracefully on scroll so strands dominate
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [isLight ? 0.14 : 0.2, 0.04]);

  // Phase 2: Ambrel-style 3D perspective showcase card rises flat at the end of scroll
  const cardOpacity = useTransform(scrollYProgress, [0.36, 0.62, 1], [0, 1, 1]);
  const cardY = useTransform(scrollYProgress, [0.36, 0.72, 1], [96, 0, 0]);
  const cardRotateX = useTransform(scrollYProgress, [0.36, 0.74, 1], [26, 0, 0]);
  const cardScale = useTransform(scrollYProgress, [0.36, 0.74, 1], [0.92, 1, 1]);
  const cardPointer = useTransform(scrollYProgress, (v) => (v < 0.44 ? 'none' : 'auto'));
  const cardVis = useTransform(scrollYProgress, (v) => (v < 0.35 ? 'hidden' : 'visible'));

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const activeMachine =
    MACHINE_HIGHLIGHTS.find((m) => m.id === activeId) ?? MACHINE_HIGHLIGHTS[0];

  const handleScrollToCard = () => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.offsetTop + el.offsetHeight - window.innerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      ref={trackRef}
      className="relative h-[240vh] overflow-x-clip border-b border-[#fff0d7]/[0.08] bg-[#0e0904]"
    >
      {/* Sticky Full-Viewport Ambrel Stage (accounts for sticky header height) */}
      <div className="sticky top-[64px] flex h-[calc(100svh-64px)] w-full flex-col items-center justify-center overflow-hidden bg-[#0a0703] sm:top-[78px] sm:h-[calc(100svh-78px)]">
        {/* Atmospheric CNC image very faintly blended behind strands */}
        <motion.img
          src={HERO_HEADER_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          style={{ opacity: bgOpacity }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center mix-blend-luminosity"
        />

        {/* Full-Bleed Live WebGL2 Golden Filament Strands */}
        <div className="pointer-events-none absolute inset-0">
          <GoldenStrandsBg className={isLight ? 'opacity-80' : 'opacity-100'} />
        </div>

        {/* Soft warm vignettes for crisp text legibility without hiding rays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,9,4,0.38)_0%,rgba(14,9,4,0.08)_55%,rgba(14,9,4,0.68)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0e0904] to-transparent"
        />

        {/* ===== PHASE 1: Open Floating Centered Hero Typography on Transparent Glass ===== */}
        <motion.div
          style={{
            opacity: heroOpacity,
            y: heroY,
            pointerEvents: heroPointer,
            visibility: heroVis,
          }}
          className="relative z-20 mx-auto w-full max-w-4xl px-4 sm:px-8"
        >
          <div className="ambrel-hero-glass mx-auto flex w-full flex-col items-center rounded-3xl px-6 py-7 text-center sm:px-12 sm:py-10">
            <div className="ambrel-eyebrow mb-4 justify-center">
              <span className="ambrel-eyebrow-ring" aria-hidden="true" />
              <span className="font-mono tracking-[0.16em] text-[#e7bd64]">
                {t(
                  'ELREDENY CNC · حلول التصنيع والتقسية الصناعية',
                  'ELREDENY CNC · INDUSTRIAL HARDENING & SOLUTIONS'
                )}
              </span>
            </div>

            <h1 className="font-display flex w-full flex-col items-center gap-2.5 text-center tracking-tight text-[#f5f4f7] sm:gap-3">
              <span className="block w-full text-center text-3xl leading-[1.2] font-extrabold whitespace-nowrap text-[#f7e6c4] drop-shadow-[0_0_24px_rgba(231,189,100,0.2)] sm:text-5xl lg:text-6xl">
                {t('شركة الرديني', 'El Redeny Company')}
              </span>
              <span className="block w-full max-w-2xl text-center text-base leading-[1.4] font-semibold text-[#f5f4f7]/92 sm:text-xl lg:text-2xl">
                {t(
                  'ماكينات الـ CNC ومستلزمات الاسطمبات بدقة هندسية',
                  'CNC Machines, Mold Supplies & Precision Tooling'
                )}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-[#f5f4f7]/70 sm:text-sm lg:text-[15px]">
              {t(
                'توريد ماكينات التفريز والخراطة CNC، مستلزمات الاسطمبات، عدد القطع والكربيد، خامات التلميع، سلك ومستهلكات EDM، أدوات القياس الدقيقة، وقسم متكامل لتصنيع قطع الغيار بالـ CNC.',
                'Supplying CNC milling and turning centers, mold accessories, carbide cutting tools, polishing systems, EDM wire, metrology tools, and custom CNC spare parts manufacturing.'
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('cnc')}
                className="ambrel-btn-pri"
              >
                <span>{t('تصفح معرض CNC', 'EXPLORE CNC SHOWROOM')}</span>
                <span className="ambrel-btn-orb" aria-hidden="true">
                  {isEn ? <ArrowRight className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  t(
                    'السلام عليكم شركة الرديني، أرغب في طلب عرض سعر.',
                    'Hello El Redeny Company, I would like to request a quotation.'
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ambrel-btn-sec"
              >
                <MessageCircle className="h-4 w-4 text-[#e7bd64]" />
                <span>{t('اطلب عرض سعر واتساب', 'WHATSAPP QUOTE')}</span>
              </a>

              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ambrel-btn-sec"
              >
                <Download className="h-4 w-4 text-[#f7e6c4]" />
                <span>{t('الكتالوج PDF', 'CATALOG PDF')}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Scroll Cue */}
        <motion.button
          type="button"
          onClick={handleScrollToCard}
          style={{ opacity: scrollCueOpacity }}
          aria-label={t('انتقل للأسفل', 'Scroll down')}
          className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#f7e6c4]/75 transition-colors hover:text-[#e7bd64]"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">
            {t('اسحب للاستكشاف', 'SCROLL')}
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.button>

        {/* ===== PHASE 2: Ambrel 3D Perspective El Redeny Showcase Card ===== */}
        <motion.div
          style={{
            opacity: cardOpacity,
            pointerEvents: cardPointer,
            visibility: cardVis,
            perspective: 1400,
          }}
          className="absolute inset-0 z-30 flex items-center justify-center px-3 py-5 sm:px-6 lg:px-8"
        >
          <motion.div
            style={{
              y: cardY,
              rotateX: cardRotateX,
              scale: cardScale,
              transformOrigin: '50% 0%',
            }}
            className="ambrel-showcase-card w-full max-w-[1160px] overflow-hidden rounded-2xl backdrop-blur-xl"
          >
            {/* Card Centered Title Header */}
            <div className="ambrel-showcase-card-head px-5 py-5 text-center sm:px-8 sm:py-6">
              <div className="ambrel-eyebrow mb-3 justify-center">
                <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                <span className="font-mono tracking-[0.18em] text-[#e7bd64]">
                  ELREDENY CNC
                </span>
              </div>
              <h2 className="font-display flex flex-col items-center gap-1.5 text-[#f5f4f7]">
                <span className="block text-2xl font-extrabold text-[#f7e6c4] sm:text-4xl">
                  {t('شركة الرديني', 'El Redeny Company')}
                </span>
                <span className="block text-sm font-semibold text-[#f5f4f7]/90 sm:text-lg lg:text-xl">
                  {t(
                    'ماكينات الـ CNC ومستلزمات الاسطمبات بدقة هندسية',
                    'CNC Machines, Mold Supplies & Precision Tooling'
                  )}
                </span>
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed text-[#f5f4f7]/62 sm:text-sm">
                {t(
                  'تصفّح أبرز طرازات الماكينات المتوفرة بالكتالوج أو تواصل هاتفياً وبالبريد الرسمي لتأكيد التوفر والمواصفات.',
                  'Preview our featured CNC machines or contact sales directly for availability and official quotations.'
                )}
              </p>
            </div>

            {/* Interactive Featured CNC Machine Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="ambrel-showcase-imgbox flex aspect-[16/10] items-center justify-center border-b border-[#fff0d7]/[0.08] p-4 lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-l">
                <motion.img
                  key={activeMachine.image}
                  src={activeMachine.image}
                  alt={isEn ? activeMachine.titleEn : activeMachine.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0.35, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="h-full max-h-[250px] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {MACHINE_HIGHLIGHTS.map((machine) => {
                      const isActive = machine.id === activeId;
                      return (
                        <button
                          key={machine.id}
                          type="button"
                          onClick={() => setActiveId(machine.id)}
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-all ${
                            isActive
                              ? 'border-[#e7bd64]/65 bg-[#e7bd64]/16 text-[#f7e6c4] shadow-[0_0_16px_rgba(231,189,100,0.18)]'
                              : 'border-[#fff0d7]/[0.08] bg-[#120d08] text-[#f5f4f7]/62 hover:border-[#fff0d7]/20 hover:text-[#f5f4f7]'
                          }`}
                        >
                          {machine.code}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 font-mono text-[11px] tracking-wider text-[#e7bd64]">
                    {activeMachine.metric}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#f5f4f7] sm:text-xl">
                    {isEn ? activeMachine.titleEn : activeMachine.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#f5f4f7]/65 sm:text-sm">
                    {isEn ? activeMachine.detailEn : activeMachine.detail}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#fff0d7]/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#f5f4f7]/65">
                    <a
                      href={`tel:${COMPANY_INFO.phones[0].international}`}
                      className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-[#f7e6c4]"
                      dir="ltr"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#e7bd64]" />
                      <span>{COMPANY_INFO.phones[0].display}</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-[#f7e6c4]"
                      dir="ltr"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#e7bd64]" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        t(
                          `السلام عليكم شركة الرديني، أرغب في معرفة سعر وتوفر الماكينة: ${activeMachine.code}`,
                          `Hello El Redeny Company, I would like a quote for machine: ${activeMachine.code}`
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ambrel-btn-sec h-9 px-4 text-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#e7bd64]" />
                      <span>{t('اسأل عن السعر', 'Ask Price')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('cnc')}
                      className="ambrel-btn-pri h-9 gap-2.5 pr-1.5 pl-4 text-xs"
                    >
                      <span>{t('معرض الماكينات', 'All Machines')}</span>
                      <span className="ambrel-btn-orb h-6 w-6 min-w-6" aria-hidden="true">
                        {isEn ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
