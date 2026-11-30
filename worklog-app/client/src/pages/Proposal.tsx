import { useState, useEffect, useRef } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import { toast } from 'sonner'
import {
  Edit3, Save, RotateCcw, Cloud, CheckCircle2,
  AlertCircle, Lightbulb, Cpu, Plus, X, Layers,
  Calendar, DollarSign, ShieldAlert, ArrowRight,
  ExternalLink, Download, ZoomIn, ZoomOut,
  Check, ChevronRight, TrendingUp, ShieldCheck,
  CheckCircle, Database, Lock, Server, Zap, Sparkles,
  FileText, BookOpen
} from 'lucide-react'
import { useFcajReportStore } from '@/store/fcajReport'
import proposalData from '@/store/proposalData.json'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'

export default function Proposal() {
  const { proposal, updateProposal, resetToTemplate } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({ ...proposal })
  const [newService, setNewService] = useState('')

  // Lightbox Modal State for Architecture Diagram
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [zoomLevel, setZoomLevel] = useState<number>(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  const openLightbox = () => {
    setLightboxOpen(true)
    setZoomLevel(1)
    setPan({ x: 0, y: 0 })
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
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

  const handleSave = () => {
    updateProposal(formData)
    setIsEditing(false)
    toast.success(isVi ? 'Đã lưu bản đề xuất dự án thành công ✓' : 'Project proposal saved successfully ✓')
  }

  const handleAddService = () => {
    if (!newService.trim()) return
    setFormData(prev => ({
      ...prev,
      awsServices: [...prev.awsServices, newService.trim()]
    }))
    setNewService('')
  }

  const handleRemoveService = (index: number) => {
    setFormData(prev => ({
      ...prev,
      awsServices: prev.awsServices.filter((_, i) => i !== index)
    }))
  }

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-20">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="2"
        title={isVi ? '2. Bản Đề Xuất Dự Án' : '2. Project Proposal'}
        subtitle={
          isVi
            ? 'Bản đề xuất giải pháp kiến trúc đám mây Cloud-Native trên nền tảng AWS phục vụ bài toán thực tế.'
            : 'Detailed cloud-native solution architecture proposal on AWS for real-world business requirements.'
        }
      />


      {isEditing ? (
        /* ── Edit Form Mode ──────────────────────────────────────── */
        <div className="bg-card border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-soft animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-border/80">
            <h3 className="font-bold text-base text-foreground flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-primary" />
              <span>{isVi ? 'Soạn Thảo Bản Đề Xuất Dự Án' : 'Edit Proposal Draft'}</span>
            </h3>
            <span className="text-xs text-muted-foreground">{isVi ? 'Hỗ trợ song ngữ VI / EN' : 'Bilingual VI / EN'}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">{isVi ? 'Tên đề xuất (Tiếng Việt)' : 'Title (VI)'}</label>
              <input
                type="text"
                value={formData.titleVi}
                onChange={e => setFormData({ ...formData, titleVi: e.target.value })}
                className="form-input text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="form-label">{isVi ? 'Proposal Title (English)' : 'Title (EN)'}</label>
              <input
                type="text"
                value={formData.titleEn}
                onChange={e => setFormData({ ...formData, titleEn: e.target.value })}
                className="form-input text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">{isVi ? 'Phụ đề / Định hướng (Tiếng Việt)' : 'Subtitle (VI)'}</label>
              <input
                type="text"
                value={formData.subtitleVi}
                onChange={e => setFormData({ ...formData, subtitleVi: e.target.value })}
                className="form-input text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="form-label">{isVi ? 'Subtitle (English)' : 'Subtitle (EN)'}</label>
              <input
                type="text"
                value={formData.subtitleEn}
                onChange={e => setFormData({ ...formData, subtitleEn: e.target.value })}
                className="form-input text-xs sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="form-label">
              {isVi ? '1. Tóm tắt điều hành' : '1. Executive Summary'}
            </label>
            <textarea
              rows={4}
              value={isVi ? formData.execSummaryVi : formData.execSummaryEn}
              onChange={e => {
                if (isVi) setFormData({ ...formData, execSummaryVi: e.target.value })
                else setFormData({ ...formData, execSummaryEn: e.target.value })
              }}
              className="form-textarea text-xs sm:text-sm leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">
                {isVi ? '2. Vấn đề thực tế' : '2. Problem Statement'}
              </label>
              <textarea
                rows={4}
                value={isVi ? formData.problemVi : formData.problemEn}
                onChange={e => {
                  if (isVi) setFormData({ ...formData, problemVi: e.target.value })
                  else setFormData({ ...formData, problemEn: e.target.value })
                }}
                className="form-textarea text-xs sm:text-sm leading-relaxed"
              />
            </div>
            <div>
              <label className="form-label">
                {isVi ? '3. Giải pháp công nghệ' : '3. Proposed Solution'}
              </label>
              <textarea
                rows={4}
                value={isVi ? formData.solutionVi : formData.solutionEn}
                onChange={e => {
                  if (isVi) setFormData({ ...formData, solutionVi: e.target.value })
                  else setFormData({ ...formData, solutionEn: e.target.value })
                }}
                className="form-textarea text-xs sm:text-sm leading-relaxed"
              />
            </div>
          </div>

          <div>
            <label className="form-label">
              {isVi ? '4. Kiến trúc giải pháp' : '4. Solution Architecture'}
            </label>
            <textarea
              rows={4}
              value={isVi ? formData.architectureVi : formData.architectureEn}
              onChange={e => {
                if (isVi) setFormData({ ...formData, architectureVi: e.target.value })
                else setFormData({ ...formData, architectureEn: e.target.value })
              }}
              className="form-textarea text-xs sm:text-sm leading-relaxed"
            />
          </div>

          <div>
            <label className="form-label">
              {isVi ? 'Dịch vụ AWS sử dụng' : 'AWS Services Used'}
            </label>
            <div className="flex gap-2 mb-2.5">
              <input
                type="text"
                placeholder="VD: Amazon CloudFront, Amazon ECS Fargate, Amazon Bedrock..."
                value={newService}
                onChange={e => setNewService(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddService() } }}
                className="form-input flex-1 text-xs sm:text-sm"
              />
              <button
                type="button"
                onClick={handleAddService}
                className="btn-primary text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isVi ? 'Thêm' : 'Add'}</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.awsServices.map((svc, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-muted border border-border/80 text-foreground"
                >
                  <Cloud className="w-3 h-3 text-primary" />
                  <span>{svc}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveService(i)}
                    className="text-muted-foreground hover:text-destructive ml-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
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
              type="button"
              onClick={handleSave}
              className="btn-primary text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isVi ? 'Lưu bản đề xuất' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* ── Full 8-Section View Mode (Re-engineered for Maximum Readability) ── */
        <div className="space-y-12">
          {/* ── SECTION 1: EXECUTIVE HERO CARD ────────────────────────── */}
          <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-10 shadow-xs relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-2 relative z-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                  <Cloud className="w-3.5 h-3.5" />
                  <span>AWS Cloud-Native Architecture • Multi-AZ</span>
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-tight pt-1">
                {isVi ? proposal.titleVi : proposal.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-primary font-semibold leading-relaxed max-w-3xl">
                {isVi ? proposal.subtitleVi : proposal.subtitleEn}
              </p>
            </div>

            {/* Quick Metrics / Takeaways Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Catalog thực phẩm' : 'Product Catalog'}</span>
                <span className="text-base sm:text-lg font-black text-foreground mt-1">152 {isVi ? 'Sản phẩm USDA' : 'USDA items'}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'An toàn dị ứng' : 'Allergen Safety'}</span>
                <span className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">Fail-Closed 9+</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Trợ lý AI' : 'AI Assistant'}</span>
                <span className="text-base sm:text-lg font-black text-primary mt-1">Zero Hallucination</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">{isVi ? 'Vận hành FinOps' : 'FinOps Baseline'}</span>
                <span className="text-base sm:text-lg font-black text-amber-600 dark:text-amber-400 mt-1">~$7–8/mo (Idle)</span>
              </div>
            </div>

            {/* Executive Summary Narrative Box */}
            <div className="p-5 sm:p-8 rounded-3xl bg-card border border-border/80 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-border/60 pb-3.5">
                <h4 className="font-bold text-sm uppercase tracking-wider text-foreground flex items-center gap-2">
                  <span className="w-2 h-4 bg-primary rounded-full" />
                  <span>{isVi ? '1. Tóm tắt đề xuất' : '1. Executive Summary'}</span>
                </h4>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isVi ? 'Tổng quan dự án Cloud-Native' : 'Cloud-Native Project Overview'}</span>
                </span>
              </div>

              {/* Lead Highlight Narrative */}
              <div className="p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/15">
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed font-normal">
                  {isVi ? proposal.execSummaryVi : proposal.execSummaryEn}
                </p>
              </div>

              {/* 4 Key Pillars breakdown cards for easy visual scanning */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 flex items-start gap-3 hover:border-emerald-500/40 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-bold text-foreground block">
                      {isVi ? 'Catalog Chuẩn Hóa & An Toàn Dị Ứng' : 'USDA Standard & Allergen Safety'}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isVi
                        ? '152 sản phẩm kiểm định theo cơ sở dữ liệu USDA FoodData Central. Cơ chế Fail-Closed loại trừ ngay sản phẩm thiếu dữ liệu allergen để đảm bảo an toàn tuyệt đối.'
                        : '152 products verified against USDA FoodData Central. Fail-Closed allergen mechanism eliminates food safety hazards.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 flex items-start gap-3 hover:border-primary/40 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-bold text-foreground block">
                      {isVi ? 'Trợ Lý AI Bedrock Deterministic' : 'Deterministic Bedrock AI'}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isVi
                        ? 'Amazon Nova 2 Lite kết hợp Bedrock Guardrails chặn tư vấn y tế. Tool-Use chỉ đọc qua SQL tham số hóa, hiển thị số liệu từ DB thực tế (loại trừ 100% ảo giác).'
                        : 'Amazon Nova 2 Lite with Bedrock Guardrails blocking medical advice. Parameterized read-only SQL tools ensure zero hallucination.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 flex items-start gap-3 hover:border-blue-500/40 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Server className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-bold text-foreground block">
                      {isVi ? 'Hạ Tầng Cloud-Native Multi-AZ' : 'Multi-AZ Cloud-Native Arch'}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isVi
                        ? 'React 19 trên S3 + CloudFront (OAC), Spring Boot 4.1 trên ECS Fargate trải 2 AZ, cơ sở dữ liệu RDS PostgreSQL 17 Multi-AZ và cổng thanh toán VNPay Sandbox.'
                        : 'React 19 on S3 + CloudFront (OAC), Spring Boot 4.1 on ECS Fargate across 2 AZs, Multi-AZ RDS PostgreSQL 17, and VNPay Sandbox.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 flex items-start gap-3 hover:border-amber-500/40 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-bold text-foreground block">
                      {isVi ? 'Tự Động Hóa IaC & FinOps Tối Ưu' : 'IaC Automation & FinOps'}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isVi
                        ? '100% Terraform IaC + script demo-infra.ps1 bật/tắt theo nhu cầu, cắt giảm chi phí từ ~$115/tháng xuống ~$7–8/tháng (idle) và chỉ ~$0.14/giờ khi demo.'
                        : '100% Terraform IaC with demo-infra.ps1 scheduler, slashing costs from ~$115/mo to ~$7–8/mo idle (~$0.14/h during demo).'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── SECTION 2: PROBLEM, SOLUTION & ROI ─────────────────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '2. Vấn đề cần giải quyết & Giá trị giải pháp' : '2. Problem Statement & Value Proposition'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Problem Card */}
              <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-amber-500/50 transition-all space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold shrink-0">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                        {isVi ? '2.1 Vấn đề thực tế' : '2.1 Problem Statement'}
                      </h4>
                      <span className="text-[11px] text-muted-foreground">{isVi ? 'Khoảng trống thị trường' : 'Market Gaps'}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 space-y-1">
                      <span className="font-bold text-amber-700 dark:text-amber-400 block">• Dữ liệu thiếu nhất quán:</span>
                      <p className="text-muted-foreground">Người mua khó đối chiếu macro (calo, protein, carb, fat) giữa các sản phẩm dinh dưỡng.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 space-y-1">
                      <span className="font-bold text-amber-700 dark:text-amber-400 block">• Nguy cơ sốc phản vệ:</span>
                      <p className="text-muted-foreground">Các sàn TMĐT hiện nay thiếu bộ lọc nghiêm ngặt theo 9 nhóm allergen chính.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 space-y-1">
                      <span className="font-bold text-amber-700 dark:text-amber-400 block">• Ảo giác AI (Hallucination):</span>
                      <p className="text-muted-foreground">Chatbot LLM tự suy diễn số liệu và đưa ra lời khuyên y khoa không có căn cứ lâm sàng.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solution Card */}
              <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-emerald-500/50 transition-all space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold shrink-0">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                        {isVi ? '2.2 Giải pháp công nghệ' : '2.2 Proposed Solution'}
                      </h4>
                      <span className="text-[11px] text-muted-foreground">{isVi ? 'Kiến trúc giải quyết' : 'Technical Solution'}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 space-y-1">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 block">✓ Catalog chuẩn USDA 152 SP:</span>
                      <p className="text-muted-foreground">Bộ lọc Fail-Closed loại trừ ngay sản phẩm thiếu dữ liệu allergen hoặc macro.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 space-y-1">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 block">✓ AI Bedrock Tool-Use chỉ đọc:</span>
                      <p className="text-muted-foreground">Số liệu hiển thị được truy vấn 100% từ PostgreSQL, rào chắn Guardrails chặn tư vấn y tế.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 space-y-1">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 block">✓ Gợi ý thực đơn cá nhân hóa D32:</span>
                      <p className="text-muted-foreground">Tính toán TDEE chuẩn Mifflin-St Jeor cho người 18–65 tuổi và cân đối tỷ lệ macro.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits & ROI Card */}
              <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-primary/50 transition-all space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
                    <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                        {isVi ? '2.3 Lợi ích & Hiệu quả' : '2.3 Benefits & ROI'}
                      </h4>
                      <span className="text-[11px] text-muted-foreground">{isVi ? 'Giá trị thu được' : 'Delivered Value'}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 space-y-1">
                      <span className="font-bold text-primary block">★ Người tiêu dùng an tâm:</span>
                      <p className="text-muted-foreground">Xem rõ nguồn gốc và giới hạn dữ liệu, phòng tránh tuyệt đối rủi ro dị ứng.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 space-y-1">
                      <span className="font-bold text-primary block">★ Vận hành tập trung:</span>
                      <p className="text-muted-foreground">Quản lý catalog, đơn hàng, ảnh sản phẩm S3 và nhật ký thanh toán trên một dashboard.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 space-y-1">
                      <span className="font-bold text-primary block">★ Tối ưu chi phí FinOps:</span>
                      <p className="text-muted-foreground">Cost Explorer thực tế 6,44 USD (01–21/11/2026), 100% được AWS Credit bù đắp.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── SECTION 3: SOLUTION ARCHITECTURE & DIAGRAM ─────────────── */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '3. Kiến trúc giải pháp' : '3. Solution Architecture'}
              </h3>
            </div>

            {/* Large Interactive Architecture Hero Card */}
            <div className="rounded-3xl border border-border/90 bg-muted/20 overflow-hidden shadow-xs relative">
              <div className="p-3.5 sm:p-5 border-b border-border/70 bg-card/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>AWS Multi-AZ Cloud Architecture Diagram</span>
                  </span>
                </div>

                <a
                  href={proposalData.architecture.drawioUrl}
                  download="aws-architecture.drawio"
                  className="btn-secondary text-xs py-1.5 px-3 inline-flex items-center gap-1.5 shadow-xs hover:border-primary"
                  title={isVi ? 'Tải tệp tin draw.io gốc để xem & chỉnh sửa' : 'Download raw draw.io file'}
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>{isVi ? 'Tải file draw.io gốc (aws-architecture.drawio)' : 'Download raw draw.io file'}</span>
                </a>
              </div>

              {/* Architecture Diagram with zoom click */}
              <div
                onClick={openLightbox}
                className="relative group cursor-zoom-in bg-zinc-950/5 dark:bg-zinc-950/40 p-3 sm:p-8 flex items-center justify-center min-h-[300px] sm:min-h-[460px]"
              >
                <img
                  src={proposalData.architecture.diagramUrl}
                  alt={isVi ? proposalData.architecture.captionVi : proposalData.architecture.captionEn}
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

              {/* Caption Footer */}
              <div className="p-4 bg-card border-t border-border/70 text-xs text-muted-foreground leading-relaxed flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="italic font-medium">{isVi ? proposalData.architecture.captionVi : proposalData.architecture.captionEn}</span>
              </div>
            </div>

            {/* Architecture 4-Pillar Highlights Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-primary shrink-0" />
                  <span>{isVi ? 'Độ sẵn sàng cao Multi-AZ (D33):' : 'Multi-AZ High Availability (D33):'}</span>
                </span>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {isVi
                    ? '2 task ECS Fargate trải trên 2 AZ. RDS PostgreSQL có standby replica tự động chuyển vùng trong 20–45s khi diễn tập failover, không gián đoạn mất dữ liệu.'
                    : '2 ECS Fargate tasks across 2 AZs. Multi-AZ RDS PostgreSQL with standby replica automatically failing over in 20-45s with zero data loss.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-primary shrink-0" />
                  <span>{isVi ? 'Bảo vệ Ingress đa tầng:' : 'Multi-tier Ingress Protection:'}</span>
                </span>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {isVi
                    ? 'ALB chỉ nhận lưu lượng từ Managed Prefix List của CloudFront kèm Custom Header bí mật. ECS chỉ nhận từ ALB. RDS chỉ nhận cổng 5432 từ ECS.'
                    : 'ALB restricted strictly to CloudFront Managed Prefix List with secret custom header. ECS accepts ALB only. RDS accepts 5432 from ECS.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span>{isVi ? 'Cross-Region Bedrock (D18):' : 'Cross-Region Bedrock (D18):'}</span>
                </span>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {isVi
                    ? 'Định tuyến cuộc gọi Bedrock Nova 2 Lite và Guardrails sang Tokyo (ap-northeast-1) giải quyết triệt để vấn đề Quota bằng 0 tại Singapore.'
                    : 'Routes Bedrock Nova 2 Lite calls to Tokyo (ap-northeast-1), completely resolving the zero quota limitation in Singapore.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-primary shrink-0" />
                  <span>{isVi ? 'Tiết kiệm NAT Gateway (D15):' : 'NAT Gateway Cost Elimination (D15):'}</span>
                </span>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {isVi
                    ? 'Đặt task ECS ở Public Subnet có IP công khai để loại bỏ chi phí NAT Gateway (~32 USD/tháng), trong khi RDS được cô lập an toàn trong Private Subnet.'
                    : 'Places ECS tasks in public subnets with public IPs to avoid NAT Gateway charges (~$32/mo), while RDS is isolated in private subnets.'}
                </p>
              </div>
            </div>

            {/* AWS Services Stack Cards */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                <Cloud className="w-4 h-4 text-primary" />
                <span>{isVi ? 'Hệ thống 8 dịch vụ AWS cốt lõi:' : '8 Core AWS Services Stack:'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {proposalData.awsServices.map((svc, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-card border border-border/80 hover:border-primary/50 transition-colors shadow-xs space-y-2 flex flex-col justify-between"
                  >
                    <span className="font-bold text-xs sm:text-sm text-primary flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">{svc.name}</span>
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isVi ? svc.descVi : svc.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Component Design Cards */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary" />
                <span>{isVi ? 'Thiết kế chi tiết các thành phần giải pháp:' : 'Component Design:'}</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {proposalData.componentDesign.map((comp, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2 hover:border-primary/40 transition-colors"
                  >
                    <h5 className="font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-3.5 bg-primary rounded-full" />
                      <span>{isVi ? comp.titleVi : comp.titleEn}</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {isVi ? comp.descVi : comp.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── SECTION 4: TECHNICAL IMPLEMENTATION & 5 PHASES ────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '4. Triển khai kỹ thuật' : '4. Technical Implementation'}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
              {isVi
                ? 'Hạ tầng được quản lý 100% qua mã nguồn Terraform. Backend sử dụng Spring Boot 4 / Java 21, Flyway migration và pipeline CI/CD GitHub Actions OIDC.'
                : 'Infrastructure is 100% managed via Terraform IaC. Backend uses Spring Boot 4 / Java 21 with Flyway migrations and GitHub Actions OIDC pipeline.'}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-xs">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
                  <tr>
                    <th className="px-4 py-3.5 border-r border-border/60 w-32 text-center">{isVi ? 'Giai đoạn' : 'Phase'}</th>
                    <th className="px-4 py-3.5 border-r border-border/60 w-40">{isVi ? 'Thời gian (2026)' : 'Dates (2026)'}</th>
                    <th className="px-5 py-3.5">{isVi ? 'Nội dung thực tế đã hoàn thành' : 'Recorded Work & Deliverables'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-card">
                  {proposalData.phases.map((p, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3.5 border-r border-border/60 text-center font-bold text-primary whitespace-nowrap">
                        {isVi ? `Giai đoạn ${p.phase}` : `Phase ${p.phase}`}
                      </td>
                      <td className="px-4 py-3.5 border-r border-border/60 font-semibold text-foreground/80">
                        {p.dates}
                      </td>
                      <td className="px-5 py-3.5 text-foreground/90 leading-relaxed font-normal">
                        {isVi ? p.descVi : p.descEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── SECTION 5: TIMELINE & MILESTONES ───────────────────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '5. Kế hoạch và mốc triển khai' : '5. Timeline & Milestones'}
              </h3>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-xs max-h-[400px] overflow-y-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3.5 border-r border-border/60 w-36">{isVi ? 'Ngày' : 'Date'}</th>
                    <th className="px-5 py-3.5">{isVi ? 'Mốc triển khai thực tế' : 'Recorded Milestone'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-card">
                  {proposalData.milestones.map((m, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 border-r border-border/60 font-mono font-bold text-primary">
                        {m.date}
                      </td>
                      <td className="px-5 py-3 text-foreground/90 leading-relaxed">
                        {isVi ? m.titleVi : m.titleEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── SECTION 6: BUDGET ESTIMATION & FINOPS ──────────────────── */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-6 bg-primary rounded-full" />
                <h3 className="text-xl font-bold text-foreground tracking-tight">
                  {isVi ? '6. Ước tính ngân sách & Tối ưu hóa FinOps' : '6. Budget Estimation & FinOps Optimization'}
                </h3>
              </div>

              <a
                href={proposalData.budget.calculatorUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-xs py-1.5 px-3 self-start sm:self-auto inline-flex items-center gap-1.5 shadow-xs"
              >
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
                <span>{isVi ? 'Bảng tính AWS Pricing Calculator' : 'AWS Pricing Calculator'}</span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
              {isVi
                ? 'Ước tính chi phí USD/tháng đối chiếu với công cụ AWS Pricing Calculator ngày 25/11/2026 cho cấu hình Multi-AZ và 2 task Fargate (D33).'
                : 'Monthly USD estimates verified against AWS Pricing Calculator on 25 November 2026 for Multi-AZ 2-task setup (D33).' }
            </p>

            <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-xs">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
                  <tr>
                    <th className="px-4 py-3.5 border-r border-border/60">{isVi ? 'Dịch vụ / Cấu hình' : 'Service / Configuration'}</th>
                    <th className="px-4 py-3.5 border-r border-border/60 text-center w-36 bg-primary/5 text-primary">{isVi ? 'Demo (~4h/ngày)' : 'Demo (~4h/day)'}</th>
                    <th className="px-4 py-3.5 border-r border-border/60 text-center w-40">{isVi ? '24/7 (Ước tính giá)' : '24/7 (Pricing Calc)'}</th>
                    <th className="px-4 py-3.5 text-center w-48">{isVi ? 'Production đề xuất' : 'Proposed Production'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-card">
                  {proposalData.budget.rows.map((row, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 border-r border-border/60 font-medium text-foreground">
                        {row.service}
                      </td>
                      <td className="px-4 py-3 border-r border-border/60 text-center font-mono font-bold text-primary bg-primary/5">
                        {row.demo}
                      </td>
                      <td className="px-4 py-3 border-r border-border/60 text-center font-mono text-foreground/85">
                        {row.calc247}
                      </td>
                      <td className="px-4 py-3 text-center text-muted-foreground">
                        {row.prod}
                      </td>
                    </tr>
                  ))}
                  {/* Total without WAF */}
                  <tr className="bg-muted/50 font-bold border-t-2 border-border">
                    <td className="px-4 py-3.5 border-r border-border/60 text-foreground">
                      {isVi ? 'Tổng (không WAF)' : 'Total (without WAF)'}
                    </td>
                    <td className="px-4 py-3.5 border-r border-border/60 text-center font-mono text-primary bg-primary/10 font-black">
                      {proposalData.budget.totalNoWaf.demo} USD
                    </td>
                    <td className="px-4 py-3.5 border-r border-border/60 text-center font-mono text-foreground font-black">
                      {proposalData.budget.totalNoWaf.calc247} USD
                    </td>
                    <td className="px-4 py-3.5 text-center text-muted-foreground font-semibold">
                      {proposalData.budget.totalNoWaf.prod} USD
                    </td>
                  </tr>
                  {/* WAF optional row */}
                  <tr className="hover:bg-muted/30 transition-colors text-muted-foreground">
                    <td className="px-4 py-2.5 border-r border-border/60 italic text-xs">
                      {proposalData.budget.wafRow.service}
                    </td>
                    <td className="px-4 py-2.5 border-r border-border/60 text-center font-mono bg-primary/5 text-xs">
                      {proposalData.budget.wafRow.demo}
                    </td>
                    <td className="px-4 py-2.5 border-r border-border/60 text-center font-mono text-xs">
                      {proposalData.budget.wafRow.calc247}
                    </td>
                    <td className="px-4 py-2.5 text-center text-xs">
                      {proposalData.budget.wafRow.prod}
                    </td>
                  </tr>
                  {/* Total with WAF */}
                  <tr className="bg-muted/70 font-black border-t border-border">
                    <td className="px-4 py-3.5 border-r border-border/60 text-foreground">
                      {isVi ? 'Tổng có WAF' : 'Total with WAF'}
                    </td>
                    <td className="px-4 py-3.5 border-r border-border/60 text-center font-mono text-primary bg-primary/15 font-black">
                      {proposalData.budget.totalWithWaf.demo}
                    </td>
                    <td className="px-4 py-3.5 border-r border-border/60 text-center font-mono text-foreground font-black">
                      {proposalData.budget.totalWithWaf.calc247} USD
                    </td>
                    <td className="px-4 py-3.5 text-center text-muted-foreground font-bold">
                      {proposalData.budget.totalWithWaf.prod} USD
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Actual Cost Explorer Highlight Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-900 dark:text-emerald-300 leading-relaxed flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">{isVi ? 'Thực tế thanh toán Cost Explorer (Kiểm chứng):' : 'Actual Cost Explorer Billing (Verified):'} </span>
                <span className="font-medium">{isVi ? proposalData.budget.actualNoteVi : proposalData.budget.actualNoteEn}</span>
              </div>
            </div>
          </div>

          {/* ── SECTION 7: RISK ASSESSMENT & MITIGATIONS ──────────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '7. Đánh giá rủi ro & Phương án dự phòng' : '7. Risk Assessment & Mitigations'}
              </h3>
            </div>

            {/* Risk Matrix Table */}
            <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-xs">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
                  <tr>
                    <th className="px-4 py-3.5 border-r border-border/60">{isVi ? 'Rủi ro nhận diện' : 'Identified Risk'}</th>
                    <th className="px-4 py-3.5 border-r border-border/60 text-center w-32">{isVi ? 'Ảnh hưởng' : 'Impact'}</th>
                    <th className="px-4 py-3.5 border-r border-border/60 text-center w-36">{isVi ? 'Khả năng' : 'Likelihood'}</th>
                    <th className="px-4 py-3.5 text-center w-32">{isVi ? 'Mức độ' : 'Severity'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-card">
                  {proposalData.risks.map((r, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 border-r border-border/60 font-semibold text-foreground">
                        {isVi ? r.riskVi : r.riskEn}
                      </td>
                      <td className="px-4 py-3 border-r border-border/60 text-center">
                        <span className={cn(
                          'px-2.5 py-1 rounded-md text-xs font-bold',
                          r.impact === 'Cao' ? 'bg-red-500/10 text-red-600 dark:text-red-400' : 'bg-muted text-muted-foreground'
                        )}>
                          {isVi ? r.impact : (r.impact === 'Cao' ? 'High' : r.impact === 'Trung bình' ? 'Medium' : 'Low')}
                        </span>
                      </td>
                      <td className="px-4 py-3 border-r border-border/60 text-center text-muted-foreground text-xs font-medium">
                        {isVi ? r.likelihood : (r.likelihood === 'Cao' ? 'High' : r.likelihood === 'Trung bình' ? 'Medium' : 'Low')}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={cn(
                          'px-3 py-1 rounded-full text-xs font-extrabold border',
                          r.severity === 'Cao'
                            ? 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
                            : r.severity === 'Trung bình'
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                        )}>
                          {isVi ? r.severity : (r.severity === 'Cao' ? 'High' : r.severity === 'Trung bình' ? 'Medium' : 'Low')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mitigation Strategies Grid */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{isVi ? 'Biện pháp giảm thiểu rủi ro đã triển khai:' : 'Mitigation Strategies Implemented:'}</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {proposalData.mitigations.map((m, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5 hover:border-emerald-500/40 transition-colors"
                  >
                    <h5 className="font-bold text-xs sm:text-sm text-primary flex items-center gap-1.5">
                      <span className="w-1.5 h-3.5 bg-emerald-500 rounded-full" />
                      <span>{isVi ? m.titleVi : m.titleEn}</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {isVi ? m.descVi : m.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contingency Plans Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-muted/20 border border-border/60 text-xs sm:text-sm text-foreground/85 leading-relaxed space-y-1.5">
              <span className="font-bold text-foreground flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                {isVi ? 'Phương án dự phòng:' : 'Contingency Plans:'}
              </span>
              <p className="text-muted-foreground leading-relaxed">
                {isVi
                  ? 'Khi Bedrock không gọi được, duy trì catalog và luồng mua hàng, trả lỗi AI có kiểm soát. Nếu chi phí tăng, dùng lệnh down theo runbook. Khi cần khôi phục DB, làm theo quy trình snapshot trong docs/runbook.md.'
                  : 'When Bedrock is unavailable, retain catalog/shopping flows and return a controlled AI failure. Use down script according to runbook when costs need containment. Database recovery follows snapshot procedure.'}
              </p>
            </div>
          </div>

          {/* ── SECTION 8: EXPECTED OUTCOMES & VALUE ──────────────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <span className="w-2 h-6 bg-primary rounded-full" />
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {isVi ? '8. Kết quả kỳ vọng & Giá trị dự án' : '8. Expected Outcomes & Long-term Value'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Technical Outcomes */}
              <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3">
                <h4 className="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-primary" />
                  <span>{isVi ? 'Cải thiện kỹ thuật hoàn thành:' : 'Technical Outcomes:'}</span>
                </h4>
                <div className="space-y-2.5">
                  {(isVi ? proposalData.expectedOutcomes.technicalVi : proposalData.expectedOutcomes.technicalEn).map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Long-term Value */}
              <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3">
                <h4 className="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span>{isVi ? 'Giá trị lâu dài đạt được:' : 'Long-term Value:'}</span>
                </h4>
                <div className="space-y-2.5">
                  {(isVi ? proposalData.expectedOutcomes.longTermVi : proposalData.expectedOutcomes.longTermEn).map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Documentation & GitHub Artifact References */}
            {proposalData.references && proposalData.references.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span>
                    {isVi
                      ? 'Nguồn đối chiếu tài liệu kỹ thuật & Đặc tả kiến trúc (GitHub Artifacts):'
                      : 'Cross-Reference Technical Artifacts & Architectural Specifications (GitHub):'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {proposalData.references.map((ref, idx) => (
                    <a
                      key={idx}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/30 hover:bg-muted/70 border border-border/60 hover:border-primary/50 transition-all group shadow-2xs cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-xs font-bold text-primary truncate group-hover:underline">
                            {ref.name}
                          </span>
                          <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary shrink-0" />
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug mt-0.5 truncate">
                          {isVi ? ref.descVi : ref.descEn}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── INTERACTIVE LIGHTBOX MODAL (For Architecture Diagram) ─────── */}
      {lightboxOpen && (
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
              {isVi ? proposalData.architecture.captionVi : proposalData.architecture.captionEn}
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
              <a
                href={proposalData.architecture.drawioUrl}
                download="aws-architecture.drawio"
                className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-xs font-semibold text-primary-foreground flex items-center gap-1.5 transition-colors shadow-sm ml-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>draw.io</span>
              </a>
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
              src={proposalData.architecture.diagramUrl}
              alt={isVi ? proposalData.architecture.captionVi : proposalData.architecture.captionEn}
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
            {isVi ? proposalData.architecture.captionVi : proposalData.architecture.captionEn}
          </div>
        </div>
      )}
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
