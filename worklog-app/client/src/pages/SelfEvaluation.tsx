import { useState } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import {
  CheckSquare, Edit3, Save, RotateCcw, Award,
  Check, Star, Sparkles, TrendingUp
} from 'lucide-react'
import { useFcajReportStore } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'

export default function SelfEvaluation() {
  const {
    selfEvaluation,
    updateSelfEvaluationCriterion,
    updateSelfEvaluationIntro,
    updateImprovements,
    resetToTemplate,
  } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [isEditingIntro, setIsEditingIntro] = useState(false)
  const [introVi, setIntroVi] = useState(selfEvaluation.introVi)
  const [introEn, setIntroEn] = useState(selfEvaluation.introEn)

  const handleSaveIntro = () => {
    updateSelfEvaluationIntro(introVi, introEn)
    setIsEditingIntro(false)
  }

  // Statistics
  const criteriaList = Array.isArray(selfEvaluation?.criteria) ? selfEvaluation.criteria : []
  const total = criteriaList.length || 12
  const goodCount = criteriaList.filter(c => c.rating === 'good').length
  const fairCount = criteriaList.filter(c => c.rating === 'fair').length
  const avgCount = criteriaList.filter(c => c.rating === 'average').length

  const goodPercent = Math.round((goodCount / total) * 100)
  const fairPercent = Math.round((fairCount / total) * 100)
  const avgPercent = 100 - goodPercent - fairPercent

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="6"
        title={isVi ? '6. Tự Đánh Giá Kết Quả Thực Tập' : '6. Self-Assessment'}
        subtitle={
          isVi
            ? 'Bảng đánh giá năng lực, kỷ luật và kết quả thực tập theo 12 tiêu chuẩn chuẩn hóa của FCAJ.'
            : 'Evaluation of personal performance and discipline based on 12 standard FCAJ criteria.'
        }
      />


      {/* ── Reflection Hero Box ──────────────────────────────────── */}
      <div className="bg-card border border-border/80 rounded-2xl p-6 sm:p-8 space-y-3 shadow-xs">
        <div className="border-b border-border/70 pb-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            <span>{isVi ? 'Tự thuật quá trình và thái độ thực tập' : 'Internship Reflection & Work Ethic'}</span>
          </h3>
        </div>

        {isEditingIntro ? (
          <textarea
            rows={4}
            value={isVi ? introVi : introEn}
            onChange={e => {
              if (isVi) setIntroVi(e.target.value)
              else setIntroEn(e.target.value)
            }}
            className="form-textarea"
          />
        ) : (
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed bg-muted/20 p-4 rounded-xl border border-border/40">
            {isVi ? selfEvaluation.introVi : selfEvaluation.introEn}
          </p>
        )}
      </div>

      {/* ── Score Summary & Distribution Bar ──────────────────────── */}
      <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-muted-foreground">
            {isVi ? 'Phân bố đánh giá 12 tiêu chí:' : '12 Criteria Distribution:'}
          </span>
          <span className="font-semibold text-foreground">
            {goodCount} {isVi ? 'Tốt' : 'Good'} • {fairCount} {isVi ? 'Khá' : 'Fair'} • {avgCount} {isVi ? 'TB' : 'Avg'}
          </span>
        </div>

        {/* Visual progress bar */}
        <div className="h-3 rounded-full bg-muted overflow-hidden flex shadow-inner">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${goodPercent}%` }}
            title={`Tốt: ${goodCount} (${goodPercent}%)`}
          />
          <div
            className="h-full bg-amber-500 transition-all duration-500"
            style={{ width: `${fairPercent}%` }}
            title={`Khá: ${fairCount} (${fairPercent}%)`}
          />
          <div
            className="h-full bg-slate-400 transition-all duration-500"
            style={{ width: `${avgPercent}%` }}
            title={`Trung bình: ${avgCount}`}
          />
        </div>

        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center">
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{goodCount} / {total}</span>
            <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase mt-0.5">
              {isVi ? 'Tốt' : 'Good'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-center">
            <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{fairCount} / {total}</span>
            <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300 uppercase mt-0.5">
              {isVi ? 'Khá' : 'Fair'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-muted/50 border border-border/70 text-center">
            <span className="text-2xl font-black text-foreground">{avgCount} / {total}</span>
            <p className="text-[11px] font-bold text-muted-foreground uppercase mt-0.5">
              {isVi ? 'Trung bình' : 'Average'}
            </p>
          </div>
        </div>
      </div>

      {/* ── 12 Criteria Table / Interactive Selectors ─────────────── */}
      <div className="bg-card border border-border/80 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-muted/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground border-b border-border/70">
              <tr>
                <th className="px-4 py-3.5 w-12 text-center">#</th>
                <th className="px-4 py-3.5">{isVi ? 'Tiêu chí đánh giá chuẩn FCAJ' : 'Criteria'}</th>
                <th className="px-4 py-3.5 hidden md:table-cell">{isVi ? 'Mô tả chi tiết' : 'Description'}</th>
                <th className="px-3 py-3.5 text-center w-24">{isVi ? 'Tốt' : 'Good'}</th>
                <th className="px-3 py-3.5 text-center w-24">{isVi ? 'Khá' : 'Fair'}</th>
                <th className="px-3 py-3.5 text-center w-28">{isVi ? 'Trung bình' : 'Avg'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {selfEvaluation.criteria.map(c => (
                <tr key={c.stt} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3.5 text-center font-bold text-muted-foreground text-xs">
                    {c.stt}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-foreground">
                    {isVi ? c.criteriaVi : c.criteriaEn}
                    <p className="text-xs text-muted-foreground font-normal md:hidden mt-1 leading-snug">
                      {isVi ? c.descVi : c.descEn}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-muted-foreground hidden md:table-cell leading-relaxed">
                    {isVi ? c.descVi : c.descEn}
                  </td>

                  {/* Rating Selector: Good */}
                  <td className="px-3 py-3.5 text-center">
                    <div
                      className={cn(
                        'w-8 h-8 rounded-xl border flex items-center justify-center mx-auto select-none pointer-events-none cursor-default',
                        c.rating === 'good'
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs'
                          : 'border-border/40 bg-muted/10 opacity-30'
                      )}
                    >
                      {c.rating === 'good' && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </td>

                  {/* Rating Selector: Fair */}
                  <td className="px-3 py-3.5 text-center">
                    <div
                      className={cn(
                        'w-8 h-8 rounded-xl border flex items-center justify-center mx-auto select-none pointer-events-none cursor-default',
                        c.rating === 'fair'
                          ? 'bg-amber-500 border-amber-500 text-white shadow-xs'
                          : 'border-border/40 bg-muted/10 opacity-30'
                      )}
                    >
                      {c.rating === 'fair' && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </td>

                  {/* Rating Selector: Average */}
                  <td className="px-3 py-3.5 text-center">
                    <div
                      className={cn(
                        'w-8 h-8 rounded-xl border flex items-center justify-center mx-auto select-none pointer-events-none cursor-default',
                        c.rating === 'average'
                          ? 'bg-slate-500 border-slate-500 text-white shadow-xs'
                          : 'border-border/40 bg-muted/10 opacity-30'
                      )}
                    >
                      {c.rating === 'average' && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Points for Future Improvement ─────────────────────────── */}
      <div className="bg-card border border-border/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-foreground flex items-center gap-2">
          <Award className="w-4 h-4 text-primary" />
          <span>{isVi ? 'Các Điểm Cần Cải Thiện Trong Tương Lai' : 'Areas for Future Improvement'}</span>
        </h3>

        <div className="space-y-2.5">
          {(isVi ? selfEvaluation.improvementsVi : selfEvaluation.improvementsEn).map((imp, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/60 text-xs sm:text-sm"
            >
              <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="text-foreground/90 font-medium leading-relaxed">{imp}</span>
            </div>
          ))}
        </div>
      </div>
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
