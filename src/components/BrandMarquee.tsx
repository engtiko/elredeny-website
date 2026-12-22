import { GLOBAL_BRANDS } from '../data/catalog';

function BrandTrack({ suffix }: { suffix: string }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4">
      {GLOBAL_BRANDS.map((brand) => (
        <div
          key={`${brand.name}-${suffix}`}
          className="group flex min-w-[230px] items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#13161B] px-5 py-3.5 transition-colors hover:border-[#D4AF37]/45"
        >
          <div className="text-left">
            <div className="font-mono text-base font-bold tracking-widest text-[#F2F3F5] transition-colors group-hover:text-[#E5C158]">
              {brand.name}
            </div>
            <div className="mt-0.5 text-[11px] text-[#9DA3AE]" dir="rtl">
              {brand.specialty}
            </div>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-wider text-[#6B7280] uppercase">
            {brand.origin}
          </span>
        </div>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-label="الماركات العالمية المتوفرة لدى شركة الرديني"
      className="border-b border-white/[0.08] bg-[#0D0F13] py-6"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9DA3AE]">
          <span className="font-medium text-[#F2F3F5]">
            ماركات عالمية معتمدة في كتالوج شركة الرديني
          </span>
          <span className="font-mono uppercase tracking-wider text-[#6B7280]">
            YCM · TAIKAN · ECOCA · INSIZE · VERTEX · BESDIA · IQK JAPAN
          </span>
        </div>
      </div>

      <div className="marquee-wrapper relative overflow-hidden" dir="ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0F13] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0F13] to-transparent sm:w-28"
        />

        <div className="animate-brand-marquee flex items-center">
          <BrandTrack suffix="a" />
          <BrandTrack suffix="b" />
        </div>
      </div>
    </section>
  );
}
