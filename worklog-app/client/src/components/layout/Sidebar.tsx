import { useState, useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  User, BookOpen, Settings, ChevronLeft, ChevronRight,
  ScrollText, Newspaper, Award, Layers,
  CheckSquare, HeartHandshake, Printer, CheckCircle2, ChevronDown
} from 'lucide-react'
import { useAppStore } from '@/store'
import { useFcajReportStore } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'
import fcajLogo from '@/assets/fcaj-logo.jpg'

const getShortStepTitle = (title: string, stepNumber: string) => {
  if (!title) return ''
  let cleaned = title.replace(new RegExp(`^${stepNumber}\\s*[-:–.]?\\s*`, 'i'), '').trim()
  cleaned = cleaned.replace(/\s*\([^)]*\)\s*$/, '').trim()
  return cleaned
}

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, profile, weeks } = useAppStore()
  const { proposal, blogs, events, workshop, selfEvaluation, feedback } = useFcajReportStore()
  const { t, language } = useTranslation()
  const isVi = language === 'vi'

  const location = useLocation()
  const navigate = useNavigate()
  const isAtWorkshop = location.pathname.startsWith('/workshop')
  const [isWorkshopExpanded, setIsWorkshopExpanded] = useState<boolean>(true)
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash)

  useEffect(() => {
    const handleHash = () => setCurrentHash(window.location.hash)
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  useEffect(() => {
    if (isAtWorkshop) {
      setIsWorkshopExpanded(true)
    }
  }, [isAtWorkshop])

  const handleJumpToStep = (e: React.MouseEvent, stepId: string) => {
    e.preventDefault()
    e.stopPropagation()
    const targetHash = `#step-${stepId}`
    setCurrentHash(targetHash)
    if (location.pathname !== '/workshop') {
      navigate(`/workshop${targetHash}`)
    } else {
      window.dispatchEvent(new CustomEvent('workshop-jump-step', { detail: { stepId } }))
      window.history.replaceState(null, '', targetHash)
    }
  }

  // Completion calculation for each section
  const completedWeeksCount = weeks?.filter(w => w.status === 'COMPLETED').length || 0
  const isWeeksDone = completedWeeksCount >= 12
  const isProposalDone = Boolean(proposal?.execSummaryVi || proposal?.execSummaryEn)
  const isBlogsDone = (blogs?.length || 0) >= 3
  const isEventsDone = (events?.length || 0) >= 3
  const isWorkshopDone = (workshop?.steps?.length || 0) >= 6
  const isSelfEvaluationDone = (selfEvaluation?.criteria?.length || 0) >= 10
  const isFeedbackDone = Boolean(feedback?.workingEnvVi || feedback?.mentorSupportVi)

  // Top item: Profile / Student Info (Cover Page of Report)
  const profileItem = {
    to: '/profile',
    icon: User,
    label: isVi ? 'Trang bìa & Hồ sơ' : 'Cover & Profile',
    badge: Boolean(profile?.fullName) ? '✓' : undefined,
  }

  // 7 Main Sections matching workshop-sample.awsfcaj.com
  const fcajReportItems = [
    {
      to: '/weeks',
      icon: BookOpen,
      label: t.nav.worklog12Weeks,
      progress: `${completedWeeksCount}/12`,
      isDone: isWeeksDone,
    },
    {
      to: '/proposal',
      icon: ScrollText,
      label: t.nav.proposal,
      progress: isProposalDone ? '100%' : '50%',
      isDone: isProposalDone,
    },
    {
      to: '/blogs',
      icon: Newspaper,
      label: t.nav.blogsPosted,
      progress: isVi ? `${blogs?.length || 0} bài` : `${blogs?.length || 0} posts`,
      isDone: isBlogsDone,
    },
    {
      to: '/events',
      icon: Award,
      label: t.nav.eventsParticipated,
      progress: isVi ? `${events?.length || 0} sk` : `${events?.length || 0} events`,
      isDone: isEventsDone,
    },
    {
      to: '/workshop',
      icon: Layers,
      label: t.nav.workshop,
      progress: isVi ? '8 bước' : '8 steps',
      isDone: isWorkshopDone,
    },
    {
      to: '/self-evaluation',
      icon: CheckSquare,
      label: t.nav.selfEvaluation,
      progress: isVi ? '12 tiêu chí' : '12 criteria',
      isDone: isSelfEvaluationDone,
    },
    {
      to: '/feedback',
      icon: HeartHandshake,
      label: t.nav.feedback,
      progress: isFeedbackDone ? (isVi ? 'Đã xong' : 'Done') : (isVi ? '6 mục' : '6 items'),
      isDone: isFeedbackDone,
    },
  ]

  return (
    <aside
      className={cn(
        'sidebar z-20 flex flex-col bg-card border-r border-border transition-all duration-300 select-none',
        sidebarCollapsed && 'collapsed'
      )}
    >
      {/* ── Brand Header with Official FCAJ Logo ─────────────────── */}
      <div className="flex items-center h-16 px-4 border-b border-border shrink-0 justify-between">
        <NavLink to="/profile" className="flex items-center gap-2.5 overflow-hidden group">
          <div className="w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-amber-500/30 shrink-0 bg-[#232f3e] flex items-center justify-center p-0.5 group-hover:border-primary transition-all">
            <img src={fcajLogo} alt="AWS First Cloud Journey Logo" className="w-full h-full object-cover rounded-lg" />
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-black text-foreground leading-tight tracking-tight group-hover:text-primary transition-colors">
                  FCAJ REPORT
                </p>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  AWS
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">
                {isVi ? 'First Cloud Journey' : 'Internship Portal'}
              </p>
            </div>
          )}
        </NavLink>
      </div>

      {/* ── Main Navigation ───────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-3">
        {/* Top: Student Profile (Cover Page) */}
        <div>
          <NavLink
            to={profileItem.to}
            className={({ isActive }) =>
              cn(
                'group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all relative',
                isActive
                  ? 'bg-primary/10 text-primary font-bold before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r-full before:bg-primary shadow-2xs'
                  : 'text-foreground/80 hover:bg-muted/80 hover:text-foreground'
              )
            }
            title={sidebarCollapsed ? profileItem.label : undefined}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <User className="w-4 h-4 shrink-0 text-amber-500" />
              {!sidebarCollapsed && <span className="truncate">{profileItem.label}</span>}
            </div>
            {!sidebarCollapsed && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                {isVi ? 'Hồ sơ' : 'Home'}
              </span>
            )}
          </NavLink>
        </div>

        {/* 7 Core FCAJ Report Items */}
        <div className="pt-2 border-t border-border/60">
          {!sidebarCollapsed && (
            <div className="px-2.5 pb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              <span>{isVi ? 'Nội dung báo cáo' : 'Report Sections'}</span>
              <span className="text-[9px] text-primary font-medium">{isVi ? '8 mục' : '8 items'}</span>
            </div>
          )}
          <div className="space-y-1">
            {fcajReportItems.map(({ to, icon: Icon, label, progress, isDone }) => {
              const isWorkshopItem = to === '/workshop'

              return (
                <div key={to} className="space-y-0.5">
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-all relative',
                        isActive
                          ? 'bg-primary/10 text-primary font-bold before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-1 before:rounded-r-full before:bg-primary shadow-2xs'
                          : 'text-foreground/80 hover:bg-muted/70 hover:text-foreground'
                      )
                    }
                    title={sidebarCollapsed ? `${label} (${progress})` : undefined}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0 transition-colors group-hover:text-primary" />
                      {!sidebarCollapsed && <span className="truncate">{label}</span>}
                    </div>
                    {!sidebarCollapsed && (
                      <div className="flex items-center gap-1 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground group-hover:bg-muted">
                            {progress}
                          </span>
                        )}
                        {isWorkshopItem && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              setIsWorkshopExpanded(prev => !prev)
                            }}
                            className="p-0.5 rounded-md hover:bg-muted/90 text-muted-foreground hover:text-foreground transition-all ml-0.5 cursor-pointer"
                            title={isWorkshopExpanded ? (isVi ? 'Thu gọn các bước' : 'Collapse steps') : (isVi ? 'Mở rộng 8 bước' : 'Expand 8 steps')}
                          >
                            <ChevronDown
                              className={cn(
                                "w-3.5 h-3.5 transition-transform duration-200",
                                !isWorkshopExpanded && "-rotate-90"
                              )}
                            />
                          </button>
                        )}
                      </div>
                    )}
                  </NavLink>

                  {/* Expandable Step List under Workshop */}
                  {isWorkshopItem && !sidebarCollapsed && isWorkshopExpanded && workshop?.steps && workshop.steps.length > 0 && (
                    <div className="pl-3.5 pr-1 py-1 space-y-0.5 ml-3.5 border-l-2 border-primary/25 animate-in fade-in-50 duration-150">
                      {workshop.steps.map((step) => {
                        const isStepActive = isAtWorkshop && currentHash === `#step-${step.id}`
                        const shortTitle = getShortStepTitle(isVi ? step.titleVi : step.titleEn, step.stepNumber)

                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={(e) => handleJumpToStep(e, step.id)}
                            className={cn(
                              "w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] text-left transition-all group/step cursor-pointer",
                              isStepActive
                                ? "bg-primary/10 text-primary font-bold shadow-2xs"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                            )}
                            title={isVi ? step.titleVi : step.titleEn}
                          >
                            <span
                              className={cn(
                                "text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 transition-colors",
                                isStepActive
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-muted text-muted-foreground border-border group-hover/step:border-primary/40 group-hover/step:text-foreground"
                              )}
                            >
                              {step.stepNumber}
                            </span>
                            <span className="truncate flex-1">
                              {shortTitle}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </nav>

      {/* ── Student Mini Badge at bottom ─────────────────────────── */}
      <div className="border-t border-border p-2.5 shrink-0 bg-muted/20">
        <NavLink
          to="/profile"
          className={cn(
            'flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-muted/80 cursor-pointer transition-colors',
            sidebarCollapsed && 'justify-center'
          )}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0 overflow-hidden text-white font-bold text-xs shadow-2xs">
            {profile?.avatar || '/images/avatar.jpg' ? (
              <img src={profile?.avatar || '/images/avatar.jpg'} alt="avatar" className="w-full h-full object-cover object-[center_35%]" />
            ) : (
              <span>{profile?.fullName?.charAt(0)?.toUpperCase() || 'A'}</span>
            )}
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden flex-1 min-w-0 text-left">
              <p className="text-xs font-bold text-foreground truncate">
                {isVi
                  ? (profile?.fullName || 'Nguyễn Phạm Tuấn Anh')
                  : (profile?.fullName || 'Nguyễn Phạm Tuấn Anh')
                      .normalize('NFD')
                      .replace(/[\u0300-\u036f]/g, '')
                      .replace(/đ/g, 'd')
                      .replace(/Đ/g, 'D')}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {profile?.class || 'SE196692'}
              </p>
            </div>
          )}
        </NavLink>
      </div>

      {/* Collapse toggle */}
      <button
        type="button"
        onClick={toggleSidebar}
        className={cn(
          'absolute top-20 -right-3 w-6 h-6 rounded-full bg-card border border-border shadow-xs',
          'flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary',
          'transition-colors z-30'
        )}
        title={sidebarCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  )
}
