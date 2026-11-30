import React, { useState } from 'react'
import {
  GraduationCap,
  Briefcase,
  Building2,
  Calendar,
  Mail,
  Phone,
  ShieldCheck,
  Hash,
  Sparkles,
  Camera,
  Copy,
  Check,
  ExternalLink,
  Award,
  Layers,
  Clock,
  CheckCircle2,
  Share2,
} from 'lucide-react'
import { toast } from 'sonner'
import { formatDate } from '@/utils/date.utils'
import type { User } from '@/types'

export type StudentProfile = Partial<User> | null

export interface StudentProfileCardProps {
  profile: StudentProfile
  avatarPreview: string | null
  onAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  isVi?: boolean
  onEditClick?: () => void
}

export const StudentProfileCard: React.FC<StudentProfileCardProps> = ({
  profile,
  avatarPreview,
  onAvatarChange,
  isVi = true,
  onEditClick,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  // Copy handler with visual feedback & toast
  const handleCopy = (text: string, label: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    toast.success(isVi ? `Đã sao chép ${label} vào bộ nhớ tạm ✓` : `Copied ${label} to clipboard ✓`)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  // Normalized Profile Data with safe fallbacks (Strip diacritics in English mode)
  const stripVietnameseAccents = (str: string) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')

  const rawFullName = profile?.fullName || 'Nguyễn Phạm Tuấn Anh'
  const fullName = isVi ? rawFullName : stripVietnameseAccents(rawFullName)
  const studentId = profile?.studentId || profile?.class || 'SE196692'
  const className = profile?.class || 'SE196692'
  const university = isVi ? (profile?.university || 'Đại học FPT TP. Hồ Chí Minh') : 'FPT University Ho Chi Minh'
  const major = isVi ? (profile?.major || 'An toàn thông tin') : 'Information Assurance'
  const company = profile?.company || 'Amazon Web Services Viet Nam Company Limited'
  const position = profile?.position || 'Workforce Bootcamp - First Cloud AI Journey'
  const mentorName = isVi ? 'Lữ Hoàn Thiện' : 'Lu Hoan Thien'
  const mentorRole = 'Senior Solutions Architect / Mentor @ AWS'
  const email = profile?.email || 'nguyenphamtuananh2402@gmail.com'
  const phone = profile?.phone || '0912345678'
  const github = 'github.com/tuan-anh-01'
  const githubUrl = 'https://github.com/tuan-anh-01'
  const linkedin = isVi ? 'linkedin.com/in/anh-tuấn-a32b17383' : 'linkedin.com/in/anh-tuan-a32b17383'
  const linkedinUrl = 'https://www.linkedin.com/in/anh-tu%E1%BA%A5n-a32b17383/'

  // Internship 12-week calculations
  const totalWeeks = 12
  const currentWeek = 11 // Tuần 11/12 (Giai đoạn hoàn thiện báo cáo và nghiệm thu)
  const progressPercent = Math.round((currentWeek / totalWeeks) * 100)

  return (
    <section
      aria-label={isVi ? 'Hồ sơ sinh viên thực tập' : 'Student Internship Profile'}
      className="fcaj-profile-card group relative w-full overflow-hidden rounded-3xl bg-card border border-border/70 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:shadow-xl dark:shadow-none"
      style={
        {
          '--fcaj-aws-orange': '#FF9900',
          '--fcaj-aws-orange-dark': '#EC7211',
          '--fcaj-aws-navy': '#232F3E',
          '--fcaj-aws-squid': '#131921',
          '--fcaj-teal': '#0EA5E9',
          '--fcaj-card-bg': 'var(--card)',
        } as React.CSSProperties
      }
    >
      {/* ── 1. HEADER / HERO BANNER (Fixed height 145px-155px) ── */}
      <div className="relative w-full h-[145px] sm:h-[155px] overflow-hidden bg-gradient-to-br from-[#131921] via-[#232F3E] to-[#1E293B] px-6 pt-6 sm:px-8 sm:pt-7">
        {/* Subtle Tech Grid / Circuit & Cloud Pattern Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15 mix-blend-screen"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 153, 0, 0.4) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Ambient Glow Orbs */}
        <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-gradient-to-br from-[#FF9900]/25 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-gradient-to-tr from-[#0EA5E9]/20 to-transparent blur-3xl" />

        {/* Top Header Row: Status Badge & Academic Badge */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Pulsing Live Status */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-md border border-white/15 text-white/90 shadow-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-semibold tracking-wide">
              {isVi ? `Đang thực tập · Tuần ${currentWeek}/${totalWeeks}` : `Internship Active · Week ${currentWeek}/${totalWeeks}`}
            </span>
          </div>

          {/* Program Code Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-amber-300 font-mono text-[11px] font-bold border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AWS-FCAJ-2026</span>
          </div>
        </div>
      </div>

      {/* ── 2. AVATAR & IDENTITY (Fully on card background, only avatar protrudes into banner) ── */}
      <div className="relative z-10 px-6 sm:px-8 pt-2 sm:pt-3">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 sm:gap-6">
          {/* Avatar with Gradient Ring & Camera Button (ONLY avatar has negative margin) */}
          <div className="-mt-16 sm:-mt-20 shrink-0 relative group/avatar z-20">
            <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full p-1 bg-gradient-to-tr from-[#FF9900] via-amber-400 to-[#0EA5E9] shadow-xl shadow-slate-950/20 transition-transform duration-300 ease-out group-hover/avatar:scale-105">
              <div className="h-full w-full rounded-full bg-slate-900 border-2 border-white dark:border-slate-950 overflow-hidden flex items-center justify-center">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt={fullName}
                    className="h-full w-full object-cover object-[center_35%] rounded-full"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-amber-500/20 to-orange-600/30 text-amber-300 font-black text-3xl tracking-wider">
                    TA
                  </div>
                )}
              </div>
            </div>

            {/* Quick Upload Camera Trigger */}
            <label
              htmlFor="student-avatar-upload"
              className="absolute bottom-1 right-1 p-2 rounded-full bg-[#FF9900] text-slate-950 shadow-md hover:bg-amber-400 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
              title={isVi ? 'Tải ảnh đại diện mới' : 'Upload photo'}
            >
              <Camera className="w-4 h-4" />
              <input
                id="student-avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onAvatarChange}
              />
            </label>
          </div>

          {/* Student Names & Badges: Sit completely on card background below banner */}
          <div className="flex-1 text-center sm:text-left space-y-2 min-w-0 overflow-visible pt-1 sm:pt-0">
            <div className="overflow-visible">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 overflow-visible">
                <h2
                  className="font-black uppercase text-slate-900 dark:text-slate-50 overflow-visible"
                  style={{
                    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                    letterSpacing: '-0.005em',
                    lineHeight: 1.28,
                  }}
                >
                  {fullName}
                </h2>

                {/* Mã lớp dạng chip nhỏ cạnh tên thay vì chữ xám mờ lơ lửng */}
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs">
                  <Hash className="w-3.5 h-3.5 text-[#FF9900]" />
                  <span>{className}</span>
                </span>
              </div>

              {/* Underline cam AWS điểm nhấn bên dưới tên */}
              <div className="w-14 h-1 bg-[#FF9900] rounded-full mt-2 mx-auto sm:mx-0" />
            </div>

            {/* Dual Role & Capstone Project Badges */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25 shadow-2xs hover:bg-sky-500/15 transition-colors cursor-default"
                title={isVi ? 'Thực tập sinh chương trình AWS First Cloud AI Journey' : 'AWS First Cloud AI Journey Intern'}
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                FCAJ Intern
              </span>

              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30 shadow-2xs hover:bg-amber-500/15 transition-colors cursor-default"
                title={isVi ? 'Dự án thực tập tốt nghiệp chính thức' : 'Official Capstone Internship Project'}
              >
                <Layers className="w-3.5 h-3.5 text-[#FF9900]" />
                {isVi
                  ? 'Nền tảng Thương mại Điện tử Dinh dưỡng Thông minh trên AWS'
                  : 'Nutrition E-Commerce Platform on AWS'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 4. THREE STRUCTURED INFORMATION GROUPS ─────────────────── */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ── GROUP 1: HỌC VẤN (Academic Background) ────────────── */}
          <div className="space-y-4 rounded-2xl p-5 bg-card border border-border/70 shadow-2xs hover:border-indigo-500/30 transition-all duration-200">
            <div className="flex items-center justify-between border-b border-border/70 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>{isVi ? 'Học Vấn' : 'Academic Background'}</span>
              </h3>
              <span className="text-[11px] font-mono font-medium text-muted-foreground">01/03</span>
            </div>

            <div className="space-y-4">
              {/* Trường Đại học */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20 shadow-2xs">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Trường Đại học' : 'University'}
                  </span>
                  <p className="font-bold text-foreground text-sm uppercase tracking-tight">
                    {university}
                  </p>
                </div>
              </div>

              {/* Chuyên ngành */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20 shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Chuyên ngành' : 'Major'}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                      {isVi ? 'An toàn thông tin' : major}
                    </span>
                  </div>
                </div>
              </div>

              {/* Lớp / Khóa */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20 shadow-2xs">
                  <Hash className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Lớp / Khóa' : 'Class / Batch'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-muted text-foreground border border-border">
                      {className}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      (K19 - FPTU HCMC)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── GROUP 2: THỰC TẬP (Internship & AWS Program) ───────── */}
          <div className="space-y-4 rounded-2xl p-5 bg-card border border-border/70 shadow-2xs hover:border-amber-500/30 transition-all duration-200">
            <div className="flex items-center justify-between border-b border-border/70 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>{isVi ? 'Thực Tập' : 'Internship Affiliation'}</span>
              </h3>
              <span className="text-[11px] font-mono font-medium text-muted-foreground">02/03</span>
            </div>

            <div className="space-y-3.5">
              {/* Đơn vị thực tập */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-2xs">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Đơn vị thực tập' : 'Host Company'}
                  </span>
                  <p className="font-bold text-foreground text-sm tracking-tight">
                    {company}
                  </p>
                </div>
              </div>

              {/* Vị trí thực tập */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Vị trí thực tập' : 'Position'}
                  </span>
                  <p className="font-semibold text-foreground text-sm">
                    {position}
                  </p>
                </div>
              </div>

              {/* Thời gian thực tập */}
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-2xs">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    {isVi ? 'Thời gian thực tập' : 'Internship Period'}
                  </span>
                  <p className="font-medium text-foreground text-sm">
                    {isVi ? '09/2026 – 11/2026 (12 tuần)' : '09/2026 – 11/2026 (12 weeks)'}
                  </p>
                </div>
              </div>

              {/* Mentor Hướng Dẫn (Mini-Card) */}
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 dark:bg-amber-950/20 p-3 flex items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF9900] to-amber-600 text-white font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
                    LT
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      {isVi ? 'Mentor Hướng Dẫn' : 'Assigned Mentor'}
                    </span>
                    <h4 className="font-bold text-sm text-foreground uppercase tracking-tight truncate">
                      {mentorName}
                    </h4>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {mentorRole}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {isVi ? 'Đã xác nhận' : 'Verified'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── GROUP 3: LIÊN HỆ & KẾT NỐI (Contact & Socials) ──────── */}
        <div className="space-y-4 rounded-2xl p-5 bg-card border border-border/70 shadow-2xs hover:border-teal-500/30 transition-all duration-200">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-600 dark:text-teal-400 flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              <span>{isVi ? 'Liên Hệ & Kết Nối' : 'Contact & Profiles'}</span>
            </h3>
            <span className="text-[11px] font-mono font-medium text-muted-foreground">03/03</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Email Card */}
            <div
              onClick={() => handleCopy(email, isVi ? 'Email' : 'Email', 'email')}
              className="group/item relative flex flex-col justify-between p-3.5 rounded-xl border border-border/80 bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900/80 hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
                  <Mail className="w-4 h-4" />
                </div>
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground transition-colors p-1"
                  title={isVi ? 'Sao chép email' : 'Copy email'}
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  {isVi ? 'Email Liên Hệ' : 'Email'}
                </span>
                <p className="font-semibold text-xs text-foreground truncate select-all">
                  {email}
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div
              onClick={() => handleCopy(phone, isVi ? 'Số điện thoại' : 'Phone', 'phone')}
              className="group/item relative flex flex-col justify-between p-3.5 rounded-xl border border-border/80 bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900/80 hover:border-emerald-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <Phone className="w-4 h-4" />
                </div>
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground transition-colors p-1"
                  title={isVi ? 'Sao chép số điện thoại' : 'Copy phone'}
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  {isVi ? 'Số Điện Thoại' : 'Phone'}
                </span>
                <p className="font-semibold text-xs text-foreground truncate select-all">
                  {phone}
                </p>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/item relative flex flex-col justify-between p-3.5 rounded-xl border border-border/80 bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900/80 hover:border-slate-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-slate-500/10 text-slate-800 dark:text-slate-200 flex items-center justify-center border border-slate-500/20">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover/item:text-foreground transition-colors" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  GitHub Profile
                </span>
                <p className="font-semibold text-xs text-foreground truncate">
                  {github}
                </p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/item relative flex flex-col justify-between p-3.5 rounded-xl border border-border/80 bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900/80 hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-600/20">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover/item:text-blue-600 transition-colors" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  LinkedIn Profile
                </span>
                <p className="font-semibold text-xs text-foreground truncate">
                  {linkedin}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudentProfileCard
