import React from 'react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: React.ElementType
  label: string
  value: string | number
  subtext?: string
  trend?: string
  className?: string
  accentColor?: 'primary' | 'amber' | 'emerald' | 'blue' | 'purple'
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  className,
  accentColor = 'primary',
}: StatCardProps) {
  const colorMap = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  }

  return (
    <div
      className={cn(
        'group relative bg-card rounded-2xl border border-border/80 p-5',
        'shadow-xs hover:shadow-soft transition-all duration-200 hover:-translate-y-0.5',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider truncate">
            {label}
          </p>
          <div className="flex items-baseline gap-2 mt-1.5">
            <h3 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              {value}
            </h3>
            {trend && (
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                {trend}
              </span>
            )}
          </div>
          {subtext && (
            <p className="text-xs text-muted-foreground/90 mt-1 line-clamp-1">
              {subtext}
            </p>
          )}
        </div>

        <div
          className={cn(
            'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105',
            colorMap[accentColor]
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}

