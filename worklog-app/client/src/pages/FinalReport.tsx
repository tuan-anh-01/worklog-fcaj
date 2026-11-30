import { useState, useEffect, useRef } from 'react'
import { Printer } from 'lucide-react'
import { weekApi } from '@/services/api'
import { useAppStore } from '@/store'
import { useFcajReportStore } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'
import {
  getEffectiveName,
  getEffectiveLocation,
  getEffectiveRole,
  getEffectiveValue,
} from './EventsParticipated'
import type { Week } from '@/types'
import { formatDate } from '@/utils/date.utils'

type Language = 'EN' | 'VI' | 'BOTH'

export default function FinalReport() {
  const { profile } = useAppStore()
  const { proposal, blogs, events, workshop, selfEvaluation, feedback } = useFcajReportStore()
  const { t, language } = useTranslation()
  const [weeks, setWeeks] = useState<Week[]>([])
  const [loading, setLoading] = useState(true)
  const [lang, setLang] = useState<Language>('BOTH')
  
  const reportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    weekApi.getAll()
      .then(data => {
        const safeData = Array.isArray(data) ? data : []
        setWeeks(safeData.filter(w => w.status === 'COMPLETED' || w.status === 'IN_PROGRESS'))
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const handlePrint = () => {
    window.print()
  }

  if (loading) return <div className="space-y-4 animate-pulse"><div className="h-40 bg-muted rounded-xl" /><div className="h-96 bg-muted rounded-xl" /></div>

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between print:hidden">
        <div className="page-header mb-0">
          <h1 className="page-title">{t.report.title}</h1>
          <p className="page-subtitle">{t.report.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-muted/50 p-1 rounded-lg border border-border">
            <button onClick={() => setLang('EN')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${lang === 'EN' ? 'bg-white shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>EN</button>
            <button onClick={() => setLang('VI')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${lang === 'VI' ? 'bg-white shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>VI</button>
            <button onClick={() => setLang('BOTH')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${lang === 'BOTH' ? 'bg-white shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{t.report.bilingual}</button>
          </div>
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90">
            <Printer className="w-4 h-4" /> {t.report.printPdf}
          </button>
        </div>
      </div>

      {/* Report Preview */}
      <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden print:shadow-none print:border-none print:bg-transparent">
        <div ref={reportRef} className="p-8 sm:p-12 max-w-4xl mx-auto print:p-0">
          
          {/* Cover Page Area */}
          <div className="text-center pb-12 border-b-2 border-border mb-12">
            <h1 className="text-3xl font-bold text-foreground uppercase tracking-wider mb-2">
              Internship Worklog Report
            </h1>
            <h2 className="text-xl text-muted-foreground mb-12">
              Báo Cáo Nhật Ký Thực Tập
            </h2>
            
            <div className="grid grid-cols-2 gap-y-6 text-left max-w-2xl mx-auto bg-muted/20 p-6 rounded-xl border border-border/50">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Student Name / Sinh viên</p>
                <p className="text-base font-medium text-foreground">{profile?.fullName || '---'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Student ID / MSSV</p>
                <p className="text-base font-medium text-foreground">{profile?.studentId || '---'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">University / Trường</p>
                <p className="text-base font-medium text-foreground">{profile?.university || '---'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Major / Chuyên ngành</p>
                <p className="text-base font-medium text-foreground">{profile?.major || '---'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground uppercase font-semibold">Company / Công ty thực tập</p>
                <p className="text-base font-medium text-foreground">{profile?.company || '---'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground uppercase font-semibold">Position / Vị trí</p>
                <p className="text-base font-medium text-foreground">{profile?.position || '---'}</p>
              </div>
              <div className="col-span-2 flex gap-8">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Start Date</p>
                  <p className="text-base font-medium text-foreground">{profile?.internshipStartDate ? formatDate(profile.internshipStartDate) : '---'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">End Date</p>
                  <p className="text-base font-medium text-foreground">{profile?.internshipEndDate ? formatDate(profile.internshipEndDate) : '---'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Summaries */}
          <div className="space-y-12">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">{lang === 'EN' ? '1. Weekly Summaries' : '1. Tổng Kết Hàng Tuần'}</h3>
            
            {weeks.length === 0 ? (
              <p className="text-center text-muted-foreground italic py-8">No completed weeks to report yet.</p>
            ) : (
              weeks.map((week) => (
                <div key={week.id} className="break-inside-avoid">
                  <div className="flex items-end justify-between border-b border-border/50 pb-2 mb-4">
                    <h4 className="text-lg font-bold text-foreground">Week {week.weekNumber}</h4>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(week.startDate, 'MMM dd')} – {formatDate(week.endDate, 'MMM dd, yyyy')} ({week.totalHours} hrs)
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-6">
                    {(lang === 'EN' || lang === 'BOTH') && (
                      <div className="text-sm text-foreground leading-relaxed text-justify">
                        <span className="font-semibold block mb-1 text-primary">{language === 'vi' ? 'Tiếng Anh:' : 'English:'}</span>
                        {week.summaryEnglish || <span className="italic text-muted-foreground">{language === 'vi' ? 'Chưa có tổng kết tiếng Anh cho tuần này.' : 'No English summary provided for this week.'}</span>}
                      </div>
                    )}
                    
                    {(lang === 'VI' || lang === 'BOTH') && (
                      <div className="text-sm text-foreground leading-relaxed text-justify">
                        <span className="font-semibold block mb-1 text-secondary">{language === 'vi' ? 'Tiếng Việt:' : 'Vietnamese:'}</span>
                        {week.summaryVietnamese || <span className="italic text-muted-foreground">{language === 'vi' ? 'Chưa có tổng kết tiếng Việt cho tuần này.' : 'No Vietnamese summary provided for this week.'}</span>}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          
          {/* Section 2: Proposal */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '2. Project Proposal' : '2. Bản Đề Xuất Dự Án'}
            </h3>
            <div className="bg-muted/10 p-5 rounded-xl border border-border/60 space-y-3 text-sm">
              <h4 className="font-bold text-base text-foreground">
                {lang === 'EN' ? proposal.titleEn : proposal.titleVi}
              </h4>
              <p className="text-primary font-medium text-xs">
                {lang === 'EN' ? proposal.subtitleEn : proposal.subtitleVi}
              </p>
              <p className="text-foreground/90 leading-relaxed text-justify whitespace-pre-line">
                {lang === 'EN' ? proposal.execSummaryEn : proposal.execSummaryVi}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-lg bg-muted/30 border border-border/40 space-y-1">
                  <span className="font-bold text-foreground block">
                    {lang === 'EN' ? 'Problem Statement:' : 'Vấn đề thực tế:'}
                  </span>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {lang === 'EN' ? proposal.problemEn : proposal.problemVi}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-border/40 space-y-1">
                  <span className="font-bold text-foreground block">
                    {lang === 'EN' ? 'Proposed Solution:' : 'Giải pháp công nghệ:'}
                  </span>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {lang === 'EN' ? proposal.solutionEn : proposal.solutionVi}
                  </p>
                </div>
              </div>
              {proposal.awsServices && proposal.awsServices.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-bold text-muted-foreground block mb-1.5">
                    {lang === 'EN' ? 'AWS Services Utilized:' : 'Dịch vụ AWS sử dụng:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proposal.awsServices.map((svc, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-[11px] font-medium">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Blogs Posted */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '3. Technical Blogs' : '3. Các Bài Viết Kỹ Thuật'}
            </h3>
            <div className="space-y-3">
              {blogs.map((b, i) => (
                <div key={b.id} className="p-4 rounded-xl bg-muted/10 border border-border/60 text-sm">
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="font-bold text-foreground">
                      {lang === 'EN' ? b.titleEn : b.titleVi}
                    </h5>
                    <span className="text-xs text-muted-foreground">{b.date}</span>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {lang === 'EN' ? b.summaryEn : b.summaryVi}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Events Participated */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '4. Events Participated' : '4. Các Sự Kiện Đã Tham Gia'}
            </h3>
            <div className="space-y-3">
              {events.map((e) => (
                <div key={e.id} className="p-4 rounded-xl bg-muted/10 border border-border/60 text-sm space-y-1.5">
                  <div className="flex justify-between items-baseline">
                    <h5 className="font-bold text-foreground">{getEffectiveName(e, lang !== 'EN')}</h5>
                    <span className="text-xs text-muted-foreground">{e.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {getEffectiveLocation(e, lang !== 'EN')} • {getEffectiveRole(e, lang !== 'EN')}
                  </p>
                  <p className="text-xs text-foreground/85 leading-relaxed pt-1 whitespace-pre-line">
                    {getEffectiveValue(e, lang !== 'EN')}
                  </p>
                  {/* Event Images in Report */}
                  {e.images && e.images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                      {e.images.map((img, i) => (
                        <div key={i} className="rounded-lg overflow-hidden border border-border/80 aspect-video bg-muted/20">
                          <img
                            src={img}
                            alt={`${e.nameVi} - ${i + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Workshop */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '5. Hands-on Workshop' : '5. Bài Thực Hành Workshop'}
            </h3>
            <div className="p-5 rounded-xl bg-muted/10 border border-border/60 text-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="font-bold text-base text-foreground">
                  {lang === 'EN' ? workshop.titleEn : workshop.titleVi}
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {workshop.liveUrl && (
                    <span className="text-xs font-mono font-semibold text-primary px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 w-fit">
                      Live App: {workshop.liveUrl}
                    </span>
                  )}
                  {workshop.demoVideoUrl && (
                    <span className="text-xs font-mono font-semibold text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 w-fit">
                      Video Demo (4:57): {workshop.demoVideoUrl}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs text-foreground/85 leading-relaxed text-justify">
                {lang === 'EN' ? workshop.overviewEn : workshop.overviewVi}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {workshop.steps.map(s => (
                  <div key={s.id} className="text-xs p-2.5 rounded-lg bg-muted/30 border border-border/40">
                    <span className="font-bold text-primary mr-1">{s.stepNumber}</span>
                    <span className="font-medium text-foreground">{lang === 'EN' ? s.titleEn : s.titleVi}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 6: Self-Assessment */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '6. Self-Assessment' : '6. Tự Đánh Giá Kết Quả Thực Tập'}
            </h3>
            <p className="text-xs text-foreground/80 leading-relaxed text-justify">
              {lang === 'EN' ? selfEvaluation.introEn : selfEvaluation.introVi}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-border">
                <thead className="bg-muted/60 font-bold border-b border-border">
                  <tr>
                    <th className="p-2 text-center w-8">#</th>
                    <th className="p-2">{lang === 'EN' ? 'Criteria' : 'Tiêu chí'}</th>
                    <th className="p-2 text-center w-16">{lang === 'EN' ? 'Rating' : 'Đánh giá'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {selfEvaluation.criteria.map(c => (
                    <tr key={c.stt}>
                      <td className="p-2 text-center text-muted-foreground">{c.stt}</td>
                      <td className="p-2 font-medium">{lang === 'EN' ? c.criteriaEn : c.criteriaVi}</td>
                      <td className="p-2 text-center font-bold text-primary uppercase">
                        {c.rating === 'good' ? (lang === 'EN' ? 'Good' : 'Tốt') : c.rating === 'fair' ? (lang === 'EN' ? 'Fair' : 'Khá') : (lang === 'EN' ? 'Average' : 'TB')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 7: Feedback */}
          <div className="space-y-4 mt-12 pt-8 border-t border-border break-inside-avoid">
            <h3 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
              {lang === 'EN' ? '7. Sharing & Feedback' : '7. Chia Sẻ & Góp Ý'}
            </h3>
            <div className="p-4 rounded-xl bg-muted/10 border border-border/60 text-xs space-y-2 leading-relaxed">
              <p><strong>{lang === 'EN' ? 'Environment & Culture:' : 'Môi trường & Văn hóa:'}</strong> {lang === 'EN' ? feedback.workingEnvEn : feedback.workingEnvVi}</p>
              <p><strong>{lang === 'EN' ? 'Mentor Support:' : 'Hỗ trợ từ Mentor:'}</strong> {lang === 'EN' ? feedback.mentorSupportEn : feedback.mentorSupportVi}</p>
              <p><strong>{lang === 'EN' ? 'Key Satisfaction:' : 'Hài lòng nhất:'}</strong> {lang === 'EN' ? feedback.mostSatisfiedEn : feedback.mostSatisfiedVi}</p>
            </div>
          </div>

          {/* Signatures */}
          <div className="mt-24 pt-12 flex justify-between px-12 break-inside-avoid">
            <div className="text-center">
              <p className="font-bold text-foreground mb-16">{lang === 'EN' ? 'Intern' : 'Sinh viên thực tập'}</p>
              <p className="text-sm font-medium">{profile?.fullName || '...........................................'}</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground mb-16">{lang === 'EN' ? 'Mentor / Supervisor' : 'Người hướng dẫn (Mentor)'}</p>
              <p className="text-sm font-medium">...........................................</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          @page { margin: 20mm; size: A4 portrait; }
          body { background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .sidebar, header, .print\\:hidden { display: none !important; }
          .main-content { margin: 0 !important; padding: 0 !important; width: 100% !important; overflow: visible !important; }
          .page-content { padding: 0 !important; overflow: visible !important; }
        }
      `}</style>
    </div>
  )
}
