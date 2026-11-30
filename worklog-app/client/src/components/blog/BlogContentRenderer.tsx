import React from 'react'
import {
  Sparkles,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Calculator,
  Terminal,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  Flame,
  Info,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface BlogContentRendererProps {
  content: string
  isVi: boolean
}

// Key terms that should be rendered with inline code tags
const TECH_TERMS = [
  'Dead Letter Queue',
  'DLQ',
  'Event Source Mapping',
  'ESM',
  'ApproximateReceiveCount',
  'ReceiveCount',
  'maxReceiveCount',
  'ApproximateAgeOfOldestMessage',
  'ApproximateNumberOfMessagesNotVisible',
  'ConcurrentExecutions',
  'Throttles',
  'ReportBatchItemFailures',
  'orders-queue',
  'orders-dlq',
  'process-order',
  'reserved concurrency',
  'maximum concurrency',
  'visibility timeout',
  'function timeout',
  'at-least-once delivery',
  'Gateway VPC Endpoint',
  'Interface VPC Endpoint',
  'PrivateLink',
  'VPC Flow Logs',
  'NatGateway-Hours',
  'NatGateway-Bytes',
  'BytesOutToDestination',
  'BytesInFromDestination',
  'TargetConnectionErrorCount',
  'HTTPCode_ELB_502_Count',
  'HTTPCode_Target_5XX_Count',
  'keepAliveTimeout',
  'headersTimeout',
  'deregistration delay',
  'idle timeout',
  '502 Bad Gateway',
  'TCP FIN/RST',
  '0.0.0.0/0',
  'ip-ranges.json',
  'us-east-1',
  'ap-southeast-1',
]

// Golden punchline quotes that deserve prominent callouts
const GOLDEN_QUOTES = [
  'Thứ đẩy message vào DLQ có thể là cấu hình concurrency, không phải business logic.',
  'What pushes messages into the DLQ is often concurrency configuration, not business logic.',
  'Resource gây ra chi phí có thể khác với resource mà ứng dụng đang trực tiếp sử dụng.',
  'Resources driving costs can be entirely separate from the resources an application directly consumes.',
  'Một route table thiếu một dòng có thể trở thành một khoản chi phí cố định hàng tháng.',
  'A single missing line in a route table can easily become a permanent four-figure monthly expense.',
  'Request không hề tới được ứng dụng, nên log ứng dụng không có gì.',
  'The request never reaches the application layer, which is why application logs show absolutely nothing.',
  'Một giá trị timeout mặc định có thể trở thành nguồn lỗi ngẫu nhiên khó debug nhất hệ thống.',
  'A default framework timeout can easily become the most elusive random error source in the entire system.',
  'Một tham số cấu hình sai có thể biến DLQ thành "thùng rác" của những message hoàn toàn hợp lệ.',
  'A misconfigured parameter can turn the DLQ into a graveyard for perfectly valid messages.',
  'A misconfigured parameter can turn the DLQ into a "graveyard" for perfectly valid messages.',
]

// Helper: Highlight inline technical terms and backticks in a text string
function renderHighlightedText(text: string): React.ReactNode {
  // If text has markdown backticks `code`
  const backtickParts = text.split(/(`[^`]+`)/g)
  return backtickParts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-primary/10 text-primary font-mono text-[12px] font-semibold border border-primary/20"
        >
          {part.slice(1, -1)}
        </code>
      )
    }

    // Split by known technical terms
    const regex = new RegExp(`\\b(${TECH_TERMS.map(t => t.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})\\b`, 'g')
    const subParts = part.split(regex)

    return (
      <span key={idx}>
        {subParts.map((sub, sIdx) => {
          if (TECH_TERMS.includes(sub)) {
            return (
              <code
                key={sIdx}
                className="px-1.5 py-0.5 mx-0.5 rounded-md bg-muted text-primary font-mono text-[11px] font-semibold border border-border/70"
              >
                {sub}
              </code>
            )
          }
          return sub
        })}
      </span>
    )
  })
}

export default function BlogContentRenderer({ content, isVi }: BlogContentRendererProps) {
  if (!content) return null

  // Normalize text: ensure numbered section headers, references, and cases are cleanly separated
  const normalized = content
    .replace(/(?:\r?\n|^)(\d+\.\s+[A-ZÀ-Ỹ0-9\s:?,+–—'"’‘/&()!-]{5,})(?:\r?\n|$)/g, '\n\n$1\n\n')
    .replace(/(?:\r?\n|^)(Tài liệu AWS tham khảo|Reference AWS Documentation):?(?:\r?\n|$)/gi, '\n\n$1\n\n')
    .replace(/(?:\r?\n|^)([•*-]?\s*Trường hợp \d+|[•*-]?\s*Case \d+)/g, '\n\n$1')

  // Split raw text into paragraphs separated by double newlines
  const rawParagraphs = normalized
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean)

  const elements: React.ReactNode[] = []

  rawParagraphs.forEach((para, pIdx) => {
    // ── 1. Check for Major Section Header (e.g. "1. MESSAGE VÀO DLQ...", "2. ĐỪNG CHỈ NHÌN VÀO...", "2. DON'T JUST LOOK AT...")
    const sectionMatch = para.match(/^(\d+)\.\s+([A-ZÀ-Ỹ0-9\s:?,+–—'"’‘/&()!-]+)$/i)
    if (sectionMatch) {
      const secNum = sectionMatch[1]
      const secTitle = sectionMatch[2]

      elements.push(
        <div
          key={`sec-${pIdx}`}
          className="pt-6 sm:pt-8 pb-2 first:pt-0"
        >
          <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-muted/40 border border-border/70 shadow-2xs">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-white font-black text-sm flex items-center justify-center shadow-xs shrink-0 tracking-tight">
              0{secNum}
            </span>
            <h3 className="text-sm sm:text-base md:text-lg font-black text-foreground tracking-tight leading-snug">
              {secTitle}
            </h3>
          </div>
        </div>
      )
      return
    }

    // ── 2. Check for References Section Header
    if (
      para.toLowerCase().startsWith('tài liệu aws tham khảo') ||
      para.toLowerCase().startsWith('reference aws documentation')
    ) {
      const refLines = para.split('\n').filter(l => l.trim())
      const titleLine = refLines[0]
      const links = refLines.slice(1).map(l => {
        const linkMatch = l.match(/^[•*-]?\s*(.*?):\s*(https?:\/\/[^\s]+)$/) || l.match(/^[•*-]?\s*\[(.*?)\]\((https?:\/\/[^\s]+)\)$/)
        if (linkMatch) {
          return { title: linkMatch[1].trim(), url: linkMatch[2].trim() }
        }
        const bareUrlMatch = l.match(/(https?:\/\/[^\s]+)/)
        if (bareUrlMatch) {
          return { title: l.replace(bareUrlMatch[1], '').replace(/^[•*-:]\s*/, '').trim() || bareUrlMatch[1], url: bareUrlMatch[1] }
        }
        return { title: l.replace(/^[•*-]\s*/, '').trim(), url: '' }
      })

      elements.push(
        <div
          key={`ref-${pIdx}`}
          className="mt-8 pt-6 border-t border-border/80 rounded-2xl bg-muted/20 p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-2 text-foreground font-bold text-sm sm:text-base">
            <BookOpen className="w-4 h-4 text-primary" />
            <span>{isVi ? 'Tài Liệu AWS & Liên Kết Kỹ Thuật Tham Khảo' : 'AWS Documentation & Technical References'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {links.map((link, lIdx) => (
              <a
                key={lIdx}
                href={link.url || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 p-3 rounded-xl bg-card border border-border/70 hover:border-primary/40 hover:bg-muted/40 transition-all text-xs group shadow-2xs"
              >
                <ExternalLink className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-foreground/90 group-hover:text-primary transition-colors leading-relaxed line-clamp-2">
                  {link.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      )
      return
    }

    // ── 3. Check for Golden Insight Quotes
    const isGoldenQuote = GOLDEN_QUOTES.some(q => para.includes(q)) || para.startsWith('>')
    if (isGoldenQuote) {
      const cleanQuote = para.replace(/^>\s*/, '').replace(/^"|"$/g, '').trim()
      elements.push(
        <div
          key={`quote-${pIdx}`}
          className="my-5 p-4 sm:p-5 rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 dark:bg-amber-500/15 shadow-xs flex items-start gap-3.5"
        >
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 block">
              {isVi ? 'Bài học kiến trúc then chốt' : 'Core Architectural Takeaway'}
            </span>
            <p className="text-xs sm:text-sm md:text-base font-bold text-foreground leading-relaxed italic">
              "{cleanQuote}"
            </p>
          </div>
        </div>
      )
      return
    }

    // ── 4. Check for Cost Calculation Box (e.g. 20 TB/tháng ≈ 20.480 GB... or 20 TB/month ≈ 20,480 GB...)
    if ((para.includes('TB/tháng') || para.includes('TB/month')) && (para.includes('$') || para.includes('GB'))) {
      elements.push(
        <div
          key={`calc-${pIdx}`}
          className="my-4 p-4 rounded-xl border border-primary/30 bg-primary/5 dark:bg-primary/10 flex items-center gap-3 shadow-2xs"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
              {isVi ? 'Tính toán chi phí thực tế' : 'Calculated Cost Impact'}
            </span>
            <p className="text-xs sm:text-sm font-bold font-mono text-foreground">
              {para}
            </p>
          </div>
        </div>
      )
      return
    }

    // ── 5. Check for Scenarios / Cases (e.g. "Trường hợp 1 – ...", "Case 1 – ...")
    if (para.includes('Trường hợp ') || para.includes('Case ')) {
      const lines = para.split('\n').filter(l => l.trim())
      const titleLine = lines[0]
      const otherLines = lines.slice(1)

      const symptomLine = otherLines.find(l => l.toLowerCase().includes('dấu hiệu') || l.toLowerCase().includes('symptom'))
      const fixLine = otherLines.find(l => l.toLowerCase().includes('cách xử lý') || l.toLowerCase().includes('fix'))

      elements.push(
        <div
          key={`case-${pIdx}`}
          className="my-3.5 p-4 rounded-xl border border-border/80 bg-card/80 hover:border-primary/40 transition-colors space-y-2.5 shadow-2xs"
        >
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[11px] font-extrabold border border-primary/20">
              {titleLine.replace(/^[•*-]?\s*/, '')}
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            {symptomLine && (
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  {renderHighlightedText(symptomLine.replace(/^[•*-]?\s*/, ''))}
                </span>
              </div>
            )}
            {fixLine && (
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="leading-relaxed font-medium">
                  {renderHighlightedText(fixLine.replace(/^[•*-]?\s*/, ''))}
                </span>
              </div>
            )}
            {otherLines
              .filter(l => l !== symptomLine && l !== fixLine)
              .map((line, lIdx) => (
                <div key={lIdx} className="flex items-start gap-2 pl-1 text-foreground/85">
                  <span className="text-primary font-bold mt-1 text-xs">•</span>
                  <span>{renderHighlightedText(line.replace(/^[•*-]?\s*/, ''))}</span>
                </div>
              ))}
          </div>
        </div>
      )
      return
    }

    // ── 6. Check for Bullet Lists
    if (para.includes('\n•') || para.includes('\n-') || para.startsWith('•') || para.startsWith('-')) {
      const lines = para.split('\n').filter(l => l.trim())
      elements.push(
        <div key={`list-${pIdx}`} className="space-y-2 my-3 pl-1">
          {lines.map((line, lIdx) => {
            const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*')
            const cleanLine = line.replace(/^[•*-]\s*/, '').trim()

            if (!isBullet) {
              return (
                <p key={lIdx} className="text-xs sm:text-sm text-foreground/90 font-semibold mb-1">
                  {renderHighlightedText(line)}
                </p>
              )
            }

            return (
              <div
                key={lIdx}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-muted/30 border border-border/50 text-xs sm:text-sm text-foreground/90 leading-relaxed hover:bg-muted/50 transition-colors"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <div className="flex-1 min-w-0">
                  {renderHighlightedText(cleanLine)}
                </div>
              </div>
            )
          })}
        </div>
      )
      return
    }

    // ── 7. Opening Lead Hook Paragraphs
    if (pIdx <= 2) {
      elements.push(
        <p
          key={`lead-${pIdx}`}
          className="text-xs sm:text-sm md:text-[14px] text-foreground/90 leading-relaxed font-normal"
        >
          {renderHighlightedText(para)}
        </p>
      )
      return
    }

    // ── 8. Standard Body Paragraphs
    elements.push(
      <p
        key={`para-${pIdx}`}
        className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-normal"
      >
        {renderHighlightedText(para)}
      </p>
    )
  })

  return <div className="space-y-4 font-sans">{elements}</div>
}
