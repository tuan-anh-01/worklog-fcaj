import { useState, useEffect, useRef } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import { toast } from 'sonner'
import {
  Layers, CheckCircle2, Edit3, Save, RotateCcw, ShieldCheck,
  Terminal, ChevronRight, ChevronLeft, Sparkles, Check,
  ChevronDown, ChevronUp, ChevronsUpDown, ZoomIn,
  ZoomOut, Download, X, Copy, Image as ImageIcon,
  ExternalLink, Globe, Lock, ArrowUpRight, Play
} from 'lucide-react'
import { useFcajReportStore, type WorkshopStep, type WorkshopImage } from '@/store/fcajReport'
import defaultWorkshopSteps from '@/store/workshopSteps.json'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'

// ── Markdown & Inline Figure Renderer ──────────────────────────────────
interface RenderRichContentProps {
  content: string
  isVi: boolean
  onImageClick: (img: WorkshopImage) => void
}

// Helper to parse inline markdown (inline code `...`, bold **...**, links [...](...))
function renderInlineMarkdown(text: string) {
  if (!text) return null
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-muted/80 dark:bg-zinc-800 font-mono text-[11px] sm:text-xs text-primary font-semibold border border-border/70 dark:border-zinc-700/60"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-semibold inline-flex items-center gap-0.5"
        >
          {linkMatch[1]}
        </a>
      )
    }
    return part
  })
}

function RenderRichContent({ content, isVi, onImageClick }: RenderRichContentProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyCode = (codeText: string, index: number) => {
    navigator.clipboard.writeText(codeText)
    setCopiedIndex(index)
    toast.success(isVi ? 'Đã sao chép mã lệnh vào clipboard ✓' : 'Code copied to clipboard ✓')
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  // Normalize escaped backticks from imported JSON/localStorage
  const cleanContent = content.replace(/\\`/g, '`')
  // Split content by code blocks: ```lang ... ```
  const parts = cleanContent.split(/(```[\s\S]*?```)/g)

  return (
    <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-foreground">
      {parts.map((part, index) => {
        if (!part.trim()) return null

        // Code block
        if (part.startsWith('```') && part.endsWith('```')) {
          const rawLines = part.slice(3, -3).trim().split('\n')
          const firstLine = rawLines[0].trim()
          let lang = 'text'
          let codeLines = rawLines

          if (/^[a-zA-Z0-9_-]+$/.test(firstLine)) {
            lang = firstLine.toLowerCase()
            codeLines = rawLines.slice(1)
          }
          const codeBody = codeLines.join('\n')

          return (
            <div
              key={index}
              className="rounded-2xl border border-zinc-800/90 dark:border-zinc-800/90 bg-[#0c1017] text-zinc-100 overflow-hidden shadow-md my-4 font-mono text-left"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800/80 bg-zinc-900/80 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-xs select-none">&gt;_</span>
                  <span className="font-mono text-xs text-zinc-300 font-semibold lowercase tracking-wide">{lang}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-800 text-zinc-400 border border-zinc-700/60 select-none">
                    {lang}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCode(codeBody, index)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/70 hover:border-zinc-600 transition-all cursor-pointer shadow-2xs"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                        <span className="text-emerald-400">{isVi ? 'Đã chép' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isVi ? 'Sao chép' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Rows with Line Numbers & Subtle Dividers */}
              <div className="divide-y divide-zinc-800/40 py-1 overflow-x-auto max-h-[520px] overflow-y-auto custom-scrollbar">
                {codeLines.map((codeLine, lineIdx) => (
                  <div
                    key={lineIdx}
                    className="flex items-start px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-zinc-800/30 transition-colors group"
                  >
                    {/* Line number */}
                    <span className="shrink-0 w-7 sm:w-9 text-right pr-3 sm:pr-4 select-none font-mono text-xs text-zinc-500/80 font-medium pt-0.5 group-hover:text-zinc-400 transition-colors">
                      {lineIdx + 1}
                    </span>
                    {/* Code text */}
                    <span className="font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-200/95 break-words whitespace-pre-wrap flex-1 select-text">
                      {codeLine || ' '}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        // Table, figure, headers or normal markdown paragraphs
        const lines = part.split('\n')
        const elements: JSX.Element[] = []
        let currentTableRows: string[][] = []

        const flushTable = (tKey: string) => {
          if (currentTableRows.length > 0) {
            const [header, ...rows] = currentTableRows
            elements.push(
              <div key={tKey} className="overflow-x-auto my-3 rounded-xl border border-border/80 shadow-xs">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
                    <tr>
                      {header.map((col, cIdx) => (
                        <th key={cIdx} className="px-3.5 py-2.5 border-r last:border-r-0 border-border/60">
                          {col.trim()}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 bg-card">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-muted/30 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2 border-r last:border-r-0 border-border/60 text-foreground/90">
                            {cell.trim()}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
            currentTableRows = []
          }
        }

        lines.forEach((line, lIdx) => {
          const trimmed = line.trim()

          // Check for :::figure{src="..." alt="..." caption="..."}
          const figureMatch = trimmed.match(/^:::figure\{src="([^"]+)"(?:\s+alt="([^"]*)")?(?:\s+caption="([^"]*)")?\}/)
          if (figureMatch) {
            flushTable(`tbl-${index}-${lIdx}`)
            const src = figureMatch[1]
            const alt = figureMatch[2] || ''
            const caption = figureMatch[3] || alt
            const isHero = src.includes('system-overview') || src.includes('-infra') || src.includes('-app') || src.includes('-bedrock') || src.includes('-monitoring')

            elements.push(
              <div
                key={`fig-${index}-${lIdx}`}
                className="my-5 rounded-2xl border border-border/80 bg-card overflow-hidden shadow-xs hover:border-primary/50 transition-all"
              >
                {/* Image Container with zoom click */}
                <div
                  onClick={() => onImageClick({ url: src, captionVi: caption, captionEn: alt || caption, isHero })}
                  className="relative group cursor-zoom-in bg-zinc-950/5 dark:bg-zinc-950/40 p-2 sm:p-5 flex items-center justify-center min-h-[220px]"
                >
                  <img
                    src={src}
                    alt={alt || caption}
                    className="max-w-full max-h-[520px] object-contain rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                  {/* Subtle hover zoom badge on top-right - completely unobtrusive, zero text covering the image */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <span className="p-2 rounded-xl bg-zinc-900/80 text-zinc-200 backdrop-blur-md border border-zinc-700/60 shadow-lg flex items-center justify-center">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Caption and download button */}
                <div className="p-3.5 bg-card border-t border-border/60 text-xs text-muted-foreground leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span className="font-medium text-foreground/80">{caption}</span>
                  </div>
                  {src.includes('system-overview') && (
                    <a
                      href="/files/aws-architecture.drawio"
                      download="aws-architecture.drawio"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-secondary text-xs py-1 px-2.5 inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 shadow-xs"
                      title={isVi ? 'Tải tệp tin draw.io gốc' : 'Download raw draw.io file'}
                    >
                      <Download className="w-3.5 h-3.5 text-primary" />
                      <span>{isVi ? 'Tải file draw.io gốc (aws-architecture.drawio)' : 'Download raw draw.io file'}</span>
                    </a>
                  )}
                </div>
              </div>
            )
            return
          }

          // Check if table row
          if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
            if (/^\|[\s:-|-]+\|$/.test(trimmed)) {
              return
            }
            const cells = trimmed.slice(1, -1).split('|')
            currentTableRows.push(cells)
            return
          } else {
            flushTable(`tbl-${index}-${lIdx}`)
          }

          if (!trimmed) {
            return
          }

          // Headers
          if (trimmed.startsWith('#### ')) {
            elements.push(
              <h5 key={lIdx} className="text-sm font-bold text-foreground mt-5 mb-2.5 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-primary rounded-full" />
                <span>{renderInlineMarkdown(trimmed.replace('#### ', ''))}</span>
              </h5>
            )
          } else if (trimmed.startsWith('### ')) {
            elements.push(
              <h4 key={lIdx} className="text-base font-extrabold text-foreground mt-6 mb-3 pb-1 border-b border-border/60">
                {renderInlineMarkdown(trimmed.replace('### ', ''))}
              </h4>
            )
          } else if (trimmed.startsWith('- ')) {
            elements.push(
              <div key={lIdx} className="flex items-start gap-2.5 pl-2 text-foreground/90 my-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2 ring-3 ring-primary/10" />
                <span className="leading-relaxed flex-1">{renderInlineMarkdown(trimmed.replace(/^- /, ''))}</span>
              </div>
            )
          } else if (/^\d+\.\s/.test(trimmed)) {
            const num = trimmed.match(/^(\d+)\.\s/)?.[1] || ''
            elements.push(
              <div key={lIdx} className="flex items-start gap-2.5 pl-2 text-foreground/90 my-2 group">
                <span className="shrink-0 flex items-center justify-center w-5 h-5 rounded-lg bg-primary/10 text-primary font-mono text-[11px] font-bold border border-primary/20 shadow-2xs mt-0.5">
                  {num}
                </span>
                <span className="leading-relaxed flex-1 pt-0.5">{renderInlineMarkdown(trimmed.replace(/^\d+\.\s/, ''))}</span>
              </div>
            )
          } else {
            elements.push(
              <p key={lIdx} className="text-foreground/85 leading-relaxed my-2">
                {renderInlineMarkdown(trimmed)}
              </p>
            )
          }
        })

        flushTable(`tbl-${index}-end`)

        return <div key={index}>{elements}</div>
      })}
    </div>
  )
}

// Helper to prevent duplicate step number prefix like "5.1 - 5.1 Giới thiệu"
function formatStepTitle(title: string, num: string): string {
  if (!title) return ''
  const trimmed = title.trim()
  if (trimmed.startsWith(num)) {
    return trimmed.replace(new RegExp(`^${num}\\s*[-–:]?\\s*`), `${num} - `)
  }
  return `${num} - ${trimmed}`
}

export default function WorkshopPage() {
  const { workshop, updateWorkshop, updateWorkshopStep, resetToTemplate } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [expandedStepIds, setExpandedStepIds] = useState<string[]>([workshop.steps[0]?.id || ''])
  const [selectedStepId, setSelectedStepId] = useState<string>(workshop.steps[0]?.id || '')
  const activeStep = workshop.steps.find(s => s.id === selectedStepId) || workshop.steps.find(s => expandedStepIds.includes(s.id)) || workshop.steps[0]
  const [editingStep, setEditingStep] = useState<WorkshopStep | null>(null)
  const [editingTitle, setEditingTitle] = useState(false)
  const [copiedLiveUrl, setCopiedLiveUrl] = useState(false)
  const [titleData, setTitleData] = useState({
    titleVi: workshop.titleVi,
    titleEn: workshop.titleEn,
    overviewVi: workshop.overviewVi,
    overviewEn: workshop.overviewEn,
    liveUrl: workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/',
    previewImage: workshop.previewImage || '/images/workshop/nutrition-platform-live.jpg',
    demoVideoUrl: workshop.demoVideoUrl || 'https://youtu.be/_yt_s3DTMr0',
  })

  const handleOpenEditTitle = () => {
    setTitleData({
      titleVi: workshop.titleVi,
      titleEn: workshop.titleEn,
      overviewVi: workshop.overviewVi,
      overviewEn: workshop.overviewEn,
      liveUrl: workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/',
      previewImage: workshop.previewImage || '/images/workshop/nutrition-platform-live.jpg',
      demoVideoUrl: workshop.demoVideoUrl || 'https://youtu.be/_yt_s3DTMr0',
    })
    setEditingTitle(true)
  }

  const handleCopyLiveUrl = (url: string) => {
    if (!url) return
    navigator.clipboard.writeText(url)
    setCopiedLiveUrl(true)
    toast.success(isVi ? 'Đã sao chép liên kết web live!' : 'Live web link copied!')
    setTimeout(() => setCopiedLiveUrl(false), 2000)
  }

  // Lightbox Modal State with Pan & Zoom
  const [lightboxImage, setLightboxImage] = useState<WorkshopImage | null>(null)
  const [zoomLevel, setZoomLevel] = useState<number>(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  // Listen for sidebar jump events and hash navigation
  useEffect(() => {
    const handleJump = (stepId: string) => {
      if (!stepId) return
      setExpandedStepIds(prev => (prev.includes(stepId) ? prev : [...prev, stepId]))
      setSelectedStepId(stepId)
      setTimeout(() => {
        const elem = document.getElementById(`step-${stepId}`)
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }, 100)
    }

    const onCustomJump = (e: any) => {
      handleJump(e.detail?.stepId)
    }

    window.addEventListener('workshop-jump-step', onCustomJump)

    const checkHash = () => {
      const hash = window.location.hash
      if (hash && hash.startsWith('#step-')) {
        const stepId = hash.replace('#step-', '')
        handleJump(stepId)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)

    return () => {
      window.removeEventListener('workshop-jump-step', onCustomJump)
      window.removeEventListener('hashchange', checkHash)
    }
  }, [])

  const openLightbox = (img: WorkshopImage) => {
    setLightboxImage(img)
    setZoomLevel(1)
    setPan({ x: 0, y: 0 })
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    setZoomLevel(1)
    setPan({ x: 0, y: 0 })
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel <= 1) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation()
    if (e.deltaY < 0) {
      setZoomLevel(prev => Math.min(3.5, prev + 0.2))
    } else {
      setZoomLevel(prev => Math.max(0.6, prev - 0.2))
    }
  }

  const toggleStep = (id: string) => {
    setExpandedStepIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const expandAll = () => {
    setExpandedStepIds(workshop.steps.map(s => s.id))
  }

  const collapseAll = () => {
    setExpandedStepIds([])
  }

  const handleSaveStep = () => {
    if (!editingStep) return
    updateWorkshopStep(editingStep.id, editingStep)
    setEditingStep(null)
    toast.success(isVi ? `Đã lưu bước ${editingStep.stepNumber} thành công ✓` : `Step ${editingStep.stepNumber} saved ✓`)
  }

  const handleSaveTitle = () => {
    updateWorkshop(titleData)
    setEditingTitle(false)
    toast.success(isVi ? 'Đã lưu tổng quan Workshop ✓' : 'Workshop overview updated ✓')
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="5"
        title={isVi ? '5. Workshop Thực Hành' : '5. Hands-on Workshop'}
        subtitle={
          isVi
            ? 'Báo cáo kịch bản triển khai, cấu hình và nghiệm thu bài lab chuyên sâu kiến trúc AWS Multi-AZ Nutrition E-Commerce.'
            : 'Step-by-step hands-on implementation guide and validation for AWS Cloud architecture.'
        }
      />


      {/* ── Workshop Title, Live Web Showcase & Overview Box ─────────────────────────── */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {editingTitle ? (
          <div className="space-y-4 animate-fade-in relative z-1">
            <div className="flex items-center justify-between pb-3 border-b border-border/80">
              <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-primary" />
                <span>{isVi ? 'Chỉnh Sửa Tiêu Đề, Demo & Tổng Quan Workshop' : 'Edit Workshop Overview & Demo'}</span>
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTitle(false)}
                  className="btn-secondary text-xs"
                >
                  {isVi ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleSaveTitle}
                  className="btn-primary text-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isVi ? 'Lưu' : 'Save'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">{isVi ? 'Tên bài Workshop (Tiếng Việt)' : 'Title (VI)'}</label>
                <input
                  type="text"
                  value={titleData.titleVi}
                  onChange={e => setTitleData({ ...titleData, titleVi: e.target.value })}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">{isVi ? 'Workshop Title (English)' : 'Title (EN)'}</label>
                <input
                  type="text"
                  value={titleData.titleEn}
                  onChange={e => setTitleData({ ...titleData, titleEn: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="form-label">{isVi ? 'Địa chỉ Web Demo Live (URL)' : 'Live Demo URL'}</label>
                <input
                  type="text"
                  value={titleData.liveUrl}
                  onChange={e => setTitleData({ ...titleData, liveUrl: e.target.value })}
                  placeholder="https://ddn09pubqlwme.cloudfront.net/"
                  className="form-input font-mono text-xs"
                />
              </div>
              <div>
                <label className="form-label">{isVi ? 'Link Video Demo (YouTube URL)' : 'Demo Video URL'}</label>
                <input
                  type="text"
                  value={titleData.demoVideoUrl}
                  onChange={e => setTitleData({ ...titleData, demoVideoUrl: e.target.value })}
                  placeholder="https://youtu.be/_yt_s3DTMr0"
                  className="form-input font-mono text-xs"
                />
              </div>
              <div>
                <label className="form-label">{isVi ? 'Đường dẫn ảnh chụp giao diện' : 'Preview Image Path'}</label>
                <input
                  type="text"
                  value={titleData.previewImage}
                  onChange={e => setTitleData({ ...titleData, previewImage: e.target.value })}
                  placeholder="/images/workshop/nutrition-platform-live.jpg"
                  className="form-input font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">{isVi ? 'Mô tả tổng quan kịch bản Lab (Tiếng Việt)' : 'Overview (VI)'}</label>
                <textarea
                  rows={4}
                  value={titleData.overviewVi}
                  onChange={e => setTitleData({ ...titleData, overviewVi: e.target.value })}
                  className="form-textarea"
                />
              </div>
              <div>
                <label className="form-label">{isVi ? 'Mô tả tổng quan kịch bản Lab (English)' : 'Overview (EN)'}</label>
                <textarea
                  rows={4}
                  value={titleData.overviewEn}
                  onChange={e => setTitleData({ ...titleData, overviewEn: e.target.value })}
                  className="form-textarea"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 relative z-1">
            {/* Top Bar Badges & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-border/60">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>AWS Architecture Hands-on</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{workshop.steps.length} {isVi ? 'bước chuẩn hóa' : 'standardized steps'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Production Live Demo</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={workshop.demoVideoUrl || 'https://youtu.be/_yt_s3DTMr0'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 shadow-2xs hover:scale-[1.02] transition-all cursor-pointer"
                  title={isVi ? 'Xem video quay trọn vẹn luồng hoạt động (4 phút 57 giây)' : 'Watch full walkthrough video demo (4m 57s)'}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isVi ? 'Video Demo (4:57)' : 'Demo Video (4:57)'}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
                <a
                  href={workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-2xs hover:shadow-primary/20 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{isVi ? 'Xem Web Trực Tiếp' : 'Visit Live Web'}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>
            </div>

            {/* Main Showcase Grid: Left Info & Right Browser Mockup */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column (col-span-7): Title, Description & Highlights */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>nutrition.LAB • Cloud-Native E-Commerce & Bedrock AI</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-tight leading-tight">
                    {isVi ? workshop.titleVi : workshop.titleEn}
                  </h2>
                </div>

                <div className="text-xs sm:text-sm text-foreground/85 leading-relaxed bg-muted/30 p-4 sm:p-5 rounded-2xl border border-border/60 text-justify">
                  {isVi ? workshop.overviewVi : workshop.overviewEn}
                </div>

                {/* Live Endpoint Box with 1-Click Copy and Open */}
                <div className="p-4 rounded-2xl bg-primary/5 dark:bg-primary/10 border border-primary/20 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-primary">
                    <span className="flex items-center gap-1.5">
                      <Globe className="w-4 h-4" />
                      <span>{isVi ? 'Địa chỉ triển khai thực tế (CloudFront CDN):' : 'Production Live Endpoint (CloudFront CDN):'}</span>
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/15 text-[11px] font-mono font-bold">
                      <Lock className="w-3 h-3" /> HTTPS / TLS 1.3
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="flex-1 px-3 py-2 rounded-xl bg-card border border-border/80 font-mono text-xs sm:text-sm text-foreground font-semibold truncate flex items-center gap-2 select-all shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">{workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/'}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyLiveUrl(workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/')}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-muted hover:bg-muted/80 text-foreground border border-border transition-all cursor-pointer shadow-2xs"
                        title={isVi ? 'Sao chép liên kết' : 'Copy URL'}
                      >
                        {copiedLiveUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-500">{isVi ? 'Đã chép' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                            <span>{isVi ? 'Sao chép' : 'Copy'}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-xs hover:shadow-primary/25 cursor-pointer"
                      >
                        <span>{isVi ? 'Truy cập ngay' : 'Launch Demo'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </a>
                    </div>
                  </div>

                  {/* FinOps Operational Schedule Notice */}
                  <div className="p-3.5 rounded-xl bg-muted/60 dark:bg-zinc-900/60 border border-border/80 text-xs text-foreground/85 leading-relaxed flex items-start gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/15 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5 border border-amber-500/30">
                      FinOps Schedule
                    </span>
                    <div className="flex-1 space-y-1">
                      <p>
                        {isVi
                          ? 'Để tối ưu chi phí hạ tầng AWS, hệ thống backend chỉ được bật trong các buổi demo & chấm bài (bằng script demo-infra.ps1 up), thời gian còn lại tắt (down). Khi backend tắt, trang web CloudFront vẫn mở nhưng API tạm ngưng.'
                          : 'To optimize AWS infrastructure costs, the backend runs only during live demo & grading sessions (via demo-infra.ps1 up), otherwise kept down. When offline, the CloudFront web frontend opens but API is on standby.'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="text-[11px] text-muted-foreground font-medium">
                          {isVi ? '▶ Xem video quay trọn vẹn luồng hoạt động (đăng nhập, lọc, AI, giỏ hàng, đặt hàng):' : '▶ Watch the verified live demo walkthrough video:'}
                        </span>
                        <a
                          href={workshop.demoVideoUrl || 'https://youtu.be/_yt_s3DTMr0'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>YouTube Demo (4:57): youtu.be/_yt_s3DTMr0</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 Feature Highlight Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-card border border-border/70 text-center">
                    <span className="block font-black text-sm text-foreground">150+</span>
                    <span className="text-[11px] text-muted-foreground">{isVi ? 'Thực phẩm USDA' : 'USDA Foods'}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border/70 text-center">
                    <span className="block font-black text-sm text-foreground">Nova 2 Lite</span>
                    <span className="text-[11px] text-muted-foreground">{isVi ? 'Bedrock GenAI' : 'Bedrock AI'}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border/70 text-center">
                    <span className="block font-black text-sm text-foreground">Multi-AZ</span>
                    <span className="text-[11px] text-muted-foreground">{isVi ? 'Failover 20-45s' : 'RDS Failover'}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border/70 text-center">
                    <span className="block font-black text-sm text-foreground">CloudFront</span>
                    <span className="text-[11px] text-muted-foreground">{isVi ? 'OAC + Edge CDN' : 'Global Edge'}</span>
                  </div>
                </div>
              </div>

              {/* Right Column (col-span-5): Realistic Browser Mockup Frame */}
              <div className="lg:col-span-5 space-y-2">
                <div className="rounded-2xl border border-border/90 bg-card overflow-hidden shadow-lg transition-all hover:shadow-xl hover:border-primary/40 group">
                  {/* Browser Window Title Bar */}
                  <div className="px-3 py-2 bg-muted/70 dark:bg-zinc-900 border-b border-border/70 flex items-center justify-between gap-2">
                    {/* Traffic Light Dots */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                    </div>

                    {/* Fake Browser URL Bar */}
                    <div className="flex-1 max-w-[240px] mx-auto px-2 py-0.5 rounded-md bg-card/90 dark:bg-zinc-800/90 border border-border/60 flex items-center justify-center gap-1.5 text-[11px] font-mono text-muted-foreground truncate">
                      <Lock className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      <span className="truncate">ddn09pubqlwme.cloudfront.net</span>
                    </div>

                    {/* New Tab Quick Action */}
                    <a
                      href={workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title={isVi ? 'Mở trong tab mới' : 'Open in new tab'}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Browser Viewport with Image Preview & Zoom Lightbox Trigger */}
                  <div
                    onClick={() =>
                      openLightbox({
                        url: workshop.previewImage || '/images/workshop/nutrition-platform-live.jpg',
                        captionVi: 'Giao diện ứng dụng Nutrition.LAB thực tế đang vận hành trên AWS CloudFront (https://ddn09pubqlwme.cloudfront.net/)',
                        captionEn: 'Live Nutrition.LAB Platform deployed and running on AWS CloudFront (https://ddn09pubqlwme.cloudfront.net/)',
                        isHero: true,
                      })
                    }
                    className="relative cursor-zoom-in bg-zinc-950/5 dark:bg-zinc-950/40 overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={workshop.previewImage || '/images/workshop/nutrition-platform-live.jpg'}
                      alt="Nutrition Platform Live on AWS CloudFront"
                      className="w-full h-auto object-cover object-top max-h-[300px] transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />

                    {/* Hover Overlay Hint */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900/90 text-white text-xs font-semibold backdrop-blur-md border border-white/20 shadow-lg flex items-center gap-1.5">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>{isVi ? 'Bấm để phóng to' : 'Click to zoom'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Bottom Caption Bar */}
                  <div className="p-3 bg-muted/40 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="truncate font-medium">
                      {isVi ? 'Ảnh chụp thực tế web demo' : 'Live screenshot of web demo'}
                    </span>
                    <a
                      href={workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-semibold flex items-center gap-1 shrink-0"
                    >
                      <span>{isVi ? 'Khám phá' : 'Explore'}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Steps Section: Vertical Accordion & Quick Dropdown (Sổ Thẳng Xuống) ── */}
      <div className="space-y-4">
        {/* Quick Dropdown & Expansion Controls */}
        <div className="bg-card border border-border/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-primary" />
                {isVi ? `Các bước thực hành (${workshop.steps.length} bước):` : `Hands-on Lab Steps (${workshop.steps.length} Steps):`}
              </span>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isVi
                  ? 'Bấm vào từng bước để mở sổ thẳng nội dung kịch bản, sơ đồ kiến trúc & hình ảnh minh chứng'
                  : 'Click any step header to expand full script, architecture diagram & verification photos'}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={expandAll}
                className="btn-secondary text-xs py-1.5 px-3"
              >
                {isVi ? 'Mở tất cả' : 'Expand All'}
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="btn-secondary text-xs py-1.5 px-3"
              >
                {isVi ? 'Thu gọn' : 'Collapse All'}
              </button>
            </div>
          </div>
        </div>

        {/* Vertical Accordion List */}
        <div className="space-y-3.5">
          {workshop.steps.map((step) => {
            const isExpanded = expandedStepIds.includes(step.id)
            const isEditing = editingStep?.id === step.id

            // Fallback to defaultWorkshopSteps if localStorage step content lacks :::figure tags
            const fallbackStep = (defaultWorkshopSteps as WorkshopStep[]).find(s => s.id === step.id)
            const stepContentVi = (step.contentVi && step.contentVi.includes(':::figure'))
              ? step.contentVi
              : (fallbackStep?.contentVi || step.contentVi)
            const stepContentEn = (step.contentEn && step.contentEn.includes(':::figure'))
              ? step.contentEn
              : (fallbackStep?.contentEn || step.contentEn)

            return (
              <div
                key={step.id}
                id={`step-${step.id}`}
                className={cn(
                  'bg-card border rounded-2xl transition-all duration-200 overflow-hidden shadow-xs',
                  isExpanded ? 'border-primary/50 shadow-sm' : 'border-border/80 hover:border-primary/40'
                )}
              >
                {/* Accordion Header (Click to toggle expansion) */}
                <div
                  onClick={() => toggleStep(step.id)}
                  className={cn(
                    'p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer transition-colors select-none',
                    isExpanded ? 'bg-primary/5 border-b border-border/70' : 'hover:bg-muted/40'
                  )}
                >
                  <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
                    <span
                      className={cn(
                        'w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center shrink-0 border font-mono transition-colors',
                        isExpanded
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-primary/10 text-primary border-primary/20'
                      )}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                        {isVi ? step.titleVi : step.titleEn}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1 sm:line-clamp-none">
                        {isVi ? step.descVi : step.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div
                      className={cn(
                        'w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground transition-all duration-200',
                        isExpanded ? 'bg-primary/10 text-primary' : 'bg-muted/60'
                      )}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Accordion Content Body (Sổ thẳng xuống) */}
                {isExpanded && (
                  <div className="p-5 sm:p-7 space-y-6 animate-fade-in bg-card">
                    {isEditing ? (
                      /* Inline Step Edit Form */
                      <div className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border/80">
                          <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                            <Edit3 className="w-4 h-4 text-primary" />
                            <span>{isVi ? `Chỉnh sửa bước ${step.stepNumber}` : `Edit Step ${step.stepNumber}`}</span>
                          </h4>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingStep(null)}
                              className="btn-secondary text-xs"
                            >
                              {isVi ? 'Hủy' : 'Cancel'}
                            </button>
                            <button
                              type="button"
                              onClick={handleSaveStep}
                              className="btn-primary text-xs"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>{isVi ? 'Lưu' : 'Save'}</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="form-label">{isVi ? 'Tiêu đề bước (Tiếng Việt)' : 'Step Title (VI)'}</label>
                          <input
                            type="text"
                            value={editingStep.titleVi}
                            onChange={e => setEditingStep({ ...editingStep, titleVi: e.target.value })}
                            className="form-input text-xs sm:text-sm"
                          />
                        </div>

                        <div>
                          <label className="form-label">{isVi ? 'Tiêu đề bước (Tiếng Anh)' : 'Step Title (EN)'}</label>
                          <input
                            type="text"
                            value={editingStep.titleEn}
                            onChange={e => setEditingStep({ ...editingStep, titleEn: e.target.value })}
                            className="form-input text-xs sm:text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="form-label">{isVi ? 'Mô tả ngắn gọn (VI)' : 'Short Description (VI)'}</label>
                            <input
                              type="text"
                              value={editingStep.descVi}
                              onChange={e => setEditingStep({ ...editingStep, descVi: e.target.value })}
                              className="form-input text-xs sm:text-sm"
                            />
                          </div>
                          <div>
                            <label className="form-label">{isVi ? 'Short Description (EN)' : 'Short Description (EN)'}</label>
                            <input
                              type="text"
                              value={editingStep.descEn}
                              onChange={e => setEditingStep({ ...editingStep, descEn: e.target.value })}
                              className="form-input text-xs sm:text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="form-label">
                            {isVi ? 'Kịch bản thực hành & hướng dẫn chi tiết (Terminal / Config) (VI)' : 'Commands & Instructions (VI)'}
                          </label>
                          <textarea
                            rows={7}
                            value={editingStep.contentVi}
                            onChange={e => setEditingStep({ ...editingStep, contentVi: e.target.value })}
                            className="form-textarea font-mono text-xs leading-relaxed"
                          />
                        </div>

                        <div>
                          <label className="form-label">
                            {isVi ? 'Kịch bản & Lệnh (Tiếng Anh - EN)' : 'Commands & Instructions (EN)'}
                          </label>
                          <textarea
                            rows={7}
                            value={editingStep.contentEn}
                            onChange={e => setEditingStep({ ...editingStep, contentEn: e.target.value })}
                            className="form-textarea font-mono text-xs leading-relaxed"
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setEditingStep(null)}
                            className="btn-secondary text-xs"
                          >
                            {isVi ? 'Hủy' : 'Cancel'}
                          </button>
                          <button
                            type="button"
                            onClick={handleSaveStep}
                            className="btn-primary text-xs"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Lưu bước' : 'Save Step'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Step Detail Content */
                      <div className="space-y-6">
                        {/* Short Description Quote */}
                        <div className="p-3.5 rounded-xl bg-muted/30 border border-border/50 text-xs sm:text-sm text-foreground/80 leading-relaxed">
                          {isVi ? step.descVi : step.descEn}
                        </div>

                        {/* ── LAB INSTRUCTIONS & SCRIPT (Rich Markdown with Inline Figures) ── */}
                        <div className="space-y-3">
                          <h5 className="text-xs uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                            <Terminal className="w-3.5 h-3.5 text-primary" />
                            <span>{isVi ? 'Kịch bản thực hành & hướng dẫn chi tiết:' : 'Lab Script & Execution Steps:'}</span>
                          </h5>
                          <div className="p-5 rounded-2xl bg-muted/20 border border-border/70 overflow-hidden">
                            <RenderRichContent
                              content={isVi ? stepContentVi : stepContentEn}
                              isVi={isVi}
                              onImageClick={openLightbox}
                            />
                          </div>
                        </div>

                        {/* AWS Verification Badge */}
                        <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-900 dark:text-emerald-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="font-medium">
                            {isVi
                              ? 'Bước lab này đã được kiểm tra trên AWS Management Console và AWS CLI thành công với đầy đủ hình ảnh nghiệm thu.'
                              : 'This lab step has been validated successfully on AWS Console and AWS CLI with complete verification evidence.'}
                          </span>
                        </div>

                        {/* Action buttons inside step */}
                        <div className="pt-2 flex items-center justify-end border-t border-border/60">
                          <button
                            type="button"
                            onClick={() => toggleStep(step.id)}
                            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 py-1 px-2.5 rounded-lg hover:bg-muted transition-colors"
                          >
                            <span>{isVi ? 'Thu gọn bước này' : 'Collapse'}</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── INTERACTIVE LIGHTBOX MODAL WITH ZOOM & PAN ─────────────────── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6 select-none animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Control Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between pb-3 z-10"
            onClick={e => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm font-semibold text-white/95 truncate max-w-md">
              {isVi ? lightboxImage.captionVi : lightboxImage.captionEn}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.25))}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Zoom Out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-white/80 min-w-[50px] text-center font-bold">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomLevel(prev => Math.min(3.5, prev + 0.25))}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Zoom In (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => { setZoomLevel(1); setPan({ x: 0, y: 0 }); }}
                className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
                title="Reset 1:1"
              >
                1:1
              </button>
              {lightboxImage.url.includes('system-overview') && (
                <a
                  href="/files/aws-architecture.drawio"
                  download="aws-architecture.drawio"
                  className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-xs font-semibold text-primary-foreground flex items-center gap-1.5 transition-colors shadow-sm ml-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>draw.io</span>
                </a>
              )}
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-xl bg-white/10 hover:bg-red-500/80 text-white transition-colors ml-2"
                title="Close (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Image Display Area with Pan & Drag */}
          <div
            className="relative max-w-5xl max-h-[75vh] w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
            onClick={e => e.stopPropagation()}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onWheel={handleWheel}
          >
            <img
              src={lightboxImage.url}
              alt={isVi ? lightboxImage.captionVi : lightboxImage.captionEn}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                transition: isDragging ? 'none' : 'transform 0.15s ease-out'
              }}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl pointer-events-none select-none"
              draggable={false}
            />
          </div>

          {/* Bottom Caption Pill */}
          <div
            className="mt-3 px-5 py-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white/95 text-center max-w-2xl leading-relaxed shadow-lg"
            onClick={e => e.stopPropagation()}
          >
            {isVi ? lightboxImage.captionVi : lightboxImage.captionEn}
          </div>
        </div>
      )}
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
