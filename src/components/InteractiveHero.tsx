import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Download, Mail, MessageCircle, Phone, Plus } from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { CATALOG_IMAGES, COMPANY_INFO } from '../data/catalog';
import { PageId } from '../types';
import { GoldenStrandsBg } from './GoldenStrandsBg';
import { ScrambleText } from './ScrambleText';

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
  const { isEn, isLight, lang, t } = usePreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('ycm');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bannerScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.05]);
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const activeMachine =
    MACHINE_HIGHLIGHTS.find((m) => m.id === activeId) ?? MACHINE_HIGHLIGHTS[0];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#fff0d7]/[0.08] bg-[#0e0904]"
    >
      {/* Full-Bleed Ambrel WebGL2 Golden Strands + Subtle Banner Stage */}
      <div className="relative w-full overflow-hidden border-b border-[#fff0d7]/[0.08] bg-[#0a0703]">
        <div className="relative mx-auto flex min-h-[480px] max-w-[1440px] items-end sm:min-h-[540px] lg:min-h-[620px] lg:items-center">
          {/* Atmospheric machine banner blended subtly behind WebGL2 strands */}
          <motion.img
            src={HERO_HEADER_IMAGE}
            alt="شركة الرديني — ELREDENY CNC Industrial Hardening & CNC Solutions"
            referrerPolicy="no-referrer"
            style={{ scale: bannerScale, y: bannerY }}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity ${
              isLight ? 'opacity-20' : 'opacity-28 mix-blend-luminosity'
            }`}
          />

          {/* Live WebGL2 Golden Filament Strands Canvas */}
          <div className="pointer-events-none absolute inset-0">
            <GoldenStrandsBg className={isLight ? 'opacity-75' : 'opacity-95'} />
          </div>

          {/* Warm Espresso Readability Scrim & Vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0904] via-[#0e0904]/30 to-[#0e0904]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0e0904]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0e0904]/70 to-transparent"
          />

          {/* Ambrel Glass Overlay Content */}
          <div className="relative z-10 w-full px-4 py-10 sm:px-7 sm:py-14 lg:px-10">
            <div className="ambrel-wipe-in liquid-glass-card max-w-2xl space-y-4 rounded-2xl p-6 sm:space-y-5 sm:p-8">
              <div className="ambrel-eyebrow">
                <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                <ScrambleText
                  text={t(
                    'ELREDENY CNC · حلول التصنيع والتقسية الصناعية',
                    'ELREDENY CNC · INDUSTRIAL HARDENING & SOLUTIONS'
                  )}
                  lang={lang}
                  speedMs={18}
                  className="font-mono tracking-[0.14em] text-[#e7bd64]"
                />
              </div>

              <h1 className="font-display text-2xl leading-[1.22] font-bold tracking-tight text-[#f5f4f7] sm:text-3xl lg:text-[2.35rem]">
                <ScrambleText
                  text={t(
                    'شركة الرديني — ماكينات الـ CNC ومستلزمات الاسطمبات بدقة هندسية',
                    'El Redeny Company — CNC Machines, Mold Supplies & Precision Tooling'
                  )}
                  lang={lang}
                  delayMs={120}
                  speedMs={16}
                />
              </h1>

              <p className="text-xs leading-relaxed text-[#f5f4f7]/70 sm:text-sm lg:text-[15px]">
                {t(
                  'توريد ماكينات التفريز والخراطة CNC، مستلزمات الاسطمبات، عدد القطع والكربيد، خامات التلميع، سلك ومستهلكات EDM، أدوات القياس الدقيقة، وقسم متكامل لتصنيع قطع الغيار بالـ CNC.',
                  'Supplying CNC milling and turning centers, mold accessories, carbide cutting tools, polishing systems, EDM wire, metrology tools, and custom CNC spare parts manufacturing.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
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
          </div>
        </div>
      </div>

      {/* Interactive Quick CNC Showroom Command Bar (Ambrel Obsidian Card) */}
      <div className="industrial-grid-bg bg-[#0e0904]">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 lg:px-10 lg:py-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Quick Direct Sales Info Strip */}
            <div className="space-y-3 lg:col-span-4">
              <div className="ambrel-eyebrow">
                <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                <span className="font-mono text-[#e7bd64]">
                  {t('تواصل مباشر مع المبيعات', 'DIRECT SALES DESK')}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#f5f4f7]/62">
                {t(
                  'تصفّح أبرز طرازات الماكينات المتوفرة بالكتالوج أو تواصل هاتفياً وبالبريد الرسمي لتأكيد التوفر والمواصفات.',
                  'Preview our featured CNC machines or contact sales directly for availability and official quotations.'
                )}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#f5f4f7]/65">
                <a
                  href={`tel:${COMPANY_INFO.phones[0].international}`}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-[#f7e6c4]"
                  dir="ltr"
                >
                  <Phone className="h-3.5 w-3.5 text-[#e7bd64]" />
                  <span>{COMPANY_INFO.phones[0].display}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phones[1].international}`}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-[#f7e6c4]"
                  dir="ltr"
                >
                  <Phone className="h-3.5 w-3.5 text-[#e7bd64]" />
                  <span>{COMPANY_INFO.phones[1].display}</span>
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
            </div>

            {/* Interactive Featured CNC Machine Preview Card */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-[#fff0d7]/[0.08] bg-[#151210] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="flex aspect-[4/3] items-center justify-center border-b border-[#fff0d7]/[0.08] bg-[#0a0703] p-3 sm:col-span-5 sm:aspect-auto sm:border-b-0 sm:border-l">
                    <motion.img
                      key={activeMachine.image}
                      src={activeMachine.image}
                      alt={isEn ? activeMachine.titleEn : activeMachine.title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.35, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="h-full max-h-[210px] w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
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
                      <h2 className="mt-1 font-display text-base font-bold text-[#f5f4f7]">
                        {isEn ? activeMachine.titleEn : activeMachine.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#f5f4f7]/62">
                        {isEn ? activeMachine.detailEn : activeMachine.detail}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#fff0d7]/[0.08] pt-3.5">
                      <a
                        href={buildWhatsAppUrl(
                          t(
                            `السلام عليكم شركة الرديني، أرغب في معرفة سعر وتوفر الماكينة: ${activeMachine.code}`,
                            `Hello El Redeny Company, I would like a quote for machine: ${activeMachine.code}`
                          )
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e7bd64] hover:text-[#f7e6c4] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t('اسأل عن سعر الماكينة واتساب', 'Ask price on WhatsApp')}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('cnc')}
                        className="inline-flex items-center gap-1 text-xs text-[#f5f4f7]/62 transition-colors hover:text-[#f7e6c4]"
                      >
                        <span>{t('عرض كل الماكينات', 'All machines')}</span>
                        {isEn ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
