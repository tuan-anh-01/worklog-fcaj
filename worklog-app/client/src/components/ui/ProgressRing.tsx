import { cn } from '@/lib/utils'

interface ProgressRingProps {
  current: number
  total: number
  size?: number
  strokeWidth?: number
  className?: string
  label?: string
  sublabel?: string
  color?: string
}

export default function ProgressRing({
  current,
  total,
  size = 110,
  strokeWidth = 9,
  className,
  label,
  sublabel,
  color,
}: ProgressRingProps) {
  const safeTotal = total > 0 ? total : 1
  const percentage = Math.min(100, Math.max(0, Math.round((current / safeTotal) * 100)))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/60"
          fill="none"
        />
        {/* Animated Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color || 'hsl(var(--primary))'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {/* Centered Labels */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-1">
        <span className="text-xl font-black text-foreground tracking-tight leading-none">
          {label ?? `${current}/${total}`}
        </span>
        {sublabel && (
          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mt-1">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  )
}

