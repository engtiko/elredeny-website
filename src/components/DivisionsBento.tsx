import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { DIVISIONS } from '../data/catalog';
import { DivisionId } from '../types';

interface DivisionsBentoProps {
  onSelectDivision: (division: DivisionId) => void;
  title?: string;
  subtitle?: string;
  asH1?: boolean;
}

const DIVISION_EN: Record<
  DivisionId,
  { title: string; metric: string; summary: string }
> = {
  cnc: {
    title: 'CNC Milling & Turning Machines',
    metric: '6 Flagship Models',
    summary: 'Taiwanese and heavy-duty CNC vertical mills and precision lathes from YCM, Taikan, Qiao Hong, Ecoca, and Mimoto.',
  },
  cnc_tools: {
    title: 'CNC Workholding & Vises',
    metric: 'Precision Clamping',
    summary: 'Heavy-duty CNC vises, tool holders, collets, and rigid fixturing accessories for vertical machining centers.',
  },
  carbide: {
    title: 'Carbide Inserts & Cutting Tools',
    metric: 'High-Speed Carbide',
    summary: 'Indexable milling/turning inserts, solid carbide end mills, drills, and tool holders for hardened steels.',
  },
  molds: {
    title: 'Mold & Die Accessories',
    metric: 'Complete Mold Kits',
    summary: 'Ejector pins, springs, guide pillars, cooling fittings, fasteners, and essential mold-making hardware.',
  },
  polishing: {
    title: 'Polishing & Finishing Systems',
    metric: 'Mirror Finish',
    summary: 'Diamond pastes, ceramic fiber stones, lapping tools, rotary files, and reciprocating mold polishers.',
  },
  edm: {
    title: 'EDM Wire & Consumables',
    metric: 'Wire-Cut Solutions',
    summary: 'Zinc-coated and brass EDM wire, filters, resins, electrodes, and precision spare parts for wire-cut machines.',
  },
  metrology: {
    title: 'Metrology & Precision Measuring',
    metric: 'Micron Accuracy',
    summary: 'Digital calipers, micrometers, dial indicators, height gauges, and inspection instruments from INSIZE.',
  },
  manufacturing: {
    title: 'Custom CNC Machining Dept.',
    metric: 'Ø 0.0004" – 1.25"',
    summary: 'In-house manufacturing of precision spare parts across steel, stainless, aluminum, brass, Inconel, and beryllium copper.',
  },
};

export function DivisionsBento({
  onSelectDivision,
  title,
  subtitle,
  asH1 = false,
}: DivisionsBentoProps) {
  const { isEn, t } = usePreferences();
  const ArrowIcon = isEn ? ArrowUpRight : ArrowUpLeft;

  const resolvedTitle =
    title ?? t('قطاعات التوريد والتصنيع في شركة الرديني', 'Supply & Manufacturing Divisions');
  const resolvedSubtitle =
    subtitle ??
    t(
      'اختر القطاع الصناعي للانتقال مباشرة إلى الأصناف والمواصفات الفنية المتوفرة في الكتالوج.',
      'Select an industrial sector to browse its available products and technical specifications.'
    );

  return (
    <section
      id="divisions"
      className="border-b border-[#fff0d7]/[0.08] bg-[#0e0904] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="ambrel-eyebrow">
              <span className="ambrel-eyebrow-ring" aria-hidden="true" />
              <span className="font-mono text-[#e7bd64]">
                EL REDENY DIVISIONS · 08 SECTORS
              </span>
            </div>
            {asH1 ? (
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#f5f4f7] sm:text-4xl">
                {resolvedTitle}
              </h1>
            ) : (
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#f5f4f7] sm:text-4xl">
                {resolvedTitle}
              </h2>
            )}
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#c8c0b4]">
            {resolvedSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {DIVISIONS.map((div) => {
            const isHeroTile = div.id === 'cnc';
            const en = DIVISION_EN[div.id];
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => onSelectDivision(div.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#fff0d7]/[0.08] bg-[#151210] text-start transition-all hover:border-[#e7bd64]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7bd64] ${div.gridSpan} ${
                  isHeroTile ? 'min-h-[340px] lg:min-h-[420px]' : 'min-h-[215px]'
                }`}
              >
                <div className="absolute inset-0 bg-[#120d08]">
                  <img
                    src={div.image}
                    alt={isEn ? en.title : div.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-20 brightness-75 contrast-110 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-28"
                  />
                  {/* Stronger dark scrim so embedded brochure text never clashes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0904] via-[#0e0904]/90 to-[#0e0904]/60" />
                </div>

                <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="font-mono text-[11px] font-medium tracking-widest text-[#e7bd64] uppercase">
                    {div.englishTitle}
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#fff0d7]/[0.14] bg-[#0e0904]/75 text-[#f5f4f7] transition-all group-hover:border-[#e7bd64] group-hover:bg-[#e7bd64] group-hover:text-[#0e0904]">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10 mt-auto space-y-2 p-5 sm:p-6">
                  <div className="font-mono text-xs text-[#f7e6c4]/75 tabular-nums">
                    {isEn ? en.metric : div.metric}
                  </div>
                  <h3
                    className={`font-display font-bold text-[#f5f4f7] transition-colors group-hover:text-[#f7e6c4] ${
                      isHeroTile ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                  >
                    {isEn ? en.title : div.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-[#f5f4f7]/70">
                    {isEn ? en.summary : div.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
