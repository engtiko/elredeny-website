import { usePreferences } from '../context/PreferencesContext';

interface ClientEntry {
  ar: string;
  en: string;
}

export const INDUSTRIAL_CLIENTS: ClientEntry[] = [
  { ar: 'مصنع عقل', en: 'Akl Factory' },
  { ar: 'شركة مدكور', en: 'Madkour' },
  { ar: 'شركة توشيبا', en: 'Toshiba' },
  { ar: 'شركة فريش', en: 'Fresh' },
  { ar: 'شركة كريازي', en: 'Kiriazi' },
  { ar: 'شركة ميانتا', en: 'Mienta' },
  { ar: 'شركة إيجي ترافو', en: 'EgyTrafo' },
  { ar: 'شركة إيجي ماك', en: 'EgyMac' },
];

function ClientTrack({ suffix, isEn }: { suffix: string; isEn: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4">
      {INDUSTRIAL_CLIENTS.map((client) => (
        <div
          key={`${client.en}-${suffix}`}
          className="group flex min-w-[205px] flex-col items-center justify-center rounded-sm border border-white/[0.08] bg-[#13161B] px-6 py-4 text-center transition-colors hover:border-[#D4AF37]/45 sm:min-w-[235px]"
        >
          <span className="font-display text-sm font-bold whitespace-nowrap text-[#F2F3F5] transition-colors group-hover:text-[#E5C158] sm:text-base">
            {isEn ? client.en : client.ar}
          </span>
          <span className="mt-1 font-mono text-[10.5px] tracking-wider whitespace-nowrap text-[#9DA3AE] uppercase">
            {isEn ? client.ar : client.en}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ClientsSection() {
  const { isEn, t } = usePreferences();

  return (
    <section
      aria-label={t('شركات ومصانع نعتز بالعمل معها', 'Companies & Factories We Have Supplied')}
      className="border-b border-white/[0.08] bg-[#090A0C] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              SELECTED INDUSTRIAL CLIENTS
            </div>
            <h2 className="font-display text-xl font-extrabold text-[#F2F3F5] sm:text-2xl">
              {t('شركات ومصانع نعتز بالعمل معها', 'Companies & Factories We Have Supplied')}
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#9DA3AE]">
            {t(
              'نماذج من المصانع والشركات التي سبق لها التعامل أو طلب توريدات من شركة الرديني.',
              'Selected factories and companies that have worked with or ordered from El Redeny.'
            )}
          </p>
        </div>
      </div>

      <div className="marquee-wrapper relative overflow-hidden" dir="ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#090A0C] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#090A0C] to-transparent sm:w-28"
        />

        <div className="animate-brand-marquee flex items-center">
          <ClientTrack suffix="a" isEn={isEn} />
          <ClientTrack suffix="b" isEn={isEn} />
        </div>
      </div>
    </section>
  );
}
