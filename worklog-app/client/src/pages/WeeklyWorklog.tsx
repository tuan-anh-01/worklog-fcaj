import { useState, useEffect } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, BookMarked, ChevronRight, Calendar, Sparkles, Filter } from 'lucide-react'
import { weekApi } from '@/services/api'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import { formatDate, formatDuration } from '@/utils/date.utils'
import type { Week } from '@/types'
import staticWeeksData from '@/store/staticWeeksData.json'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'
import ProgressRing from '@/components/ui/ProgressRing'
import StatusBadge from '@/components/ui/StatusBadge'

export default function WeeklyWorklog() {
  const { t, language } = useTranslation()
  const isVi = language === 'vi'
  const [weeks, setWeeks] = useState<Week[]>(staticWeeksData as unknown as Week[])
  const [loading, setLoading] = useState(false)
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'COMPLETED' | 'IN_PROGRESS' | 'NOT_STARTED'>('ALL')

  useEffect(() => {
    weekApi.getAll()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) setWeeks(data)
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const safeWeeks = Array.isArray(weeks) && weeks.length > 0 ? weeks : (staticWeeksData as unknown as Week[])
  const completedWeeks = safeWeeks.filter(w => w.status === 'COMPLETED').length
  const inProgressWeeks = safeWeeks.filter(w => w.status === 'IN_PROGRESS').length
  const notStartedWeeks = safeWeeks.filter(w => w.status === 'NOT_STARTED').length
  const totalHours = safeWeeks.reduce((sum, w) => sum + (w.totalHours || 0), 0)
  const avgHoursPerWeek = safeWeeks.length > 0 ? (totalHours / 12).toFixed(1) : '0'

  const filteredWeeks = safeWeeks.filter(w => {
    if (filterStatus === 'ALL') return true
    return w.status === filterStatus
  })

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto animate-pulse">
        <div className="h-16 bg-muted/60 rounded-2xl" />
        <div className="h-44 bg-muted/60 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 bg-muted/60 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* ── Standard Section Header ───────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="1"
        title={isVi ? '1. Nhật Ký Công Việc 12 Tuần' : '1. 12-Week Worklog'}
        subtitle={
          isVi
            ? 'Theo dõi chi tiết tiến độ công việc, mục tiêu hàng tuần và kết quả đạt được trong suốt 3 tháng thực tập.'
            : 'Detailed log of weekly goals, daily tasks completed, and achievements across 3 months of internship.'
        }
      />


      {/* ── Mini Dashboard: Progress Ring + Stats + 12-Week Heatmap ── */}
      <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Progress Ring Widget */}
          <div className="lg:col-span-4 flex items-center justify-center sm:justify-start gap-5 border-b lg:border-b-0 lg:border-r border-border/70 pb-5 lg:pb-0 lg:pr-6">
            <ProgressRing
              current={completedWeeks}
              total={12}
              size={105}
              strokeWidth={9}
              label={`${completedWeeks}/12`}
              sublabel={isVi ? 'Tuần Xong' : 'Weeks'}
            />
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                {isVi ? 'Tiến độ toàn khóa' : 'Internship Progress'}
              </span>
              <h3 className="text-2xl font-black text-foreground">
                {Math.round((completedWeeks / 12) * 100)}%
              </h3>
              <p className="text-xs text-muted-foreground">
                {isVi
                  ? `${completedWeeks} tuần đạt chuẩn, ${inProgressWeeks} đang làm`
                  : `${completedWeeks} completed, ${inProgressWeeks} active`}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-muted/40 border border-border/60">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Tổng thời lượng' : 'Total Hours'}</p>
                <p className="text-lg font-bold text-foreground mt-0.5">{formatDuration(totalHours)}</p>
              </div>
              <div className="p-3 rounded-xl bg-muted/40 border border-border/60">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Trung bình / tuần' : 'Avg Hours/Wk'}</p>
                <p className="text-lg font-bold text-primary mt-0.5">{avgHoursPerWeek}h</p>
              </div>
              <div className="p-3 rounded-xl bg-muted/40 border border-border/60 col-span-2 sm:col-span-1">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Tổng số Task' : 'Total Tasks'}</p>
                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {safeWeeks.reduce((acc, w) => acc + (w.worklogs?.length ?? w._count?.worklogs ?? 0), 0)}
                </p>
              </div>
            </div>

            {/* 12-Week Interactive Heatmap / Timeline Strip */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground">
                  {isVi ? 'Ma trận tiến độ 12 tuần:' : '12-Week Progress Heatmap:'}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {completedWeeks} / 12
                </span>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                {safeWeeks.map((w) => {
                  const isDone = w.status === 'COMPLETED'
                  const isDoing = w.status === 'IN_PROGRESS'
                  return (
                    <Link
                      key={w.id}
                      to={`/weeks/${w.id}`}
                      className={cn(
                        'h-9 rounded-lg border text-xs font-bold flex flex-col items-center justify-center transition-all duration-150 hover:scale-105 shadow-2xs',
                        isDone && 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25',
                        isDoing && 'bg-primary/15 text-primary border-primary/30 hover:bg-primary/25 ring-1 ring-primary/20',
                        !isDone && !isDoing && 'bg-muted/40 text-muted-foreground border-border/60 hover:bg-muted'
                      )}
                      title={`Tuần ${w.weekNumber}: ${w.status}`}
                    >
                      <span>W{w.weekNumber}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Filters & Search ──────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-1.5 bg-muted/50 p-1 rounded-xl border border-border/70 text-xs">
          <button
            type="button"
            onClick={() => setFilterStatus('ALL')}
            className={cn(
              'px-3 py-1.5 rounded-lg font-semibold transition-all',
              filterStatus === 'ALL'
                ? 'bg-card text-foreground shadow-2xs'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {isVi ? `Tất cả (${safeWeeks.length})` : `All (${safeWeeks.length})`}
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('COMPLETED')}
            className={cn(
              'px-3 py-1.5 rounded-lg font-semibold transition-all',
              filterStatus === 'COMPLETED'
                ? 'bg-card text-emerald-600 dark:text-emerald-400 shadow-2xs'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {isVi ? `Đã hoàn thành (${completedWeeks})` : `Completed (${completedWeeks})`}
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('IN_PROGRESS')}
            className={cn(
              'px-3 py-1.5 rounded-lg font-semibold transition-all',
              filterStatus === 'IN_PROGRESS'
                ? 'bg-card text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {isVi ? `Đang làm (${inProgressWeeks})` : `In Progress (${inProgressWeeks})`}
          </button>
        </div>

        <span className="text-xs text-muted-foreground font-medium">
          {isVi ? `Hiển thị ${filteredWeeks.length} tuần` : `Showing ${filteredWeeks.length} weeks`}
        </span>
      </div>

      {/* ── 12-Week Grid ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWeeks.map((week) => {
          const summaryText = language === 'vi'
            ? (week.summaryVietnamese || week.summaryEnglish)
            : (week.summaryEnglish || week.summaryVietnamese)

          return (
            <Link
              key={week.id}
              to={`/weeks/${week.id}`}
              className="bg-card rounded-2xl border border-border/80 p-5 shadow-xs hover:shadow-soft transition-all duration-200 hover:-translate-y-0.5 group flex flex-col justify-between"
            >
              <div>
                {/* Header: Week number & Status */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border',
                        week.status === 'COMPLETED' && 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
                        week.status === 'IN_PROGRESS' && 'bg-primary/10 text-primary border-primary/20',
                        week.status === 'NOT_STARTED' && 'bg-muted text-muted-foreground border-border/60'
                      )}
                    >
                      {week.weekNumber}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                        {isVi ? `Tuần ${week.weekNumber}` : `Week ${week.weekNumber}`}
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        {formatDate(week.startDate, 'MMM dd')} – {formatDate(week.endDate, 'MMM dd')}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                  <StatusBadge status={week.status} isVi={isVi} size="sm" />
                </div>

                {/* Summary snippet */}
                {summaryText ? (
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                    {summaryText}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground/60 italic mb-4">
                    {isVi ? 'Chưa có tóm tắt tuần...' : 'No weekly summary recorded...'}
                  </p>
                )}
              </div>

              {/* Footer: Progress bar and metrics */}
              <div className="pt-3 border-t border-border/60 space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between items-center text-[11px]">
                  <span>{t.weeklyWorklog.progress}</span>
                  <span className="font-bold text-foreground">{week.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      week.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-primary'
                    )}
                    style={{ width: `${week.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-primary" />
                    <span>{formatDuration(week.totalHours)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>{(week.worklogs?.length ?? week._count?.worklogs ?? 0)} {isVi ? 'nhật ký' : 'logs'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookMarked className="w-3 h-3 text-amber-500" />
                    <span>{(week.references?.length ?? week._count?.references ?? 0)} {isVi ? 'tài liệu' : 'refs'}</span>
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
