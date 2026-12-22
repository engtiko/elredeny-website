import { useMemo, useState } from 'react';
import {
  Award,
  Check,
  GitCompareArrows,
  MessageCircle,
  Plus,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import {
  BuyerGoalId,
  CncPerformanceScores,
  PageId,
  ProductItem,
} from '../types';

interface CncTechnicalComparatorProps {
  allCncMachines: ProductItem[];
  selectedIds: string[];
  onAddMachine: (machineId: string) => void;
  onRemoveMachine: (machineId: string) => void;
  onClearAll: () => void;
  onNavigate: (page: PageId) => void;
}

const BUYER_GOALS: {
  id: BuyerGoalId;
  label: string;
  weightKey: keyof CncPerformanceScores;
  summary: string;
}[] = [
  {
    id: 'precision_molds',
    label: 'اسطمبات دقيقة وتشطيب عالٍ',
    weightKey: 'precision',
    summary: 'الأولوية للثبات الحراري والدقة الميكرونية وجودة السطح.',
  },
  {
    id: 'heavy_large',
    label: 'شغلات ضخمة وقطع ثقيل',
    weightKey: 'workEnvelope',
    summary: 'الأولوية لسعة الطاولة والمشوار والصلابة الهيكلية العالية.',
  },
  {
    id: 'mass_turning',
    label: 'خراطة كمية وإنتاج سريع',
    weightKey: 'productivity',
    summary: 'الأولوية لسرعة الدورة وتصريف الرايش واعتمادية المخارط.',
  },
  {
    id: 'balanced_value',
    label: 'أفضل توازن أداء واستثمار',
    weightKey: 'productivity',
    summary: 'توازن عملي بين تعدد الاستخدامات وسرعة العائد الاستثماري.',
  },
];

interface SpecRowDef {
  id: string;
  label: string;
  group: string;
  getValue: (machine: ProductItem) => string;
}

const SPEC_ROWS: SpecRowDef[] = [
  {
    id: 'category',
    label: 'النوع والفئة',
    group: 'الهوية والهيكل',
    getValue: (m) => m.cncTechProfile?.machineClass ?? m.categoryLabel,
  },
  {
    id: 'origin',
    label: 'بلد المنشأ',
    group: 'الهوية والهيكل',
    getValue: (m) => m.cncTechProfile?.origin ?? '—',
  },
  {
    id: 'structure',
    label: 'تصميم الفرش والهيكل',
    group: 'الهوية والهيكل',
    getValue: (m) => m.cncTechProfile?.structure ?? '—',
  },
  {
    id: 'workEnvelope',
    label: 'سعة التشغيل / المشوار',
    group: 'المواصفات الميكانيكية',
    getValue: (m) => m.cncTechProfile?.workEnvelope ?? '—',
  },
  {
    id: 'spindleOrChuck',
    label: 'السبندل / الظرف',
    group: 'المواصفات الميكانيكية',
    getValue: (m) => m.cncTechProfile?.spindleOrChuck ?? '—',
  },
  {
    id: 'toolSystem',
    label: 'نظام العدد (ATC / البرج)',
    group: 'المواصفات الميكانيكية',
    getValue: (m) => m.cncTechProfile?.toolSystem ?? '—',
  },
  {
    id: 'controllerOptions',
    label: 'أنظمة التحكم CNC المتاحة',
    group: 'التحكم والتشغيل',
    getValue: (m) => m.cncTechProfile?.controllerOptions ?? '—',
  },
  {
    id: 'idealWorkload',
    label: 'الاستخدام الصناعي الأنسب',
    group: 'التطبيق وقرار الشراء',
    getValue: (m) => m.cncTechProfile?.idealWorkload ?? '—',
  },
  {
    id: 'recommendedMaterials',
    label: 'الخامات الموصى بتشغيلها',
    group: 'التطبيق وقرار الشراء',
    getValue: (m) => m.cncTechProfile?.recommendedMaterials ?? '—',
  },
  {
    id: 'recommendedAccessories',
    label: 'تجهيزات متوافقة من الكتالوج',
    group: 'التطبيق وقرار الشراء',
    getValue: (m) => m.cncTechProfile?.recommendedAccessories ?? '—',
  },
  {
    id: 'keyAdvantage',
    label: 'أبرز ميزة تنافسية',
    group: 'التطبيق وقرار الشراء',
    getValue: (m) => m.cncTechProfile?.keyAdvantage ?? '—',
  },
  {
    id: 'availability',
    label: 'حالة التوريد',
    group: 'التطبيق وقرار الشراء',
    getValue: (m) => m.availability,
  },
];

const SCORE_METRICS: {
  key: keyof CncPerformanceScores;
  label: string;
}[] = [
  { key: 'rigidity', label: 'الصلابة الهيكلية وتحمّل القطع' },
  { key: 'workEnvelope', label: 'سعة المشوار وحجم الشغلة' },
  { key: 'productivity', label: 'سرعة الإنتاجية وزمن الدورة' },
  { key: 'precision', label: 'الدقة والثبات الحراري' },
];

export function CncTechnicalComparator({
  allCncMachines,
  selectedIds,
  onAddMachine,
  onRemoveMachine,
  onClearAll,
  onNavigate: _onNavigate,
}: CncTechnicalComparatorProps) {
  const { isEn, t } = usePreferences();
  const [activeGoal, setActiveGoal] = useState<BuyerGoalId>('precision_molds');
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const selectedMachines = useMemo(
    () =>
      selectedIds
        .map((id) => allCncMachines.find((m) => m.id === id))
        .filter((m): m is ProductItem => Boolean(m)),
    [allCncMachines, selectedIds]
  );

  const unselectedMachines = useMemo(
    () => allCncMachines.filter((m) => !selectedIds.includes(m.id)),
    [allCncMachines, selectedIds]
  );

  // Determine the recommended machine for the chosen buyer goal among selected machines
  const recommendedMachineId = useMemo(() => {
    if (selectedMachines.length < 2) return null;
    const goalMeta =
      BUYER_GOALS.find((g) => g.id === activeGoal) ?? BUYER_GOALS[0];

    let bestId: string | null = null;
    let bestScore = -1;

    for (const machine of selectedMachines) {
      const profile = machine.cncTechProfile;
      if (!profile) continue;

      let composite = 0;
      if (activeGoal === 'precision_molds') {
        composite =
          profile.scores.precision * 0.55 +
          profile.scores.rigidity * 0.3 +
          profile.scores.productivity * 0.15;
        if (machine.cncSubCategory === 'lathe') composite -= 15;
      } else if (activeGoal === 'heavy_large') {
        composite =
          profile.scores.workEnvelope * 0.5 +
          profile.scores.rigidity * 0.4 +
          profile.scores.precision * 0.1;
      } else if (activeGoal === 'mass_turning') {
        composite =
          profile.scores.productivity * 0.5 +
          profile.scores.precision * 0.3 +
          profile.scores.rigidity * 0.2;
        if (machine.cncSubCategory === 'lathe') composite += 20;
      } else {
        composite =
          (profile.scores.rigidity +
            profile.scores.workEnvelope +
            profile.scores.productivity +
            profile.scores.precision) /
          4;
      }

      if (profile.bestGoals.includes(goalMeta.id)) {
        composite += 8;
      }

      if (composite > bestScore) {
        bestScore = composite;
        bestId = machine.id;
      }
    }

    return bestId;
  }, [selectedMachines, activeGoal]);

  const recommendedMachine = selectedMachines.find(
    (m) => m.id === recommendedMachineId
  );
  const currentGoalMeta =
    BUYER_GOALS.find((g) => g.id === activeGoal) ?? BUYER_GOALS[0];

  const visibleSpecRows = useMemo(() => {
    if (!differencesOnly || selectedMachines.length < 2) return SPEC_ROWS;
    return SPEC_ROWS.filter((row) => {
      const values = new Set(
        selectedMachines.map((m) => row.getValue(m).trim())
      );
      return values.size > 1;
    });
  }, [differencesOnly, selectedMachines]);

  const handleRequestComparativeQuote = () => {
    const list = selectedMachines.map((m) => `- ${isEn ? m.englishName : m.name} (${m.sku})`).join('\n');
    const msg = isEn
      ? `Hello El Redeny Company, I would like a comparative quote for these CNC machines:\n${list}`
      : `السلام عليكم شركة الرديني، أرغب في عرض سعر مقارن لماكينات CNC التالية:\n${list}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  if (selectedMachines.length === 0) return null;

  return (
    <section
      id="cnc-comparator"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#0B0D11] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Comparator Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              <GitCompareArrows className="h-3.5 w-3.5" />
              <span>ADVANCED CNC TECHNICAL COMPARISON · {selectedMachines.length}/4</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#F2F3F5] sm:text-3xl">
              جدول المقارنة الفنية المتقدمة بين ماكينات CNC
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-[#9DA3AE] sm:text-sm">
              قارن المواصفات الميكانيكية ومؤشرات الأداء الهندسي جنباً إلى جنب،
              واختر هدف التشغيل لتحديد الماكينة الأنسب لخط إنتاجك.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {selectedMachines.length < 4 && unselectedMachines.length > 0 && (
              <div className="relative">
                <select
                  aria-label="إضافة ماكينة للمقارنة"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      onAddMachine(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="rounded-sm border border-[#D4AF37]/45 bg-[#13161B] py-2 pr-3 pl-8 text-xs font-semibold text-[#E5C158] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="" disabled>
                    + إضافة ماكينة للمقارنة
                  </option>
                  {unselectedMachines.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#13161B] text-[#F2F3F5]">
                      {m.brand} — {m.sku}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDifferencesOnly((prev) => !prev)}
              disabled={selectedMachines.length < 2}
              className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-40 ${
                differencesOnly
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C158]'
                  : 'border-white/[0.12] bg-[#13161B] text-[#9DA3AE] hover:text-[#F2F3F5]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>إظهار الفروقات فقط</span>
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="rounded-sm border border-white/[0.1] bg-[#13161B] px-3.5 py-2 text-xs font-medium text-[#9DA3AE] transition-colors hover:border-rose-500/40 hover:text-rose-300"
            >
              مسح المقارنة
            </button>
          </div>
        </div>

        {/* Smart Buyer Goal Recommendation Strip */}
        {selectedMachines.length >= 2 && (
          <div className="mt-6 rounded-sm border border-[#D4AF37]/25 bg-[#13161B] p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#E5C158]">
                  مساعد قرار الشراء — حدد أولوية التشغيل في مصنعك:
                </div>
                <div className="flex flex-wrap gap-2">
                  {BUYER_GOALS.map((goal) => {
                    const isActive = activeGoal === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setActiveGoal(goal.id)}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090A0C]'
                            : 'border-white/[0.1] bg-[#0D0F13] text-[#9DA3AE] hover:border-white/25 hover:text-[#F2F3F5]'
                        }`}
                      >
                        {goal.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {recommendedMachine && (
                <div className="flex items-start gap-3 rounded-sm border border-[#D4AF37]/35 bg-[#0D0F13] p-3.5 lg:max-w-md">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C158]" />
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-[#E5C158]">
                      الترشيح الهندسي الأنسب: {recommendedMachine.brand} ·{' '}
                      {recommendedMachine.sku}
                    </div>
                    <p className="leading-relaxed text-[#C4C9D4]">
                      {recommendedMachine.cncTechProfile?.keyAdvantage ??
                        currentGoalMeta.summary}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedMachines.length === 1 && (
          <div className="mt-6 rounded-sm border border-white/[0.1] bg-[#13161B] p-5 text-sm text-[#9DA3AE]">
            اختر ماكينة ثانية على الأقل من القائمة أعلاه أو من بطاقات المعرض
            لبدء المقارنة الفنية المباشرة وإظهار الترشيح الهندسي.
          </div>
        )}

        {/* Comparison Matrix Table */}
        <div className="mt-6 overflow-x-auto rounded-sm border border-white/[0.1] bg-[#13161B]">
          <table className="w-full min-w-[720px] border-collapse text-right">
            <thead>
              <tr className="border-b border-white/[0.1] bg-[#0D0F13]">
                <th className="w-56 border-l border-white/[0.08] p-4 align-bottom text-xs font-semibold text-[#9DA3AE]">
                  <div className="font-mono text-[11px] text-[#6B7280] uppercase">
                    PARAMETERS MATRIX
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#F2F3F5]">
                    المواصفة الهندسية
                  </div>
                </th>

                {selectedMachines.map((machine) => {
                  const isRecommended =
                    selectedMachines.length >= 2 &&
                    recommendedMachineId === machine.id;
                  const inCart = cart.some((c) => c.product.id === machine.id);

                  return (
                    <th
                      key={machine.id}
                      className={`min-w-[230px] border-l border-white/[0.08] p-4 align-top last:border-l-0 ${
                        isRecommended ? 'bg-[#D4AF37]/[0.06]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold tracking-wider text-[#E5C158]">
                          {machine.brand} · {machine.sku}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveMachine(machine.id)}
                          aria-label={`إزالة ${machine.name} من المقارنة`}
                          className="flex h-6 w-6 items-center justify-center rounded-sm border border-white/[0.1] text-[#6B7280] transition-colors hover:border-rose-500/40 hover:text-rose-300"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {isRecommended && (
                        <div className="mt-2 flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#E5C158]">
                          <Award className="h-3.5 w-3.5" />
                          <span>الأنسب لهدف الشراء المحدد</span>
                        </div>
                      )}

                      <div className="mt-3 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-sm border border-white/[0.08] bg-[#090A0C] p-1.5">
                        <img
                          src={machine.image}
                          alt={machine.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="mt-3 font-display text-sm font-bold leading-snug text-[#F2F3F5]">
                        {machine.name}
                      </div>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => onAddToCart(machine, 1)}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-sm px-3 py-2 text-xs font-bold transition-colors ${
                            inCart
                              ? 'border border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#E5C158] hover:bg-[#D4AF37]/25'
                              : 'bg-[#D4AF37] text-[#090A0C] hover:bg-[#E5C158]'
                          }`}
                        >
                          {inCart ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>في سلة التسعير · أضف أخرى</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>أضف لطلب السعر</span>
                            </>
                          )}
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {/* Section 1: Visual Engineering Performance Bars */}
              <tr className="border-b border-white/[0.08] bg-[#0F1217]">
                <td
                  colSpan={selectedMachines.length + 1}
                  className="px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase"
                >
                  مؤشرات الأداء الهندسي المقارنة (من 100)
                </td>
              </tr>

              {SCORE_METRICS.map((metric) => {
                const maxVal = Math.max(
                  ...selectedMachines.map(
                    (m) => m.cncTechProfile?.scores[metric.key] ?? 0
                  )
                );

                return (
                  <tr
                    key={metric.key}
                    className="border-b border-white/[0.06] text-xs"
                  >
                    <td className="border-l border-white/[0.08] bg-[#101318] px-4 py-3.5 font-medium text-[#C4C9D4]">
                      {metric.label}
                    </td>
                    {selectedMachines.map((machine) => {
                      const val =
                        machine.cncTechProfile?.scores[metric.key] ?? 0;
                      const isLeader =
                        selectedMachines.length >= 2 && val === maxVal;
                      const isRecommended =
                        selectedMachines.length >= 2 &&
                        recommendedMachineId === machine.id;

                      return (
                        <td
                          key={machine.id}
                          className={`border-l border-white/[0.08] px-4 py-3.5 last:border-l-0 ${
                            isRecommended ? 'bg-[#D4AF37]/[0.04]' : ''
                          }`}
                        >
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs tabular-nums">
                            <span
                              className={
                                isLeader
                                  ? 'font-bold text-[#E5C158]'
                                  : 'text-[#F2F3F5]'
                              }
                            >
                              {val} / 100
                            </span>
                            {isLeader && (
                              <span className="text-[10px] text-[#E5C158]">
                                الأعلى
                              </span>
                            )}
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                            <div
                              className={`h-full transition-all duration-300 ${
                                isLeader ? 'bg-[#E5C158]' : 'bg-[#6B7280]'
                              }`}
                              style={{ width: `${val}%` }}
                            />
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {/* Section 2: Detailed Technical Specs */}
              <tr className="border-b border-white/[0.08] bg-[#0F1217]">
                <td
                  colSpan={selectedMachines.length + 1}
                  className="px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase"
                >
                  المواصفات الفنية التفصيلية وتطبيقات التشغيل
                </td>
              </tr>

              {visibleSpecRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-white/[0.06] text-xs transition-colors hover:bg-white/[0.015]"
                >
                  <td className="border-l border-white/[0.08] bg-[#101318] px-4 py-3.5 align-top font-medium text-[#9DA3AE]">
                    {row.label}
                  </td>
                  {selectedMachines.map((machine) => {
                    const isRecommended =
                      selectedMachines.length >= 2 &&
                      recommendedMachineId === machine.id;
                    return (
                      <td
                        key={machine.id}
                        className={`border-l border-white/[0.08] px-4 py-3.5 align-top leading-relaxed text-[#F2F3F5] last:border-l-0 ${
                          isRecommended ? 'bg-[#D4AF37]/[0.04]' : ''
                        } ${
                          row.id === 'keyAdvantage'
                            ? 'font-semibold text-[#E5C158]'
                            : ''
                        }`}
                      >
                        {row.getValue(machine)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer CTA Bar inside Comparator */}
        <div className="mt-5 flex flex-col justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#13161B] p-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#9DA3AE]">
            ملاحظة فنية: تُؤكّد التفاصيل الدقيقة لنوع الكنترول وسرعة السبندل
            والإضافات الملحقة في العرض الفني والمالي الرسمي حسب المتاح بالمخزن.
          </p>

          <button
            type="button"
            onClick={handleRequestComparativeQuote}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-[#168049] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#106338]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {t(
                `اطلب عرض سعر مقارن واتساب (${selectedMachines.length})`,
                `Compare & Quote on WhatsApp (${selectedMachines.length})`
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
