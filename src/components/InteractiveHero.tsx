import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Download, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { CATALOG_IMAGES, COMPANY_INFO } from '../data/catalog';
import { PageId } from '../types';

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
  metric: string;
  image: string;
  detail: string;
}

const MACHINE_HIGHLIGHTS: MachineHighlight[] = [
  {
    id: 'ycm',
    productId: 'ycm-cv102a',
    code: 'YCM CV102A',
    title: 'مركز تفريز رأسي CNC تايواني',
    metric: 'CNC MILLING MACHINE',
    image: CATALOG_IMAGES.ycmCv102a,
    detail:
      'هيكل زهر MEEHANITE عالي الصلابة لتشغيل قوالب الاسطمبات وقطع الغيار بثبات هندسي متواصل.',
  },
  {
    id: 'taikan',
    productId: 'taikan-tv1270s',
    code: 'TAIKAN T-V1270S',
    title: 'فريزة CNC ثقيلة للمشاوير الواسعة',
    metric: 'T-V1270S · T-V1685S',
    image: CATALOG_IMAGES.taikanTv1270s,
    detail:
      'متوفرة بطرازي T-V1270S و T-V1685S لتغطية متطلبات الورش الثقيلة وإنتاج الاسطمبات المتوسطة والكبيرة.',
  },
  {
    id: 'qiaohong',
    productId: 'qiao-hong-cnc',
    code: 'QIAO HONG',
    title: 'ماكينة تفريز CNC للأحمال الثقيلة',
    metric: 'CNC MILLING CENTER',
    image: CATALOG_IMAGES.qiaoHong,
    detail:
      'صلابة هيكلية عالية ودلائل منزلقة مصممة للقطع القوي على الصلب والزهر بأقل اهتزاز ممكن.',
  },
  {
    id: 'ecoca',
    productId: 'ecoca-sl8',
    code: 'ECOCA SL-8',
    title: 'مخرطة CNC تايوانية للإنتاج الدقيق',
    metric: 'CNC LATHE MACHINE',
    image: CATALOG_IMAGES.ecocaSl8,
    detail:
      'أداء موثوق في خراطة الأعمدة والجلب وقطع الغيار الصناعية بمعدلات تكرارية دقيقة.',
  },
];

export function InteractiveHero({ onNavigate }: InteractiveHeroProps) {
  const { isEn, t } = usePreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('ycm');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bannerScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const activeMachine =
    MACHINE_HIGHLIGHTS.find((m) => m.id === activeId) ?? MACHINE_HIGHLIGHTS[0];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#090A0C]"
    >
      {/* Full-Bleed Cinematic Header Banner with Liquid Glass Overlay */}
      <div className="relative w-full overflow-hidden border-b border-white/[0.08] bg-[#07080A]">
        <div className="relative mx-auto flex min-h-[450px] max-w-[1440px] items-end sm:min-h-[520px] lg:min-h-[580px] lg:items-center">
          <motion.img
            src={HERO_HEADER_IMAGE}
            alt="شركة الرديني — ELREDENY CNC Industrial Hardening & CNC Solutions"
            referrerPolicy="no-referrer"
            style={{ scale: bannerScale, y: bannerY }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Subtle readability scrim & vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0C]/85 via-[#090A0C]/35 to-[#090A0C]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#090A0C]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#090A0C]/60 to-transparent"
          />

          {/* Liquid Glass Text & CTA Overlay Card */}
          <div className="relative z-10 w-full px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="liquid-glass-card max-w-2xl space-y-4 rounded-xl p-5 sm:space-y-5 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-[#E5C158] uppercase sm:text-xs">
                <span>ELREDENY CNC</span>
                <span className="opacity-50">·</span>
                <span>INDUSTRIAL HARDENING &amp; CNC SOLUTIONS</span>
              </div>

              <h1 className="font-display text-xl leading-[1.28] font-extrabold tracking-tight text-[#F2F3F5] sm:text-3xl lg:text-[2.15rem]">
                {t(
                  'شركة الرديني — حلول الـ CNC والتقسية الصناعية ومستلزمات الاسطمبات',
                  'El Redeny Company — CNC Machines, Mold Supplies & Precision Tooling'
                )}
              </h1>

              <p className="text-xs leading-relaxed text-[#F2F3F5]/90 sm:text-sm lg:text-[15px]">
                {t(
                  'توريد ماكينات التفريز والخراطة CNC، مستلزمات الاسطمبات، عدد القطع والكربيد، خامات التلميع، سلك ومستهلكات EDM، أدوات القياس الدقيقة، وقسم متكامل لتصنيع قطع الغيار بالـ CNC.',
                  'Supplying CNC milling and turning centers, mold accessories, carbide cutting tools, polishing systems, EDM wire, metrology tools, and custom CNC spare parts manufacturing.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('cnc')}
                  className="liquid-glass-btn-gold inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition-all sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span>{t('تصفح معرض CNC', 'CNC Showroom')}</span>
                  {isEn ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                </button>

                <a
                  href={buildWhatsAppUrl(t('السلام عليكم شركة الرديني، أرغب في طلب عرض سعر.', 'Hello El Redeny Company, I would like to request a quotation.'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-btn-wa inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition-all sm:px-5 sm:py-3 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('اطلب عرض سعر واتساب', 'WhatsApp Quote')}</span>
                </a>

                <a
                  href={COMPANY_INFO.catalogPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-btn-ghost inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-all sm:px-4 sm:py-3 sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#E5C158]" />
                  <span>{t('الكتالوج PDF', 'Catalog PDF')}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Quick CNC Showroom Command Bar */}
      <div className="industrial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Quick Direct Sales Info Strip */}
            <div className="space-y-3 lg:col-span-4">
              <div className="font-mono text-xs tracking-wider text-[#E5C158] uppercase">
                {t('تواصل مباشر مع المبيعات', 'DIRECT SALES DESK')}
              </div>
              <p className="text-sm leading-relaxed text-[#9DA3AE]">
                {t(
                  'تصفّح أبرز طرازات الماكينات المتوفرة بالكتالوج أو تواصل هاتفياً وبالبريد الرسمي لتأكيد التوفر والمواصفات.',
                  'Preview our featured CNC machines or contact sales directly for availability and official quotations.'
                )}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#9DA3AE]">
                <a
                  href={`tel:${COMPANY_INFO.phones[0].international}`}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-[#E5C158]"
                  dir="ltr"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{COMPANY_INFO.phones[0].display}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phones[1].international}`}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-[#E5C158]"
                  dir="ltr"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{COMPANY_INFO.phones[1].display}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-[#E5C158]"
                  dir="ltr"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Interactive Featured CNC Machine Preview Card */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-sm border border-white/[0.1] bg-[#13161B]">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="flex aspect-[4/3] items-center justify-center border-b border-white/[0.08] bg-[#0B0D11] p-2.5 sm:col-span-5 sm:aspect-auto sm:border-b-0 sm:border-l">
                    <motion.img
                      key={activeMachine.image}
                      src={activeMachine.image}
                      alt={activeMachine.title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.4, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="h-full max-h-[210px] w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {MACHINE_HIGHLIGHTS.map((machine) => {
                          const isActive = machine.id === activeId;
                          return (
                            <button
                              key={machine.id}
                              type="button"
                              onClick={() => setActiveId(machine.id)}
                              className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                                isActive
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C158]'
                                  : 'border-white/[0.08] bg-[#0D0F13] text-[#9DA3AE] hover:border-white/20 hover:text-[#F2F3F5]'
                              }`}
                            >
                              {machine.code}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 font-mono text-[11px] text-[#E5C158]">
                        {activeMachine.metric}
                      </div>
                      <h2 className="mt-1 font-display text-base font-bold text-[#F2F3F5]">
                        {activeMachine.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9DA3AE]">
                        {activeMachine.detail}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                      <a
                        href={buildWhatsAppUrl(
                          t(
                            `السلام عليكم شركة الرديني، أرغب في معرفة سعر وتوفر الماكينة: ${activeMachine.code}`,
                            `Hello El Redeny Company, I would like a quote for machine: ${activeMachine.code}`
                          )
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C158] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t('اسأل عن سعر الماكينة واتساب', 'Ask price on WhatsApp')}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('cnc')}
                        className="text-xs text-[#9DA3AE] transition-colors hover:text-[#F2F3F5]"
                      >
                        {t('عرض كل الماكينات ←', 'All machines →')}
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
