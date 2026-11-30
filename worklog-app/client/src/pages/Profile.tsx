import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  User, Briefcase, GraduationCap, Camera, Edit3, Save, X,
  Phone, Mail, Calendar, Building, BookOpen,
  ScrollText, Newspaper, Award, Layers, CheckSquare, HeartHandshake,
  ChevronRight, Sparkles, Hash,
} from 'lucide-react'
import { profileApi } from '@/services/api'
import { useAppStore } from '@/store'
import { useTranslation } from '@/i18n/useTranslation'
import { formatDate } from '@/utils/date.utils'
import type { ProfileFormData } from '@/types'
import fcajLogo from '@/assets/fcaj-logo.jpg'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'
import StudentProfileCard from '@/components/profile/StudentProfileCard'
import ReportNavigation from '@/components/ui/ReportNavigation'

export default function Profile() {
  const { profile, updateProfile } = useAppStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(profile?.avatar || '/images/avatar.jpg')

  const { register, handleSubmit, reset } = useForm<ProfileFormData>()

  useEffect(() => {
    reset({
      fullName: profile?.fullName || 'Nguyễn Phạm Tuấn Anh',
      phone: profile?.phone || '0912345678',
      email: profile?.email || 'nguyenphamtuananh2402@gmail.com',
      studentId: profile?.studentId || 'SE196692',
      university: profile?.university || 'FPT University Ho Chi Minh',
      major: profile?.major || 'Information Assurance',
      company: profile?.company || 'Amazon Web Services Viet Nam Company Limited',
      position: profile?.position || 'Workforce Bootcamp - First Cloud AI Journey',
      internshipStartDate: profile?.internshipStartDate || '2026-09-14',
      internshipEndDate: profile?.internshipEndDate || '2026-11-30',
      class: profile?.class || 'SE196692',
    })
    setAvatarPreview(profile?.avatar || '/images/avatar.jpg')
  }, [profile, reset])

  const onSubmit = async (data: ProfileFormData) => {
    setSaving(true)
    try {
      const updated = await profileApi.update(data)
      updateProfile(updated)
      setIsEditing(false)
      toast.success(isVi ? 'Đã lưu thông tin sinh viên thành công ✓' : 'Profile updated successfully ✓')
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async (ev) => {
      const base64 = ev.target?.result as string
      setAvatarPreview(base64)
      try {
        const updated = await profileApi.uploadAvatar(base64)
        updateProfile(updated)
        toast.success(isVi ? 'Đã cập nhật ảnh đại diện ✓' : 'Avatar updated successfully ✓')
      } catch {
        toast.error(isVi ? 'Lỗi tải lên ảnh' : 'Failed to upload avatar')
      }
    }
    reader.readAsDataURL(file)
  }

  const reportSections = [
    {
      to: '/weeks',
      num: '1',
      titleVi: 'Nhật Ký 12 Tuần Thực Tập',
      titleEn: '1. 12-Week Worklog',
      icon: BookOpen,
      descVi: 'Mục tiêu tuần, bảng công việc hàng ngày, thời lượng chi tiết và thành tích đạt được.',
      descEn: 'Weekly goals, daily activity logs, duration, and concrete achievements.',
    },
    {
      to: '/proposal',
      num: '2',
      titleVi: 'Bản Đề Xuất Dự Án',
      titleEn: '2. Project Proposal',
      icon: ScrollText,
      descVi: 'Đề xuất kiến trúc Nutrition E-Commerce Cloud-Native & GenAI Bedrock trên AWS.',
      descEn: 'Proposed Nutrition E-Commerce Cloud-Native & GenAI Bedrock platform architecture on AWS.',
    },
    {
      to: '/blogs',
      num: '3',
      titleVi: 'Các Bài Viết Kỹ Thuật',
      titleEn: '3. Technical Blogs',
      icon: Newspaper,
      descVi: '3 bài viết chuyên sâu chia sẻ công nghệ trên diễn đàn cộng đồng AWS Study Group.',
      descEn: '3 in-depth technical blogs shared with the AWS Study Group community.',
    },
    {
      to: '/events',
      num: '4',
      titleVi: 'Sự Kiện Đã Tham Gia',
      titleEn: '4. Events Participated',
      icon: Award,
      descVi: 'Hội thảo GenAI Modernization Workshop (Bitexco) và AWS Community Day Vietnam.',
      descEn: 'GenAI Modernization Workshop (Bitexco) & AWS Community Day Vietnam.',
    },
    {
      to: '/workshop',
      num: '5',
      titleVi: 'Bài Thực Hành Workshop',
      titleEn: '5. Hands-on Workshop',
      icon: Layers,
      descVi: 'Thực hành bảo mật truy cập Hybrid an toàn đến Amazon S3 qua Gateway VPC Endpoints.',
      descEn: 'Secure Hybrid access to Amazon S3 using Gateway VPC Endpoints hands-on lab.',
    },
    {
      to: '/self-evaluation',
      num: '6',
      titleVi: 'Tự Đánh Giá Kết Quả Thực Tập',
      titleEn: '6. Self-Assessment',
      icon: CheckSquare,
      descVi: 'Bảng đánh giá năng lực, kỷ luật và thái độ làm việc theo 12 tiêu chí chuẩn FCAJ.',
      descEn: 'Performance, discipline, and work ethic assessment across 12 standard FCAJ criteria.',
    },
    {
      to: '/feedback',
      num: '7',
      titleVi: 'Chia Sẻ & Góp Ý',
      titleEn: '7. Sharing & Feedback',
      icon: HeartHandshake,
      descVi: 'Phản hồi về môi trường đào tạo, sự hỗ trợ từ Mentor và định hướng phát triển tương lai.',
      descEn: 'Feedback on mentorship, training environment, and future professional aspirations.',
    },
  ]

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* ── Document Title Header ─────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/70">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-tight uppercase">
              {isVi ? 'Báo Cáo Thực Tập Tốt Nghiệp' : 'Final Internship Report'}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
              {isVi
                ? 'Hồ sơ báo cáo thực tập tốt nghiệp chính thức (OJT Digital Dossier) tại Công ty TNHH Amazon Web Services (AWS) Việt Nam — Học kỳ Fall 2026.'
                : 'Official graduation internship digital report dossier at Amazon Web Services (AWS) Viet Nam — Fall 2026 term.'}
            </p>
          </div>
      </header>

      {/* ── Edit Form (When Customize mode is opened) ─────────────── */}
      {isEditing && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-soft animate-fade-in">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-primary" />
              <span>{isVi ? 'Cập Nhật Hồ Sơ Thực Tập Sinh' : 'Edit Student Profile'}</span>
            </h3>
            <span className="text-xs text-muted-foreground">{isVi ? 'Dữ liệu được lưu vào báo cáo PDF' : 'Synced with PDF export'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">
                {isVi ? 'Họ và tên' : 'Full Name'} <span className="text-destructive">*</span>
              </label>
              <input
                {...register('fullName', { required: true })}
                className="form-input"
                placeholder="Nguyễn Phạm Tuấn Anh"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Lớp / Khóa' : 'Class / Batch'}
              </label>
              <input
                {...register('class')}
                className="form-input"
                placeholder="SE196692"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Số điện thoại' : 'Phone'}
              </label>
              <input
                {...register('phone')}
                className="form-input"
                placeholder="0912345678"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Email liên hệ' : 'Email'}
              </label>
              <input
                {...register('email')}
                className="form-input"
                placeholder="nguyenphamtuananh2402@gmail.com"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Trường Đại học' : 'University'}
              </label>
              <input
                {...register('university')}
                className="form-input"
                placeholder="FPT University Ho Chi Minh"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Chuyên ngành' : 'Major'}
              </label>
              <input
                {...register('major')}
                className="form-input"
                placeholder="Information Assurance"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="form-label">
                {isVi ? 'Doanh nghiệp thực tập' : 'Company'}
              </label>
              <input
                {...register('company')}
                className="form-input"
                placeholder="Amazon Web Services Viet Nam Company Limited"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="form-label">
                {isVi ? 'Vị trí thực tập' : 'Position'}
              </label>
              <input
                {...register('position')}
                className="form-input"
                placeholder="Workforce Bootcamp - First Cloud AI Journey"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Ngày bắt đầu' : 'Start Date'}
              </label>
              <input
                {...register('internshipStartDate')}
                type="date"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">
                {isVi ? 'Ngày kết thúc' : 'End Date'}
              </label>
              <input
                {...register('internshipEndDate')}
                type="date"
                className="form-input"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-border/80">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn-secondary text-xs"
            >
              {isVi ? 'Hủy' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? (isVi ? 'Đang lưu...' : 'Saving...') : (isVi ? 'Lưu hồ sơ' : 'Save Profile')}</span>
            </button>
          </div>
        </form>
      )}

      {/* ── Upgraded Student Information Hero Card (AWS Enterprise Cloud & Modern Design) ── */}
      <StudentProfileCard
        profile={profile}
        avatarPreview={avatarPreview}
        onAvatarChange={handleAvatarChange}
        isVi={isVi}
        onEditClick={() => setIsEditing(true)}
      />

      {/* ── GRADUATION PROJECT SHOWCASE (Tên Đề Tài & Kiến Trúc Trọng Tâm) ── */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-4 bg-primary rounded-full" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-primary" />
              <span>{isVi ? 'Đề Tài Báo Cáo Thực Tập Tốt Nghiệp' : 'Graduation Internship Project'}</span>
            </h3>
          </div>
          <Link
            to="/proposal"
            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>{isVi ? 'Xem toàn văn bản đề xuất dự án' : 'View Full Proposal'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              AWS Cloud-Native • GenAI Bedrock
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              Production-Ready Multi-AZ
            </span>
          </div>
          <h4 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-snug">
            {isVi
              ? 'Nutrition E-Commerce: Nền Tảng Thương Mại Điện Tử Thực Phẩm & Tra Cứu Dinh Dưỡng Thông Minh Tích Hợp GenAI Trên AWS'
              : 'Nutrition E-Commerce: A Cloud-Native Nutrition E-Commerce & GenAI-Powered Dietary Platform on AWS'}
          </h4>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isVi
              ? 'Kiến trúc đám mây Cloud-Native an toàn, tối ưu chi phí với CloudFront, ECS Fargate, RDS PostgreSQL Multi-AZ và Amazon Bedrock (Nova 2 Lite). Dự án chuẩn hóa 152 sản phẩm thực phẩm theo USDA FoodData Central với bộ lọc an toàn dị ứng tuyệt đối (Fail-Closed).'
              : 'Secure, cost-optimized Cloud-Native architecture on AWS with CloudFront, ECS Fargate, Multi-AZ RDS PostgreSQL, and Amazon Bedrock (Nova 2 Lite), standardizing 152 USDA food products with strict Fail-Closed allergen protection.'}
          </p>
        </div>

        {/* 4 Project Highlights Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] uppercase font-bold text-muted-foreground block">{isVi ? 'Catalog Thực Phẩm' : 'Food Catalog'}</span>
            <span className="text-sm font-black text-foreground mt-0.5 block">{isVi ? '152 SP USDA' : '152 USDA items'}</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] uppercase font-bold text-muted-foreground block">{isVi ? 'An Toàn Dị Ứng' : 'Allergen Safety'}</span>
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5 block">Fail-Closed 9+</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] uppercase font-bold text-muted-foreground block">{isVi ? 'Trợ Lý AI Bedrock' : 'Bedrock AI'}</span>
            <span className="text-sm font-black text-primary mt-0.5 block">Zero Hallucination</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] uppercase font-bold text-muted-foreground block">{isVi ? 'FinOps Thực Tế' : 'FinOps Baseline'}</span>
            <span className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5 block">~$7–8/mo Idle</span>
          </div>
        </div>
      </div>

      {/* ── Table of Contents Cards ───────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {isVi ? 'Các Phần Trong Báo Cáo' : 'Report Structure'}
          </h3>
          <span className="text-xs text-primary font-semibold">
            {isVi ? '7 mục chính' : '7 sections'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {reportSections.map((sec) => (
            <Link
              key={sec.to}
              to={sec.to}
              className="flex items-start gap-3.5 p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-soft transition-all duration-200 group"
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200 mt-0.5">
                {sec.num}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                    {isVi ? sec.titleVi : sec.titleEn}
                  </h4>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                  {isVi ? sec.descVi : sec.descEn}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Bottom Report Page Navigation (Prev / Next Buttons) ── */}
      <ReportNavigation />
    </div>
  )
}

