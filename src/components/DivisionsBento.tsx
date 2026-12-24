import { ArrowUpLeft } from 'lucide-react';
import { DIVISIONS } from '../data/catalog';
import { DivisionId } from '../types';

interface DivisionsBentoProps {
  onSelectDivision: (division: DivisionId) => void;
  title?: string;
  subtitle?: string;
}

export function DivisionsBento({
  onSelectDivision,
  title = 'قطاعات التوريد والتصنيع في شركة الرديني',
  subtitle = 'اختر القطاع الصناعي للانتقال مباشرة إلى الأصناف والمواصفات الفنية المتوفرة في الكتالوج.',
}: DivisionsBentoProps) {
  return (
    <section
      id="divisions"
      className="border-b border-[#fff0d7]/[0.08] bg-[#0e0904] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
              EL REDENY DIVISIONS · 08 SECTORS
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#f5f4f7] sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#c8c0b4]">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {DIVISIONS.map((div) => {
            const isHeroTile = div.id === 'cnc';
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => onSelectDivision(div.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#fff0d7]/[0.08] bg-[#151210] text-right transition-all hover:border-[#e7bd64]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7bd64] ${div.gridSpan} ${
                  isHeroTile ? 'min-h-[340px] lg:min-h-[420px]' : 'min-h-[210px]'
                }`}
              >
                <div className="absolute inset-0 bg-[#120d08]">
                  <img
                    src={div.image}
                    alt={div.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-28 brightness-90 contrast-110 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-38"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0904] via-[#0e0904]/85 to-[#0e0904]/55" />
                </div>

                <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="font-mono text-[11px] font-medium tracking-widest text-[#e7bd64] uppercase">
                    {div.englishTitle}
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#fff0d7]/[0.12] bg-[#0e0904]/70 text-[#f5f4f7] transition-colors group-hover:border-[#e7bd64] group-hover:bg-[#e7bd64] group-hover:text-[#0e0904]">
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10 mt-auto space-y-2 p-5 sm:p-6">
                  <div className="font-mono text-xs text-[#c8c0b4] tabular-nums">
                    {div.metric}
                  </div>
                  <h3
                    className={`font-display font-bold text-[#f5f4f7] transition-colors group-hover:text-[#e7bd64] ${
                      isHeroTile ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                  >
                    {div.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-[#C4C9D4]">
                    {div.summary}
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
