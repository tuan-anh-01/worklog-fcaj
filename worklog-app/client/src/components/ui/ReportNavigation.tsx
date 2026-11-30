import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'

export interface ReportNavigationProps {
  prevUrl?: string | null
  prevTitle?: string
  nextUrl?: string | null
  nextTitle?: string
  className?: string
  loop?: boolean // Có cho phép vòng tròn giữa trang đầu và cuối không
}

export const REPORT_PAGES_SEQUENCE = [
  {
    path: '/profile',
    titleVi: 'Thông Tin Sinh Viên & Báo Cáo',
    titleEn: 'Student Profile & Overview',
    descVi: 'Trang mở đầu • Hồ sơ thực tập sinh',
    descEn: 'Opening page • Student profile',
  },
  {
    path: '/weeks',
    titleVi: '1. Nhật Ký 12 Tuần Thực Tập',
    titleEn: '1. 12-Week Worklog',
    descVi: 'Mục tiêu tuần & nhật ký chi tiết',
    descEn: 'Weekly goals & daily logs',
  },
  {
    path: '/proposal',
    titleVi: '2. Bản Đề Xuất Dự Án',
    titleEn: '2. Project Proposal',
    descVi: 'Kiến trúc E-Commerce trên AWS',
    descEn: 'E-Commerce Architecture on AWS',
  },
  {
    path: '/blogs',
    titleVi: '3. Các Bài Viết Kỹ Thuật',
    titleEn: '3. Technical Blogs',
    descVi: '3 bài viết chuyên sâu AWS',
    descEn: '3 technical blogs on AWS',
  },
  {
    path: '/events',
    titleVi: '4. Các Sự Kiện Đã Tham Gia',
    titleEn: '4. Events Participated',
    descVi: 'AWS Community Day & GenAI Workshop',
    descEn: 'AWS Community Day & Workshops',
  },
  {
    path: '/workshop',
    titleVi: '5. Bài Thực Hành Workshop',
    titleEn: '5. Hands-on Workshop',
    descVi: 'Thực hành Hybrid S3 VPC Endpoints',
    descEn: 'Hands-on S3 VPC Endpoints Lab',
  },
  {
    path: '/self-evaluation',
    titleVi: '6. Tự Đánh Giá Kết Quả Thực Tập',
    titleEn: '6. Self-Assessment',
    descVi: 'Đánh giá 12 tiêu chuẩn FCAJ',
    descEn: 'Assessment of 12 FCAJ standards',
  },
  {
    path: '/feedback',
    titleVi: '7. Chia Sẻ & Góp Ý',
    titleEn: '7. Sharing & Feedback',
    descVi: 'Phản hồi môi trường & định hướng',
    descEn: 'Feedback & future aspirations',
  },
]

export const ReportNavigation: React.FC<ReportNavigationProps> = ({
  prevUrl,
  prevTitle,
  nextUrl,
  nextTitle,
  className,
  loop = true,
}) => {
  const location = useLocation()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  // Tìm vị trí hiện tại trong chuỗi 8 trang báo cáo
  const currentIndex = REPORT_PAGES_SEQUENCE.findIndex((p) => p.path === location.pathname)

  let resolvedPrev = prevUrl !== undefined ? { path: prevUrl, title: prevTitle } : null
  let resolvedNext = nextUrl !== undefined ? { path: nextUrl, title: nextTitle } : null

  if (currentIndex !== -1) {
    if (prevUrl === undefined) {
      if (currentIndex > 0) {
        const item = REPORT_PAGES_SEQUENCE[currentIndex - 1]
        resolvedPrev = {
          path: item.path,
          title: isVi ? item.titleVi : item.titleEn,
        }
      } else if (loop) {
        const item = REPORT_PAGES_SEQUENCE[REPORT_PAGES_SEQUENCE.length - 1]
        resolvedPrev = {
          path: item.path,
          title: isVi ? item.titleVi : item.titleEn,
        }
      }
    }

    if (nextUrl === undefined) {
      if (currentIndex < REPORT_PAGES_SEQUENCE.length - 1) {
        const item = REPORT_PAGES_SEQUENCE[currentIndex + 1]
        resolvedNext = {
          path: item.path,
          title: isVi ? item.titleVi : item.titleEn,
        }
      } else if (loop) {
        const item = REPORT_PAGES_SEQUENCE[0]
        resolvedNext = {
          path: item.path,
          title: isVi ? item.titleVi : item.titleEn,
        }
      }
    }
  }

  return (
    <nav
      aria-label={isVi ? 'Điều hướng báo cáo' : 'Report navigation'}
      className={cn(
        'pt-6 mt-8 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-4',
        className
      )}
    >
      {/* ── NÚT LÙI (PREVIOUS PAGE) ── */}
      {resolvedPrev && resolvedPrev.path ? (
        <Link
          to={resolvedPrev.path}
          className="group relative flex items-center gap-3.5 p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-muted/30 hover:shadow-soft transition-all duration-200 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-muted/60 text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-all duration-200 shrink-0">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
              <span>{isVi ? 'Trang Trước' : 'Previous Page'}</span>
            </span>
            <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate mt-0.5">
              {resolvedPrev.title || (isVi ? 'Trang trước' : 'Previous')}
            </p>
          </div>
        </Link>
      ) : (
        <div className="p-4 rounded-2xl border border-dashed border-border/50 bg-muted/10 opacity-50 flex items-center gap-3.5 cursor-not-allowed select-none">
          <div className="w-10 h-10 rounded-xl bg-muted/40 text-muted-foreground/60 flex items-center justify-center shrink-0">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              {isVi ? 'Trang Đầu' : 'First Page'}
            </span>
            <p className="text-sm font-medium text-muted-foreground truncate mt-0.5">
              {isVi ? 'Không có trang trước' : 'No previous page'}
            </p>
          </div>
        </div>
      )}

      {/* ── NÚT TỚI (NEXT PAGE) ── */}
      {resolvedNext && resolvedNext.path ? (
        <Link
          to={resolvedNext.path}
          className="group relative flex items-center justify-between gap-3.5 p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-muted/30 hover:shadow-soft transition-all duration-200 text-right sm:text-right"
        >
          <div className="min-w-0 flex-1 order-1 sm:order-1 text-left sm:text-right">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors flex items-center justify-start sm:justify-end gap-1">
              <span>{isVi ? 'Trang Tiếp Theo' : 'Next Page'}</span>
            </span>
            <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate mt-0.5">
              {resolvedNext.title || (isVi ? 'Trang tiếp' : 'Next')}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-all duration-200 shrink-0 order-2 sm:order-2">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
        </Link>
      ) : (
        <div className="p-4 rounded-2xl border border-dashed border-border/50 bg-muted/10 opacity-50 flex items-center justify-end gap-3.5 cursor-not-allowed select-none">
          <div className="text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              {isVi ? 'Trang Cuối' : 'End of Report'}
            </span>
            <p className="text-sm font-medium text-muted-foreground truncate mt-0.5">
              {isVi ? 'Đã xem hết báo cáo' : 'No next page'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-muted/40 text-muted-foreground/60 flex items-center justify-center shrink-0">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      )}
    </nav>
  )
}

export default ReportNavigation
