import { useState, useEffect } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import { toast } from 'sonner'
import {
  BookOpen, ExternalLink, Edit3, Plus, Trash2, Save, RotateCcw,
  Calendar, Sparkles, Tag, ChevronRight, X
} from 'lucide-react'
import { useFcajReportStore, defaultState, type BlogItem } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'
import BlogContentRenderer from '@/components/blog/BlogContentRenderer'

export default function BlogsPosted() {
  const { blogs, updateBlog, addBlog, deleteBlog, resetToTemplate } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [activeBlogId, setActiveBlogId] = useState(blogs[0]?.id || '')
  const [editingBlog, setEditingBlog] = useState<BlogItem | null>(null)

  const activeBlog = blogs.find(b => b.id === activeBlogId) || blogs[0]

  // Self-heal: ensure all blog content is fully synced with the latest template
  useEffect(() => {
    const isOutdated = !blogs[0]?.contentEn?.includes('Typical dashboard pattern') ||
                       !blogs[1]?.contentEn?.includes('Typical query results from Flow Logs') ||
                       !blogs[2]?.contentEn?.includes('TargetConnectionErrorCount')
    if (isOutdated) {
      resetToTemplate()
    }
  }, [blogs, resetToTemplate])

  const handleStartEdit = (blog: BlogItem) => {
    setEditingBlog({ ...blog })
  }

  const handleSaveEdit = () => {
    if (!editingBlog) return
    updateBlog(editingBlog.id, editingBlog)
    setEditingBlog(null)
    toast.success(isVi ? 'Đã lưu bài viết kỹ thuật thành công ✓' : 'Blog post saved successfully ✓')
  }

  const handleAddNew = () => {
    const newId = `blog-${Date.now()}`
    const newBlog: BlogItem = {
      id: newId,
      titleVi: `Blog ${blogs.length + 1} - Tiêu đề bài viết kỹ thuật mới`,
      titleEn: `Blog ${blogs.length + 1} - New Technical Blog Title`,
      summaryVi: 'Tóm tắt nội dung kiến trúc và giải pháp chia sẻ trong bài viết...',
      summaryEn: 'Summary of the architecture and key technical takeaways...',
      contentVi: 'Nội dung chi tiết bài viết chia sẻ kiến thức công nghệ AWS...',
      contentEn: 'Detailed blog content explaining AWS concepts and implementation steps...',
      link: 'https://www.facebook.com/groups/awsstudygroupfcj',
      date: new Date().toISOString().split('T')[0],
    }
    addBlog(newBlog)
    setActiveBlogId(newId)
    setEditingBlog(newBlog)
    toast.success(isVi ? 'Đã thêm bài viết mới ✓' : 'New blog post added ✓')
  }

  const handleDelete = (id: string) => {
    if (confirm(isVi ? 'Bạn có chắc muốn xóa bài blog này?' : 'Delete this blog post?')) {
      deleteBlog(id)
      if (activeBlogId === id && blogs.length > 1) {
        setActiveBlogId(blogs.find(b => b.id !== id)?.id || '')
      }
      toast.info(isVi ? 'Đã xóa bài viết' : 'Blog deleted')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="3"
        title={isVi ? '3. Các Bài Blog Đã Đăng' : '3. Technical Blogs'}
        subtitle={
          isVi
            ? 'Danh sách các bài viết chia sẻ chuyên môn công nghệ AWS đăng trên cộng đồng AWS Study Group.'
            : 'Technical articles and deep-dives published on the official AWS Study Group community.'
        }
      />


      {/* ── Blog Selector Tabs ───────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {blogs.map((b, idx) => {
          const isActive = (activeBlog?.id === b.id)
          const shortTag = b.titleVi.includes('SQS')
            ? 'SQS + Lambda'
            : b.titleVi.includes('NAT')
            ? 'NAT Gateway'
            : (b.titleVi.includes('ALB') || b.titleVi.includes('LOAD BALANCER') || b.titleVi.includes('502'))
            ? 'ALB 502'
            : (b.date ? b.date.slice(5) : '')
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setActiveBlogId(b.id)
                setEditingBlog(null)
              }}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 border',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                  : 'bg-card text-muted-foreground border-border/80 hover:bg-muted/60 hover:text-foreground'
              )}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{isVi ? `Bài ${idx + 1}` : `Post ${idx + 1}`}</span>
              {shortTag && (
                <span className={cn('text-[10px] px-1.5 py-0.5 rounded-md font-mono', isActive ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground')}>
                  {shortTag}
                </span>
              )}
            </button>
          )
        })}

        <div className="ml-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (confirm(isVi ? 'Khôi phục toàn bộ bài viết về bản mẫu chuẩn gốc?' : 'Reset all blogs to original templates?')) {
                resetToTemplate()
                toast.success(isVi ? 'Đã khôi phục dữ liệu mẫu gốc ✓' : 'Reset to template successfully ✓')
              }
            }}
            title={isVi ? 'Khôi phục nội dung mẫu gốc' : 'Reset to template'}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors border border-border/60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isVi ? 'Khôi phục mẫu' : 'Reset Template'}</span>
          </button>
        </div>
      </div>

      {/* ── Blog Detail or Edit Mode ─────────────────────────────── */}
      {editingBlog ? (
        /* Edit Mode Form */
        <div className="bg-card border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-soft animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-border/80">
            <h3 className="font-bold text-base text-foreground flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-primary" />
              <span>{isVi ? 'Chỉnh Sửa Bài Viết Kỹ Thuật' : 'Edit Technical Blog'}</span>
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="btn-secondary text-xs"
              >
                {isVi ? 'Hủy' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="btn-primary text-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isVi ? 'Lưu bài viết' : 'Save'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">{isVi ? 'Tiêu đề bài viết (Tiếng Việt)' : 'Title (VI)'}</label>
              <input
                type="text"
                value={editingBlog.titleVi}
                onChange={e => setEditingBlog({ ...editingBlog, titleVi: e.target.value })}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">{isVi ? 'Title (English)' : 'Title (EN)'}</label>
              <input
                type="text"
                value={editingBlog.titleEn}
                onChange={e => setEditingBlog({ ...editingBlog, titleEn: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">{isVi ? 'Đường dẫn bài viết (URL FB / Blog)' : 'Article Link'}</label>
              <input
                type="url"
                value={editingBlog.link || ''}
                onChange={e => setEditingBlog({ ...editingBlog, link: e.target.value })}
                className="form-input"
                placeholder="https://facebook.com/groups/..."
              />
            </div>
            <div>
              <label className="form-label">{isVi ? 'Ngày đăng bài' : 'Publish Date'}</label>
              <input
                type="date"
                value={editingBlog.date}
                onChange={e => setEditingBlog({ ...editingBlog, date: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="form-label">{isVi ? 'Đường dẫn sơ đồ kiến trúc' : 'Architecture Diagram URL'}</label>
            <input
              type="text"
              value={editingBlog.image || ''}
              onChange={e => setEditingBlog({ ...editingBlog, image: e.target.value })}
              className="form-input"
              placeholder="/images/blogs/01-sqs-lambda-dlq.png"
            />
          </div>

          <div>
            <label className="form-label">{isVi ? 'Tóm tắt bài viết (Tiếng Việt)' : 'Summary (VI)'}</label>
            <textarea
              rows={3}
              value={editingBlog.summaryVi}
              onChange={e => setEditingBlog({ ...editingBlog, summaryVi: e.target.value })}
              className="form-textarea"
            />
          </div>

          <div>
            <label className="form-label">{isVi ? 'Nội dung chi tiết (Tiếng Việt)' : 'Detailed Content (VI)'}</label>
            <textarea
              rows={8}
              value={editingBlog.contentVi}
              onChange={e => setEditingBlog({ ...editingBlog, contentVi: e.target.value })}
              className="form-textarea font-mono text-xs"
            />
          </div>

          <div>
            <label className="form-label">{isVi ? 'Nội dung tiếng Anh' : 'English Content'}</label>
            <textarea
              rows={6}
              value={editingBlog.contentEn}
              onChange={e => setEditingBlog({ ...editingBlog, contentEn: e.target.value })}
              className="form-textarea font-mono text-xs"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-border/80">
            <button
              type="button"
              onClick={() => setEditingBlog(null)}
              className="btn-secondary text-xs"
            >
              {isVi ? 'Hủy' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleSaveEdit}
              className="btn-primary text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isVi ? 'Lưu bài viết' : 'Save'}</span>
            </button>
          </div>
        </div>
      ) : activeBlog ? (
        /* View Mode */
        <article className="bg-card border border-border/80 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20">
                  <Calendar className="w-3 h-3" />
                  <span>{activeBlog.date}</span>
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-xs font-semibold text-muted-foreground">
                  AWS Study Group Community
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-snug">
                {isVi ? activeBlog.titleVi : activeBlog.titleEn}
              </h2>
            </div>
          </div>

          {/* Abstract / Summary Quote */}
          <div className="p-4 sm:p-5 rounded-2xl bg-muted/30 border border-border/60 text-xs sm:text-sm text-foreground/90 leading-relaxed space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
              {isVi ? 'Tóm tắt bài viết' : 'Abstract'}
            </span>
            <p>{isVi ? activeBlog.summaryVi : activeBlog.summaryEn}</p>
          </div>

          {/* Architectural Diagram if available */}
          {activeBlog.image && (
            <div className="rounded-2xl border border-border/80 bg-muted/20 p-4 sm:p-5 text-center space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                <span className="font-semibold flex items-center gap-1.5 text-foreground">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  {isVi ? 'Sơ đồ minh họa kiến trúc bài viết' : 'Technical Architecture Diagram'}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {isVi ? 'Nhấp vào hình để mở ảnh kích thước gốc' : 'Click image to view original size'}
                </span>
              </div>
              <div className="overflow-hidden rounded-xl bg-background border border-border/60 shadow-xs">
                <img
                  src={activeBlog.image}
                  alt={isVi ? activeBlog.titleVi : activeBlog.titleEn}
                  className="mx-auto max-h-[460px] w-auto object-contain hover:scale-[1.01] transition-transform duration-200 cursor-pointer p-2"
                  onClick={() => window.open(activeBlog.image, '_blank')}
                  title={isVi ? 'Nhấp để mở hình ảnh trong tab mới' : 'Click to open image in new tab'}
                />
              </div>
            </div>
          )}

          {/* Main Article Content with Rich Typography & UI Elements */}
          <BlogContentRenderer
            content={isVi ? activeBlog.contentVi : activeBlog.contentEn}
            isVi={isVi}
          />

          {/* Community Post Link Button */}
          {activeBlog.link && (
            <div className="pt-4 border-t border-border/80 flex items-center justify-between">
              <a
                href={activeBlog.link}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-xs hover:border-primary/40"
              >
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
                <span>{isVi ? 'Xem bài đăng gốc trên cộng đồng' : 'Open original community link'}</span>
              </a>
              <span className="text-[11px] text-muted-foreground">
                AWS Study Group
              </span>
            </div>
          )}
        </article>
      ) : null}
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
