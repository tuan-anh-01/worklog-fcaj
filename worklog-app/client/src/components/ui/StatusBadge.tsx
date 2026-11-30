import { CheckCircle2, Clock, CircleDashed, AlertOctagon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type StatusVariant = 'COMPLETED' | 'IN_PROGRESS' | 'NOT_STARTED' | 'BLOCKED' | 'PLANNED'

interface StatusBadgeProps {
  status: StatusVariant | string
  isVi?: boolean
  className?: string
  size?: 'sm' | 'md'
}

export default function StatusBadge({
  status,
  isVi = true,
  className,
  size = 'md',
}: StatusBadgeProps) {
  const norm = String(status).toUpperCase()

  let label = isVi ? 'Chưa bắt đầu' : 'Not Started'
  let colorClass = 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
  let Icon = CircleDashed

  if (norm === 'COMPLETED' || norm === 'DONE') {
    label = isVi ? 'Đã hoàn thành' : 'Completed'
    colorClass = 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
    Icon = CheckCircle2
  } else if (norm === 'IN_PROGRESS' || norm === 'ACTIVE') {
    label = isVi ? 'Đang thực hiện' : 'In Progress'
    colorClass = 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/25'
    Icon = Clock
  } else if (norm === 'BLOCKED') {
    label = isVi ? 'Bị chặn / Tạm dừng' : 'Blocked'
    colorClass = 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25'
    Icon = AlertOctagon
  } else if (norm === 'PLANNED') {
    label = isVi ? 'Kế hoạch' : 'Planned'
    colorClass = 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/25'
    Icon = Clock
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-semibold rounded-full border tracking-wide transition-colors',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        colorClass,
        className
      )}
    >
      <Icon className={cn(size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5', 'shrink-0')} />
      <span>{label}</span>
    </span>
  )
}

