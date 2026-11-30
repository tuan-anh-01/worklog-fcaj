import { useState } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'
import { MessageSquare, HeartHandshake, HelpCircle, Lightbulb, Edit3, Save, RotateCcw } from 'lucide-react'
import { useFcajReportStore } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'

export default function Feedback() {
  const { feedback, updateFeedback, resetToTemplate } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({ ...feedback })

  const handleSave = () => {
    updateFeedback(formData)
    setIsEditing(false)
  }

  const sections = [
    {
      num: 1,
      titleVi: '1. Môi trường làm việc',
      titleEn: '1. Working Environment',
      valVi: isEditing ? formData.workingEnvVi : feedback.workingEnvVi,
      valEn: isEditing ? formData.workingEnvEn : feedback.workingEnvEn,
      field: 'workingEnv',
    },
    {
      num: 2,
      titleVi: '2. Sự hỗ trợ của Mentor / Team Admin',
      titleEn: '2. Support from Mentor / Team Admin',
      valVi: isEditing ? formData.mentorSupportVi : feedback.mentorSupportVi,
      valEn: isEditing ? formData.mentorSupportEn : feedback.mentorSupportEn,
      field: 'mentorSupport',
    },
    {
      num: 3,
      titleVi: '3. Sự phù hợp giữa công việc và chuyên ngành học',
      titleEn: '3. Alignment with Academic Major',
      valVi: isEditing ? formData.suitabilityVi : feedback.suitabilityVi,
      valEn: isEditing ? formData.suitabilityEn : feedback.suitabilityEn,
      field: 'suitability',
    },
    {
      num: 4,
      titleVi: '4. Cơ hội học hỏi & phát triển kỹ năng',
      titleEn: '4. Learning & Skill Development Opportunities',
      valVi: isEditing ? formData.skillGrowthVi : feedback.skillGrowthVi,
      valEn: isEditing ? formData.skillGrowthEn : feedback.skillGrowthEn,
      field: 'skillGrowth',
    },
    {
      num: 5,
      titleVi: '5. Văn hóa & tinh thần đồng đội',
      titleEn: '5. Culture & Team Spirit',
      valVi: isEditing ? formData.cultureVi : feedback.cultureVi,
      valEn: isEditing ? formData.cultureEn : feedback.cultureEn,
      field: 'culture',
    },
    {
      num: 6,
      titleVi: '6. Chính sách / phúc lợi cho thực tập sinh',
      titleEn: '6. Benefits & Policies for Interns',
      valVi: isEditing ? formData.benefitsVi : feedback.benefitsVi,
      valEn: isEditing ? formData.benefitsEn : feedback.benefitsEn,
      field: 'benefits',
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="7"
        title={isVi ? '7. Chia Sẻ & Góp Ý' : '7. Sharing & Feedback'}
        subtitle={
          isVi
            ? 'Ý kiến đóng góp cá nhân về trải nghiệm trong suốt kỳ thực tập First Cloud AI Journey.'
            : 'Personal feedback and suggestions regarding the First Cloud AI Journey internship experience.'
        }
      />

      {/* 6 Core Aspects */}
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
          <HeartHandshake className="w-5 h-5 text-primary" />
          {isVi ? 'Đánh Giá Chung Các Hạng Mục' : 'Overall Evaluation Categories'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map(s => (
            <div key={s.num} className="space-y-2 p-4 rounded-xl bg-muted/20 border border-border/50">
              <h4 className="text-sm font-bold text-foreground">
                {isVi ? s.titleVi : s.titleEn}
              </h4>
              {isEditing ? (
                <textarea
                  rows={3}
                  value={isVi ? (formData as any)[`${s.field}Vi`] : (formData as any)[`${s.field}En`]}
                  onChange={e => {
                    const key = isVi ? `${s.field}Vi` : `${s.field}En`
                    setFormData({ ...formData, [key]: e.target.value })
                  }}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
                />
              ) : (
                <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                  {isVi ? s.valVi : s.valEn}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Additional Questions */}
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
        <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
          <HelpCircle className="w-5 h-5 text-amber-500" />
          {isVi ? 'Một Số Câu Hỏi Khảo Sát Thêm' : 'Additional Survey Questions'}
        </h3>

        <div className="space-y-4 text-sm">
          <div className="space-y-1.5">
            <label className="font-semibold text-foreground block">
              {isVi ? '• Điều bạn hài lòng nhất trong thời gian thực tập?' : '• What were you most satisfied with during the internship?'}
            </label>
            {isEditing ? (
              <textarea
                rows={2}
                value={isVi ? formData.mostSatisfiedVi : formData.mostSatisfiedEn}
                onChange={e => {
                  if (isVi) setFormData({ ...formData, mostSatisfiedVi: e.target.value })
                  else setFormData({ ...formData, mostSatisfiedEn: e.target.value })
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            ) : (
              <p className="p-3 rounded-lg bg-muted/30 border border-border/40 text-foreground/85">
                {isVi ? feedback.mostSatisfiedVi : feedback.mostSatisfiedEn}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-foreground block">
              {isVi ? '• Bài học và giá trị tâm đắc nhất bạn tích lũy được?' : '• Most valuable lessons and key takeaways gained?'}
            </label>
            {isEditing ? (
              <textarea
                rows={2}
                value={isVi ? formData.needImprovementVi : formData.needImprovementEn}
                onChange={e => {
                  if (isVi) setFormData({ ...formData, needImprovementVi: e.target.value })
                  else setFormData({ ...formData, needImprovementEn: e.target.value })
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            ) : (
              <p className="p-3 rounded-lg bg-muted/30 border border-border/40 text-foreground/85">
                {isVi ? feedback.needImprovementVi : feedback.needImprovementEn}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-foreground block">
              {isVi ? '• Nếu giới thiệu cho bạn bè, bạn có khuyên họ thực tập ở đây không? Vì sao?' : '• Would you recommend this program to your peers? Why?'}
            </label>
            {isEditing ? (
              <textarea
                rows={2}
                value={isVi ? formData.recommendVi : formData.recommendEn}
                onChange={e => {
                  if (isVi) setFormData({ ...formData, recommendVi: e.target.value })
                  else setFormData({ ...formData, recommendEn: e.target.value })
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            ) : (
              <p className="p-3 rounded-lg bg-muted/30 border border-border/40 text-foreground/85">
                {isVi ? feedback.recommendVi : feedback.recommendEn}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Proposals & Wishes */}
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
          <Lightbulb className="w-5 h-5 text-primary" />
          {isVi ? 'Đề Xuất & Nguyện Vọng Tương Lai' : 'Proposals & Future Aspirations'}
        </h3>

        {isEditing ? (
          <textarea
            rows={6}
            value={isVi ? formData.suggestionsVi : formData.suggestionsEn}
            onChange={e => {
              if (isVi) setFormData({ ...formData, suggestionsVi: e.target.value })
              else setFormData({ ...formData, suggestionsEn: e.target.value })
            }}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
          />
        ) : (
          <p className="p-4 rounded-xl bg-muted/30 border border-border/50 text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
            {isVi ? feedback.suggestionsVi : feedback.suggestionsEn}
          </p>
        )}
      </div>
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
