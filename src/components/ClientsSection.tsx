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

export function ClientsSection() {
  const { isEn, t } = usePreferences();

  return (
    <section className="border-b border-white/[0.08] bg-[#090A0C] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              SELECTED INDUSTRIAL CLIENTS
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#F2F3F5] sm:text-3xl">
              {t('شركات ومصانع نعتز بالعمل معها', 'Companies & Factories We Have Supplied')}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9DA3AE] sm:text-sm">
            {t(
              'نماذج من المصانع والشركات الصناعية التي سبق لها التعامل أو طلب توريدات وأعمال من شركة الرديني.',
              'Selected industrial companies and factories that have worked with or ordered supplies from El Redeny.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {INDUSTRIAL_CLIENTS.map((client) => (
            <div
              key={client.en}
              className="flex min-h-[76px] flex-col items-center justify-center rounded-sm border border-white/[0.08] bg-[#13161B] px-4 py-4 text-center transition-colors hover:border-[#D4AF37]/45 sm:min-h-[88px]"
            >
              <span className="font-display text-sm font-bold text-[#F2F3F5] sm:text-base">
                {isEn ? client.en : client.ar}
              </span>
              <span className="mt-1 font-mono text-[10.5px] tracking-wider text-[#9DA3AE] uppercase">
                {isEn ? client.ar : client.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
