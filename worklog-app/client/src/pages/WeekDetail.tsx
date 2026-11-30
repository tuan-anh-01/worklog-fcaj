import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  BookMarked,
  ClipboardList,
  ExternalLink,
  Table,
  Target,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
} from 'lucide-react'
import { weekApi } from '@/services/api'
import { formatDate, formatDuration } from '@/utils/date.utils'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/i18n/useTranslation'
import { translateWorklogText } from '@/utils/worklogTranslator'
import { WEEKLY_DATA } from '@/store/weeklyData'
import StatusBadge from '@/components/ui/StatusBadge'
import ReportNavigation from '@/components/ui/ReportNavigation'
import staticWeeksData from '@/store/staticWeeksData.json'
import type { Week, WeekDetail as WeekDetailType } from '@/types'

export default function WeekDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [week, setWeek] = useState<WeekDetailType | null>(() => {
    if (!id) return staticWeeksData[0] as unknown as WeekDetailType
    const found = (staticWeeksData as unknown as WeekDetailType[]).find(
      w => w.id === id || String(w.weekNumber) === String(id)
    )
    return found || (staticWeeksData[0] as unknown as WeekDetailType)
  })
  const [allWeeks, setAllWeeks] = useState<Week[]>(staticWeeksData as unknown as Week[])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    const localFound = (staticWeeksData as unknown as WeekDetailType[]).find(
      w => w.id === id || String(w.weekNumber) === String(id)
    )
    if (localFound) {
      setWeek(localFound)
      setAllWeeks(staticWeeksData as unknown as Week[])
    }
    Promise.all([weekApi.getDetail(id), weekApi.getAll()])
      .then(([detailData, listData]) => {
        if (detailData) setWeek(detailData)
        if (Array.isArray(listData) && listData.length > 0) setAllWeeks(listData)
      })
      .catch(err => {
        console.error('Failed to load week detail:', err)
      })
  }, [id])

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-pulse pb-12">
        <div className="h-10 bg-muted/60 rounded-xl w-48" />
        <div className="h-44 bg-muted/60 rounded-2xl" />
        <div className="h-48 bg-muted/60 rounded-2xl" />
        <div className="h-96 bg-muted/60 rounded-2xl" />
        <div className="h-48 bg-muted/60 rounded-2xl" />
      </div>
    )
  }

  if (!week) {
    return (
      <div className="empty-state max-w-lg mx-auto py-16 text-center">
        <p className="text-lg font-semibold text-foreground">
          {isVi ? 'Không tìm thấy tuần làm việc' : 'Week not found'}
        </p>
        <button
          onClick={() => navigate('/weeks')}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Quay lại danh sách tuần' : 'Back to weeks'}
        </button>
      </div>
    )
  }

  // Find previous and next weeks for navigation
  const currentIndex = allWeeks.findIndex(w => w.id === week.id)
  const prevWeek = currentIndex > 0 ? allWeeks[currentIndex - 1] : null
  const nextWeek = currentIndex >= 0 && currentIndex < allWeeks.length - 1 ? allWeeks[currentIndex + 1] : null

  // Curated weekly goals & results data
  const weekData = WEEKLY_DATA[week.weekNumber]
  const weekTitle = weekData
    ? (isVi ? weekData.titleVi : weekData.titleEn)
    : (isVi ? `Tuần ${week.weekNumber}` : `Week ${week.weekNumber}`)

  const weeklyGoals = weekData
    ? (isVi ? weekData.goalsVi : weekData.goalsEn)
    : [
        isVi
          ? 'Nắm vững các khái niệm và dịch vụ AWS trọng tâm trong tuần.'
          : 'Master core AWS services and concepts assigned for this week.',
        isVi
          ? 'Thực hành triển khai trên môi trường AWS thực tế theo hướng dẫn.'
          : 'Hands-on deployment on live AWS environment following guided architecture.',
        isVi
          ? 'Ghi chép và hoàn thành báo cáo công việc hằng ngày đạt chỉ tiêu.'
          : 'Document and complete daily worklog entries meeting program quality standards.',
      ]

  const weeklyResults = weekData
    ? (isVi ? weekData.resultsVi : weekData.resultsEn)
    : (week?.worklogs || []).filter(w => w.result).map(w => translateWorklogText(w.result, isVi))

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* ── Top Bar: Back & Week Pagination ───────────────────────── */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => navigate('/weeks')}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-accent text-xs font-semibold text-foreground/80 hover:text-foreground transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-primary" />
          <span>{isVi ? 'Danh sách 12 tuần' : '12-Week List'}</span>
        </button>

        <div className="flex items-center gap-2">
          {prevWeek && (
            <Link
              to={`/weeks/${prevWeek.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-accent text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              title={isVi ? `Chuyển tới Tuần ${prevWeek.weekNumber}` : `Go to Week ${prevWeek.weekNumber}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isVi ? `Tuần ${prevWeek.weekNumber}` : `Week ${prevWeek.weekNumber}`}</span>
            </Link>
          )}

          <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
            {isVi ? `Tuần ${week.weekNumber} / 12` : `Week ${week.weekNumber} of 12`}
          </span>

          {nextWeek && (
            <Link
              to={`/weeks/${nextWeek.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-accent text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              title={isVi ? `Chuyển tới Tuần ${nextWeek.weekNumber}` : `Go to Week ${nextWeek.weekNumber}`}
            >
              <span>{isVi ? `Tuần ${nextWeek.weekNumber}` : `Week ${nextWeek.weekNumber}`}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* ── Hero Header Card ───────────────────────────────────────── */}
      <div className="section-card border-l-4 border-l-primary bg-gradient-to-r from-card via-card to-primary/5 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-primary text-white shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              {isVi ? `TUẦN ${week.weekNumber}` : `WEEK ${week.weekNumber}`}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border/60">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              {formatDate(week.startDate, 'dd/MM/yyyy')} – {formatDate(week.endDate, 'dd/MM/yyyy')}
            </span>
            <span className="text-xs text-muted-foreground">
              ({isVi ? 'Thứ 2 đến Thứ 6' : 'Mon to Fri'})
            </span>
          </div>

          <StatusBadge status={week.status} isVi={isVi} size="sm" />
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-snug">
            {weekTitle}
          </h1>
        </div>

        {/* Quick metrics bar */}
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border/60 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{formatDuration(week.totalHours)}</span>
            <span>{isVi ? 'tổng thời lượng' : 'total logged'}</span>
          </div>
          <div className="h-3 w-px bg-border/80 hidden sm:block" />
          <div className="flex items-center gap-1.5 font-medium">
            <ClipboardList className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{(week.worklogs?.length || 0)}</span>
            <span>{isVi ? 'đầu việc chi tiết' : 'worklogs'}</span>
          </div>
          <div className="h-3 w-px bg-border/80 hidden sm:block" />
          <div className="flex items-center gap-1.5 font-medium">
            <BookMarked className="w-4 h-4 text-primary" />
            <span className="text-foreground font-semibold">{(week.references?.length || 0)}</span>
            <span>{isVi ? 'tài liệu tham khảo' : 'references'}</span>
          </div>
          <div className="ml-auto flex items-center gap-2 font-medium">
            <span>{isVi ? 'Tiến độ tuần:' : 'Week progress:'}</span>
            <span className="font-bold text-primary">{week.progress}%</span>
          </div>
        </div>
      </div>

      {/* ── 1. PHÍA TRÊN BẢNG: MỤC TIÊU TUẦN (Weekly Goals) ─────────── */}
      <div className="section-card border-l-4 border-l-amber-500 bg-amber-500/[0.02] dark:bg-amber-500/[0.04] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <span>{isVi ? `Mục Tiêu Trọng Tâm Tuần ${week.weekNumber}` : `Week ${week.weekNumber} Objectives`}</span>
              </h2>
              <p className="text-xs text-muted-foreground">
                {isVi
                  ? 'Định hướng công việc, kiến thức chuyên môn và kỹ năng cần lĩnh hội trong tuần'
                  : 'Core technical focus, architectural competencies, and outcomes planned for the week'}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 shrink-0 hidden sm:inline-flex">
            {(weeklyGoals?.length || 0)} {isVi ? 'mục tiêu' : 'goals'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {weeklyGoals.map((goal, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-background/80 border border-border/70 hover:border-amber-500/40 transition-colors shadow-2xs"
            >
              <span className="w-6 h-6 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                {goal}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 2. BẢNG CÔNG VIỆC CHI TIẾT TRONG TUẦN ──────────────────── */}
      {(week.worklogs?.length || 0) > 0 && (
        <div className="section-card border-l-4 border-l-primary p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Table className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  {isVi ? 'Bảng Công Việc Chi Tiết Trong Tuần' : 'Detailed Weekly Worklog Table'}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {isVi
                    ? 'Nhật ký công tác chi tiết từng ngày từ Thứ 2 đến Thứ 6 (chuẩn báo cáo thực tập tốt nghiệp)'
                    : 'Daily work schedule strictly from Monday to Friday matching university report standard'}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {(week.worklogs?.length || 0)} {isVi ? 'ngày làm việc (Thứ 2 - 6)' : 'work days'}
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/80 text-foreground font-bold border-b border-border">
                <tr>
                  <th className="p-3 w-14 text-center">{isVi ? 'Thứ' : 'Day'}</th>
                  <th className="p-3 min-w-[260px]">{isVi ? 'Công việc thực hiện' : 'Tasks & Activities'}</th>
                  <th className="p-3 w-28 whitespace-nowrap">{isVi ? 'Ngày bắt đầu' : 'Start Date'}</th>
                  <th className="p-3 w-32 whitespace-nowrap">{isVi ? 'Ngày hoàn thành' : 'Completion Date'}</th>
                  <th className="p-3 min-w-[170px]">{isVi ? 'Nguồn tài liệu' : 'References'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {(week.worklogs || []).map((wl, idx) => {
                  // Parse YYYY-MM-DD as local date to prevent UTC timezone drift
                  const dateParts = wl.date.split('-').map(Number)
                  const localDate =
                    dateParts.length === 3
                      ? new Date(dateParts[0], dateParts[1] - 1, dateParts[2])
                      : new Date(wl.date)
                  const dayOfWeek = localDate.getDay()
                  const dayLabelsVi: Record<number, string> = {
                    1: '2',
                    2: '3',
                    3: '4',
                    4: '5',
                    5: '6',
                    6: '7',
                    0: 'CN',
                  }
                  const dayLabelsEn: Record<number, string> = {
                    1: 'Mon',
                    2: 'Tue',
                    3: 'Wed',
                    4: 'Thu',
                    5: 'Fri',
                    6: 'Sat',
                    0: 'Sun',
                  }
                  const dayName = (isVi ? dayLabelsVi[dayOfWeek] : dayLabelsEn[dayOfWeek]) || `${idx + 2}`

                  return (
                    <tr key={wl.id} className="hover:bg-muted/40 transition-colors">
                      <td className="p-3 text-center font-black text-primary text-sm align-top">
                        <span className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 inline-flex items-center justify-center">
                          {dayName}
                        </span>
                      </td>
                      <td className="p-3 align-top">
                        {(isVi ? (wl.description || wl.title) : (wl.title || wl.description)) ? (
                          <p className="font-semibold text-foreground text-xs sm:text-sm leading-relaxed">
                            {isVi ? (wl.description || wl.title) : (wl.title || wl.description)}
                          </p>
                        ) : (
                          <span className="text-muted-foreground/30 text-xs">-</span>
                        )}
                      </td>
                      <td className="p-3 text-muted-foreground whitespace-nowrap text-xs align-top font-medium">
                        {wl.title ? formatDate(wl.date, 'dd/MM/yyyy') : '-'}
                      </td>
                      <td className="p-3 text-muted-foreground whitespace-nowrap text-xs align-top font-medium">
                        {wl.title ? formatDate(wl.date, 'dd/MM/yyyy') : '-'}
                      </td>
                      <td className="p-3 align-top">
                        {(() => {
                          const refs = (wl.references && wl.references.length > 0)
                            ? wl.references
                            : (week.references && week.references.length > 0)
                              ? week.references
                              : []
                          if (refs.length > 0) {
                            return (
                              <div className="space-y-1.5">
                                {refs.map(ref => (
                                  <a
                                    key={ref.id}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 hover:underline max-w-[220px] truncate text-xs font-semibold px-2 py-0.5 rounded-md bg-primary/5 border border-primary/15 transition-colors"
                                    title={ref.title}
                                  >
                                    <span className="truncate">{ref.title}</span>
                                    <ExternalLink className="w-3 h-3 shrink-0 text-primary/70" />
                                  </a>
                                ))}
                              </div>
                            )
                          }
                          return <span className="text-muted-foreground/60 italic text-xs">{wl.title ? '---' : '-'}</span>
                        })()}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── 3. PHÍA DƯỚI BẢNG: KẾT QUẢ ĐẠT ĐƯỢC (Weekly Results) ─────── */}
      <div className="section-card border-l-4 border-l-emerald-500 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.04] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                {isVi ? `Kết Quả Đạt Được Trong Tuần ${week.weekNumber}` : `Week ${week.weekNumber} Results & Key Deliverables`}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isVi
                  ? 'Nghiệm thu thành quả, sản phẩm thực hành và chỉ số hoàn thành trong tuần'
                  : 'Verified deliverables, lab artifacts, and tangible accomplishments for this period'}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 shrink-0 hidden sm:inline-flex">
            {(weeklyResults?.length || 0)} {isVi ? 'kết quả' : 'outcomes'}
          </span>
        </div>

        <div className="space-y-2.5 pt-1">
          {(weeklyResults || []).map((result, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-background/80 border border-border/70 hover:border-emerald-500/40 transition-colors shadow-2xs"
            >
              <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                {result}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Week Quick Pagination (Tuần trước / Tuần sau) ─────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevWeek ? (
          <Link
            to={`/weeks/${prevWeek.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-accent text-xs sm:text-sm font-semibold text-foreground transition-all shadow-xs"
          >
            <ChevronLeft className="w-4 h-4 text-primary" />
            <span>{isVi ? `← Tuần ${prevWeek.weekNumber}` : `← Week ${prevWeek.weekNumber}`}</span>
          </Link>
        ) : (
          <div />
        )}

        <button
          onClick={() => navigate('/weeks')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/80 bg-muted/40 hover:bg-muted text-xs sm:text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isVi ? 'Quay lại danh sách 12 tuần' : 'Back to 12 Weeks'}</span>
        </button>

        {nextWeek ? (
          <Link
            to={`/weeks/${nextWeek.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-accent text-xs sm:text-sm font-semibold text-foreground transition-all shadow-xs"
          >
            <span>{isVi ? `Tuần ${nextWeek.weekNumber} →` : `Week ${nextWeek.weekNumber} →`}</span>
            <ChevronRight className="w-4 h-4 text-primary" />
          </Link>
        ) : (
          <div />
        )}
      </div>

      {/* ── Report Bottom Navigation (Chuyển trang báo cáo) ─────────── */}
      <div className="pt-4 border-t border-border">
        <ReportNavigation
          prevUrl="/profile"
          prevTitle={isVi ? 'Thông Tin Sinh Viên & Báo Cáo' : 'Student Profile & Overview'}
          nextUrl="/proposal"
          nextTitle={isVi ? '2. Bản Đề Xuất Dự Án' : '2. Project Proposal'}
        />
      </div>
    </div>
  )
}
