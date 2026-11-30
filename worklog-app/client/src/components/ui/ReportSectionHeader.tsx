import React from 'react'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/i18n/useTranslation'

interface ReportSectionHeaderProps {
  sectionNumber?: string | number
  title: string
  subtitle?: string
  actions?: React.ReactNode
  badgeText?: string
  className?: string
}

export default function ReportSectionHeader({
  sectionNumber,
  title,
  subtitle,
  actions,
  badgeText,
  className,
}: ReportSectionHeaderProps) {
  const { language } = useTranslation()
  const isVi = language === 'vi'

  return (
    <header
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/80',
        className
      )}
    >
      <div className="space-y-1 min-w-0">
        <div className="flex items-center gap-2">
          {sectionNumber && (
            <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
              {badgeText || (isVi ? `Mục ${sectionNumber}` : `Section ${sectionNumber}`)}
            </span>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {actions}
        </div>
      )}
    </header>
  )
}

