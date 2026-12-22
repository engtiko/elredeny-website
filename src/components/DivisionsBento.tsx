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
      className="border-b border-white/[0.08] bg-[#090A0C] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              EL REDENY DIVISIONS · 08 SECTORS
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F2F3F5] sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9DA3AE]">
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
                className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-white/[0.08] bg-[#13161B] text-right transition-all hover:border-[#D4AF37]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${div.gridSpan} ${
                  isHeroTile ? 'min-h-[340px] lg:min-h-[420px]' : 'min-h-[210px]'
                }`}
              >
                <div className="absolute inset-0 bg-[#0B0D11]">
                  <img
                    src={div.image}
                    alt={div.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-28 brightness-90 contrast-110 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-38"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/85 to-[#090A0C]/55" />
                </div>

                <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="font-mono text-[11px] font-medium tracking-widest text-[#E5C158] uppercase">
                    {div.englishTitle}
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/[0.12] bg-[#090A0C]/70 text-[#F2F3F5] transition-colors group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#090A0C]">
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10 mt-auto space-y-2 p-5 sm:p-6">
                  <div className="font-mono text-xs text-[#9DA3AE] tabular-nums">
                    {div.metric}
                  </div>
                  <h3
                    className={`font-display font-bold text-[#F2F3F5] transition-colors group-hover:text-[#E5C158] ${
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
