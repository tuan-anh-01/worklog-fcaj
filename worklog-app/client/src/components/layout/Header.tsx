import { Printer, ChevronRight } from 'lucide-react'
import { useLocation, Link } from 'react-router-dom'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'

export default function Header() {
  const { language, setLanguage } = useTranslation()
  const location = useLocation()
  const isVi = language === 'vi'

  // Map route to clean, concise breadcrumb title
  const getBreadcrumb = () => {
    const path = location.pathname
    if (path.startsWith('/profile')) return isVi ? 'Thông tin sinh viên' : 'Student Profile'
    if (path.startsWith('/weeks')) return isVi ? '1. Nhật ký thực tập' : '1. 12-Week Worklog'
    if (path.startsWith('/proposal')) return isVi ? '2. Bản đề xuất dự án' : '2. Project Proposal'
    if (path.startsWith('/blogs')) return isVi ? '3. Các bài viết kỹ thuật' : '3. Technical Blogs'
    if (path.startsWith('/events')) return isVi ? '4. Sự kiện đã tham gia' : '4. Events Participated'
    if (path.startsWith('/workshop')) return isVi ? '5. Bài thực hành Workshop' : '5. Hands-on Workshop'
    if (path.startsWith('/self-evaluation')) return isVi ? '6. Tự đánh giá bản thân' : '6. Self-Assessment'
    if (path.startsWith('/feedback')) return isVi ? '7. Chia sẻ & Góp ý' : '7. Sharing & Feedback'
    if (path.startsWith('/report')) return isVi ? 'Báo cáo tổng hợp' : 'Print Full Report'
    if (path.startsWith('/settings')) return isVi ? 'Cài đặt' : 'Settings'
    return isVi ? 'Báo cáo thực tập' : 'Internship Report'
  }

  return (
    <header className="bg-card border-b border-border shrink-0 sticky top-0 z-10 print:hidden shadow-2xs backdrop-blur-md">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6">
        {/* ── Left: Breadcrumb Navigation ───────────── */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <Link
            to="/profile"
            className="text-muted-foreground hover:text-foreground transition-colors font-medium shrink-0"
          >
            {isVi ? 'Báo cáo FCAJ' : 'FCAJ Report'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40 shrink-0" />
          <span className="font-bold text-foreground truncate">
            {getBreadcrumb()}
          </span>
        </nav>

        {/* ── Right: Utility Actions ─────────────────────────── */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Print / Export Report Button */}
          <Link
            to="/report"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-2xs transition-all hover:scale-[1.02]"
            title={isVi ? 'Xem và in bản báo cáo đầy đủ' : 'View and print full report'}
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isVi ? 'In PDF' : 'Export PDF'}</span>
          </Link>

          {/* Bilingual language switcher - Segmented Control */}
          <div className="flex items-center bg-muted/60 p-0.5 rounded-xl border border-border/80 text-xs">
            <button
              type="button"
              onClick={() => setLanguage('vi')}
              className={cn(
                'px-2.5 py-1 rounded-lg transition-all font-semibold flex items-center gap-1.5 text-xs',
                language === 'vi'
                  ? 'bg-card text-primary font-bold shadow-2xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              title="Tiếng Việt"
            >
              <span>🇻🇳</span> <span className="hidden sm:inline">VI</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={cn(
                'px-2.5 py-1 rounded-lg transition-all font-semibold flex items-center gap-1.5 text-xs',
                language === 'en'
                  ? 'bg-card text-primary font-bold shadow-2xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              title="English"
            >
              <span>🇬🇧</span> <span className="hidden sm:inline">EN</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle border line at the bottom of header */}
      <div className="h-px w-full bg-border/60" />
    </header>
  )
}
