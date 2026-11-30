import { useState, useEffect } from 'react'
import ReportNavigation from '@/components/ui/ReportNavigation'
import { toast } from 'sonner'
import {
  Calendar, MapPin, UserCheck, Award, Edit3, Plus, Trash2,
  Save, RotateCcw, Sparkles, X, ChevronRight, CheckCircle2,
  Image as ImageIcon, Upload, Eye, Link as LinkIcon
} from 'lucide-react'
import { useFcajReportStore, type EventItem } from '@/store/fcajReport'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import ReportSectionHeader from '@/components/ui/ReportSectionHeader'

// Helper to parse unstructured / bulleted text into structured visual items
function parseStructuredPoints(text: string): { type: 'main' | 'sub' | 'plain'; title?: string; body: string }[] {
  if (!text) return []
  let normalized = text.trim()
  // Split inline dashes if typed continuously on one line
  normalized = normalized.replace(/([^\n])\s+-\s+/g, '$1\n- ')
  normalized = normalized.replace(/([^\n])\s+\+\s+/g, '$1\n+ ')

  const lines = normalized.split('\n').map(l => l.trim()).filter(Boolean)

  return lines.map(line => {
    let type: 'main' | 'sub' | 'plain' = 'plain'
    let content = line

    if (line.startsWith('-') || line.startsWith('•') || line.startsWith('*')) {
      type = 'main'
      content = line.replace(/^[-•*]\s*/, '').trim()
    } else if (line.startsWith('+')) {
      type = 'sub'
      content = line.replace(/^\+\s*/, '').trim()
    }

    // Check if there is a header before colon
    const colonIdx = content.indexOf(':')
    if (colonIdx > 0 && colonIdx <= 100) {
      return {
        type,
        title: content.slice(0, colonIdx + 1).trim(),
        body: content.slice(colonIdx + 1).trim()
      }
    }

    return { type, body: content }
  })
}

// Specialized AWS Watch Party professional English translations
export const AWS_WATCHPARTY_CONTENT_EN = `- Attended the opening Keynote session, gaining insights into AWS's latest strategic directions in Cloud Computing and the Generative AI & Agentic AI wave across ASEAN and Vietnam.
- Followed technical breakout sessions covering:
+ Integrating Generative AI and Agentic workflows into the Software Development Life Cycle (SDLC) with Amazon Bedrock and Amazon Q Developer assistant.
+ Application Modernization: Microservices, Serverless architecture (AWS Lambda, Fargate), and distributed database optimization.
+ Building robust Data Foundations, Data Lakehouse architectures, and real-time streaming analytics solutions.
+ Cloud security best practices, Zero Trust architecture, and cloud financial management (FinOps).
- Engaged in technical networking with AWS Solutions Architects and the cloud engineering community in Ho Chi Minh City within the Watch Party event.`

export const AWS_WATCHPARTY_VALUE_EN = `- Gained hands-on understanding of the core AI Agent operational workflow (Spec → Context → Agent Loop → Verification):
+ Recognized the critical importance of crafting rigorous Specifications (Spec) and supplying comprehensive Context as inputs for Agents.
+ Understood the Agent Loop processing mechanism and the mandatory necessity of independent Verification against concrete test cases rather than blind reliance on AI.
- Explored fundamental Agent Hook concepts (What & How):
+ Grasped the definition of Agent Hooks and how these interception points enforce safety constraints, inject dynamic context, or monitor agent behavior in real time.
- Introduced to Steering methodologies: Learned practical techniques to guide and anchor the Agent to its target objectives, minimizing drift during long-running tasks.
- Explored Model Context Protocol (MCP Tool): Acquired foundational knowledge of the open protocol connecting AI agents with external tooling and data systems (filesystems, databases, APIs).
- Practical value applied to internship: Formed a realistic perspective on emerging AI technologies, established disciplined verification habits when using AI coding assistants, and expanded autonomous self-learning capabilities for future engineering tasks.`

export const AWS_WATCHPARTY_LOCATION_EN = `Floor 26, Bitexco Financial Tower, No. 2 Hai Trieu, Ben Nghe Ward, District 1, Ho Chi Minh City`

// Specialized AWS Fireside Chat with Dr. Werner Vogels translations
export const AWS_WERNER_CONTENT_EN = `- Attended the exclusive Fireside Chat session with Dr. Werner Vogels, Vice President and Chief Technology Officer of Amazon.com, organized by AWS Study Group during his visit to Vietnam (based on "The Invariable Lessons of Tech and Humanity: Key Takeaways from Amazon CTO Werner Vogels" on AWS Builder Center).
- A Multi-Million-Dollar Outage & Genesis of Homegrown Core Tech:
  + Hard-learned lessons from Amazon's early commercial off-the-shelf database failures, proving that hyper-scale operations demand building proprietary distributed core infrastructure (the catalyst that birthed Amazon DynamoDB and Serverless).
- Four Pillars of Operational Excellence:
  + Pillar 1: "Everything fails, all the time" – Fault-tolerant design, Cell-based architecture, and proactive Blast Radius Containment.
  + Pillar 2: Deep Observability – Systems cannot be optimized without granular metric instrumentation.
  + Pillar 3: "You build it, you run it" – Engineering teams operate their own production code, embodying relentless Customer Obsession.
  + Pillar 4: Continuous Automation & Chaos Engineering – Proactively testing system resilience to enforce automated self-healing mechanisms.
- The 7 Core Laws of "The Frugal Architect": Treating cost as a first-class non-functional requirement tied directly to business transaction metrics.
- The Anatomy of a "Renaissance Developer":
  + As Generative AI automates boilerplate programming, builders must evolve into modern polymaths mastering Systems Thinking, business empathy, and First-Principles fundamentals.
- "AI as a Catalyst, Humans as the Immutable Core":
  + AI acts as a productivity amplifier, while architectural intuition, ethical judgment, and human empathy remain the irreplaceable core of enduring technology.
- Interactive Q&A session and technical networking with Dr. Werner Vogels and the AWS Builder community in Ho Chi Minh City.`

export const AWS_WERNER_VALUE_EN = `- Planet-Scale Systems Thinking: Internalized the multi-million-dollar outage lesson from Amazon's genesis, abandoning illusions of perfect off-the-shelf software to architect modular, self-healing systems with strict blast radius containment.
- Cultivated the "Renaissance Developer" Mindset: Recognized that in the GenAI era, engineering value is not measured by lines of boilerplate code, but by Systems Thinking, domain problem-solving, and First-Principles mastery.
- Mastered The Frugal Architect & FinOps Discipline: Treated cost as a premier non-functional metric; proactively optimized data paths and unit transaction economics throughout the internship labs.
- Direct Application to FCAJ Deliverables:
  + Applied the Four Pillars of Operational Excellence to the RDS Multi-AZ hands-on workshop and automated recovery drills.
  + Integrated cost-conscious architectural trade-offs and blast radius defense into the Capstone Proposal.`

// Default placeholders for smart language fallbacks
const DEFAULT_CONTENT_EN = 'Key highlights, agenda topics, and hands-on activities...'
const DEFAULT_VALUE_EN = 'Key learnings and insights gained during the event...'
const DEFAULT_LOCATION_EN = 'Event venue / online platform...'
const DEFAULT_ROLE_EN = 'Attendee'

const DEFAULT_CONTENT_VI = 'Nội dung chính và các hoạt động công nghệ trong sự kiện...'
const DEFAULT_VALUE_VI = 'Giá trị và kiến thức học hỏi được áp dụng vào kỳ thực tập...'
const DEFAULT_LOCATION_VI = 'Địa điểm tổ chức sự kiện...'
const DEFAULT_ROLE_VI = 'Người tham dự'

export function getEffectiveName(event: EventItem, isVi: boolean): string {
  if (isVi) return event.nameVi || event.nameEn || ''
  return event.nameEn || event.nameVi || ''
}

export function getEffectiveLocation(event: EventItem, isVi: boolean): string {
  if (isVi) {
    if (event.locationVi && event.locationVi !== DEFAULT_LOCATION_VI) return event.locationVi
    if (event.locationEn && event.locationEn !== DEFAULT_LOCATION_EN) return event.locationEn
    return event.locationVi || event.locationEn || ''
  }
  // English mode
  if (event.locationEn && event.locationEn !== DEFAULT_LOCATION_EN && event.locationEn !== event.locationVi) {
    return event.locationEn
  }
  if (event.locationVi && event.locationVi.includes('Bitexco')) {
    return AWS_WATCHPARTY_LOCATION_EN
  }
  return event.locationEn || event.locationVi || ''
}

export function getEffectiveRole(event: EventItem, isVi: boolean): string {
  if (isVi) {
    if (event.roleVi && event.roleVi !== DEFAULT_ROLE_VI) return event.roleVi
    if (event.roleEn && event.roleEn !== DEFAULT_ROLE_EN) return event.roleEn
    return event.roleVi || event.roleEn || ''
  }
  // English mode
  if (event.roleEn && event.roleEn !== DEFAULT_ROLE_EN) return event.roleEn
  return event.roleEn || 'Attendee'
}

export function getEffectiveContent(event: EventItem, isVi: boolean): string {
  if (isVi) {
    if (event.contentVi && event.contentVi !== DEFAULT_CONTENT_VI) return event.contentVi
    if (event.contentEn && event.contentEn !== DEFAULT_CONTENT_EN) return event.contentEn
    return event.contentVi || event.contentEn || ''
  }
  // English mode
  if (event.contentEn && event.contentEn !== DEFAULT_CONTENT_EN && event.contentEn !== event.contentVi) {
    return event.contentEn
  }
  // Auto-translate Watch Party event if user entered Vietnamese
  if (event.contentVi && (event.contentVi.includes('Tham dự phiên khai mạc') || event.contentVi.includes('Keynote'))) {
    return AWS_WATCHPARTY_CONTENT_EN
  }
  // Auto-translate Werner Vogels Fireside Chat if user entered Vietnamese
  if (event.contentVi && (event.contentVi.includes('Werner') || event.contentVi.includes('Fireside Chat'))) {
    return AWS_WERNER_CONTENT_EN
  }
  return event.contentEn || event.contentVi || ''
}

export function getEffectiveValue(event: EventItem, isVi: boolean): string {
  if (isVi) {
    if (event.valueVi && event.valueVi !== DEFAULT_VALUE_VI) return event.valueVi
    if (event.valueEn && event.valueEn !== DEFAULT_VALUE_EN) return event.valueEn
    return event.valueVi || event.valueEn || ''
  }
  // English mode
  if (event.valueEn && event.valueEn !== DEFAULT_VALUE_EN && event.valueEn !== event.valueVi) {
    return event.valueEn
  }
  // Auto-translate Watch Party event if user entered Vietnamese
  if (event.valueVi && (event.valueVi.includes('quy trình làm việc cơ bản của AI Agent') || event.valueVi.includes('Agent Hook'))) {
    return AWS_WATCHPARTY_VALUE_EN
  }
  // Auto-translate Werner Vogels Fireside Chat if user entered Vietnamese
  if (event.valueVi && (event.valueVi.includes('Frugal Architect') || event.valueVi.includes('Design for Failure') || event.valueVi.includes('Werner'))) {
    return AWS_WERNER_VALUE_EN
  }
  return event.valueEn || event.valueVi || ''
}

const BACKUP_STORAGE_KEY = 'fcaj_event_images_backup'

const saveImagesToBackup = (eventId: string, images: string[]) => {
  try {
    const raw = localStorage.getItem(BACKUP_STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : {}
    data[eventId] = images
    localStorage.setItem(BACKUP_STORAGE_KEY, JSON.stringify(data))
  } catch (err) {
    console.warn('Could not save to image backup:', err)
  }
}

const getImagesFromBackup = (eventId: string): string[] => {
  try {
    const raw = localStorage.getItem(BACKUP_STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data[eventId]) ? data[eventId] : []
  } catch {
    return []
  }
}

export default function EventsParticipated() {
  const { events, updateEvent, addEvent, deleteEvent, resetToTemplate } = useFcajReportStore()
  const { language } = useTranslation()
  const isVi = language === 'vi'

  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<EventItem | null>(null)
  const [imageUrlInput, setImageUrlInput] = useState('')
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [editLang, setEditLang] = useState<'vi' | 'en'>(isVi ? 'vi' : 'en')
  const [isUploadingImage, setIsUploadingImage] = useState(false)

  // Auto-heal on load: restore any lost event images from dedicated backup
  useEffect(() => {
    events.forEach(ev => {
      if (!ev.images || ev.images.length === 0) {
        const cached = getImagesFromBackup(ev.id)
        if (cached && cached.length > 0) {
          updateEvent(ev.id, { images: cached })
        }
      } else {
        saveImagesToBackup(ev.id, ev.images)
      }
    })
  }, [events, updateEvent])

  const handleDirectCardImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    eventId: string
  ) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const fileArray = Array.from(files)
    const newImages: string[] = []

    try {
      for (const file of fileArray) {
        if (file.size > 20 * 1024 * 1024) {
          toast.error(isVi ? `Ảnh ${file.name} vượt quá 20MB` : `Image ${file.name} exceeds 20MB limit`)
          continue
        }
        const compressed = await compressImageFile(file)
        if (compressed) {
          newImages.push(compressed)
        }
      }

      if (newImages.length > 0) {
        const targetEvent = events.find(ev => ev.id === eventId)
        const currentImages = targetEvent?.images || []
        const updatedImages = [...currentImages, ...newImages]

        updateEvent(eventId, { images: updatedImages })
        saveImagesToBackup(eventId, updatedImages)

        if (editingId === eventId) {
          setFormData(prev => prev ? { ...prev, images: updatedImages } : null)
        }

        toast.success(
          isVi
            ? `Đã thêm và tự động lưu ${newImages.length} ảnh sự kiện thành công ✓`
            : `Added and auto-saved ${newImages.length} event image(s) ✓`
        )
      }
    } catch (err) {
      console.error('Failed to process image file:', err)
      toast.error(isVi ? 'Không thể xử lý ảnh' : 'Failed to process image')
    } finally {
      e.target.value = ''
    }
  }

  const handleDirectDeleteImage = (eventId: string, imageIndex: number) => {
    const targetEvent = events.find(ev => ev.id === eventId)
    if (!targetEvent) return
    const updatedImages = (targetEvent.images || []).filter((_, idx) => idx !== imageIndex)

    updateEvent(eventId, { images: updatedImages })
    saveImagesToBackup(eventId, updatedImages)

    if (editingId === eventId) {
      setFormData(prev => prev ? { ...prev, images: updatedImages } : null)
    }
    toast.info(isVi ? 'Đã gỡ ảnh khỏi sự kiện' : 'Image removed')
  }

  const handleStartEdit = (event: EventItem) => {
    setEditingId(event.id)
    setFormData({ ...event, images: event.images ? [...event.images] : [] })
    setImageUrlInput('')
    setEditLang(isVi ? 'vi' : 'en')
  }

  const handleSave = () => {
    if (!formData || !editingId) return

    const updated = { ...formData }

    // Smart sync: ensure non-empty edits propagate to counterpart if it was untouched or default
    if (updated.contentVi?.includes('Tham dự phiên khai mạc') && (!updated.contentEn || updated.contentEn === DEFAULT_CONTENT_EN || updated.contentEn === updated.contentVi)) {
      updated.contentEn = AWS_WATCHPARTY_CONTENT_EN
    } else if (updated.contentVi?.includes('Werner') && (!updated.contentEn || updated.contentEn === DEFAULT_CONTENT_EN || updated.contentEn === updated.contentVi)) {
      updated.contentEn = AWS_WERNER_CONTENT_EN
    } else if (updated.contentVi && (!updated.contentEn || updated.contentEn === DEFAULT_CONTENT_EN)) {
      updated.contentEn = updated.contentVi
    }

    if (updated.valueVi?.includes('quy trình làm việc cơ bản của AI Agent') && (!updated.valueEn || updated.valueEn === DEFAULT_VALUE_EN || updated.valueEn === updated.valueVi)) {
      updated.valueEn = AWS_WATCHPARTY_VALUE_EN
    } else if (updated.valueVi?.includes('Frugal Architect') && (!updated.valueEn || updated.valueEn === DEFAULT_VALUE_EN || updated.valueEn === updated.valueVi)) {
      updated.valueEn = AWS_WERNER_VALUE_EN
    } else if (updated.valueVi && (!updated.valueEn || updated.valueEn === DEFAULT_VALUE_EN)) {
      updated.valueEn = updated.valueVi
    }

    if (updated.locationVi?.includes('Bitexco') && (!updated.locationEn || updated.locationEn === DEFAULT_LOCATION_EN || updated.locationEn === updated.locationVi)) {
      updated.locationEn = AWS_WATCHPARTY_LOCATION_EN
    } else if (updated.locationVi && (!updated.locationEn || updated.locationEn === DEFAULT_LOCATION_EN)) {
      updated.locationEn = updated.locationVi
    }

    if (updated.roleVi && (!updated.roleEn || updated.roleEn === DEFAULT_ROLE_EN)) {
      updated.roleEn = updated.roleVi
    }

    if (updated.contentEn && (!updated.contentVi || updated.contentVi === DEFAULT_CONTENT_VI)) {
      updated.contentVi = updated.contentEn
    }
    if (updated.valueEn && (!updated.valueVi || updated.valueVi === DEFAULT_VALUE_VI)) {
      updated.valueVi = updated.valueEn
    }
    if (updated.locationEn && (!updated.locationVi || updated.locationVi === DEFAULT_LOCATION_VI)) {
      updated.locationVi = updated.locationEn
    }
    if (updated.roleEn && (!updated.roleVi || updated.roleVi === DEFAULT_ROLE_VI)) {
      updated.roleVi = updated.roleEn
    }

    try {
      updateEvent(editingId, updated)
      saveImagesToBackup(editingId, updated.images || [])
      setEditingId(null)
      setFormData(null)
      setImageUrlInput('')
      toast.success(isVi ? 'Đã lưu thông tin sự kiện thành công ✓' : 'Event details saved successfully ✓')
    } catch (err) {
      console.error('Error saving event:', err)
      toast.error(
        isVi
          ? 'Lỗi lưu trữ! Dung lượng bộ nhớ trình duyệt có thể đã vượt quá hạn mức.'
          : 'Failed to save! Browser storage quota may be exceeded.'
      )
    }
  }

  const compressImageFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
        const reader = new FileReader()
        reader.onload = ev => resolve(ev.target?.result as string)
        reader.onerror = err => reject(err)
        reader.readAsDataURL(file)
        return
      }

      const reader = new FileReader()
      reader.onload = ev => {
        const img = new Image()
        img.onload = () => {
          const MAX_WIDTH = 1280
          const MAX_HEIGHT = 1280
          let width = img.width
          let height = img.height

          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round((height * MAX_WIDTH) / width)
              width = MAX_WIDTH
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round((width * MAX_HEIGHT) / height)
              height = MAX_HEIGHT
            }
          }

          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            resolve(ev.target?.result as string)
            return
          }
          ctx.drawImage(img, 0, 0, width, height)
          // Compress to JPEG with 0.72 quality (~60KB - 120KB per image)
          const compressed = canvas.toDataURL('image/jpeg', 0.72)
          resolve(compressed)
        }
        img.onerror = () => resolve(ev.target?.result as string)
        img.src = ev.target?.result as string
      }
      reader.onerror = err => reject(err)
      reader.readAsDataURL(file)
    })
  }

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0 || !formData) return

    const fileArray = Array.from(files)
    setIsUploadingImage(true)
    const newImages: string[] = []

    try {
      for (const file of fileArray) {
        if (file.size > 20 * 1024 * 1024) {
          toast.error(isVi ? `Ảnh ${file.name} vượt quá 20MB` : `Image ${file.name} exceeds 20MB limit`)
          continue
        }
        const compressed = await compressImageFile(file)
        if (compressed) {
          newImages.push(compressed)
        }
      }

      if (newImages.length > 0) {
        const updatedImages = [...(formData.images || []), ...newImages]
        setFormData(prev => prev ? {
          ...prev,
          images: updatedImages
        } : null)

        if (editingId) {
          updateEvent(editingId, { images: updatedImages })
          saveImagesToBackup(editingId, updatedImages)
        }

        toast.success(
          isVi
            ? `Đã thêm và tự động lưu ${newImages.length} ảnh sự kiện thành công ✓`
            : `Added and auto-saved ${newImages.length} event image(s) ✓`
        )
      }
    } catch (err) {
      console.error('Failed to process image file:', err)
      toast.error(isVi ? 'Không thể xử lý ảnh' : 'Failed to process image')
    } finally {
      setIsUploadingImage(false)
      e.target.value = ''
    }
  }

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim() || !formData) return
    const updatedImages = [...(formData.images || []), imageUrlInput.trim()]
    setFormData(prev => prev ? {
      ...prev,
      images: updatedImages
    } : null)
    setImageUrlInput('')

    if (editingId) {
      updateEvent(editingId, { images: updatedImages })
      saveImagesToBackup(editingId, updatedImages)
    }

    toast.success(isVi ? 'Đã thêm và lưu ảnh từ liên kết URL ✓' : 'Added & saved image from URL ✓')
  }

  const handleRemoveImage = (index: number) => {
    if (!formData) return
    const updatedImages = (formData.images || []).filter((_, idx) => idx !== index)
    setFormData(prev => prev ? {
      ...prev,
      images: updatedImages
    } : null)

    if (editingId) {
      updateEvent(editingId, { images: updatedImages })
      saveImagesToBackup(editingId, updatedImages)
    }

    toast.info(isVi ? 'Đã gỡ ảnh khỏi sự kiện' : 'Image removed')
  }

  const handleAddNew = () => {
    const newId = `event-${Date.now()}`
    const newEvent: EventItem = {
      id: newId,
      nameVi: `Sự kiện ${events.length + 1} - Tên hội thảo / workshop mới`,
      nameEn: `Event ${events.length + 1} - New Conference / Workshop`,
      time: '09:00 - ' + new Date().toLocaleDateString('vi-VN'),
      locationVi: 'Địa điểm tổ chức sự kiện...',
      locationEn: 'Event venue / online platform...',
      roleVi: 'Người tham dự',
      roleEn: 'Attendee',
      contentVi: 'Nội dung chính và các hoạt động công nghệ trong sự kiện...',
      contentEn: 'Key highlights, agenda topics, and hands-on activities...',
      valueVi: 'Giá trị và kiến thức học hỏi được áp dụng vào kỳ thực tập...',
      valueEn: 'Key learnings and insights gained during the event...',
    }
    addEvent(newEvent)
    setEditingId(newId)
    setFormData(newEvent)
    toast.success(isVi ? 'Đã thêm sự kiện mới ✓' : 'New event added ✓')
  }

  const handleDelete = (id: string) => {
    if (confirm(isVi ? 'Bạn có chắc muốn xóa sự kiện này?' : 'Delete this event?')) {
      deleteEvent(id)
      if (editingId === id) {
        setEditingId(null)
        setFormData(null)
      }
      toast.info(isVi ? 'Đã xóa sự kiện' : 'Event deleted')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* ── Section Header ───────────────────────────────────────── */}
      <ReportSectionHeader
        sectionNumber="4"
        title={isVi ? '4. Các Sự Kiện Đã Tham Gia' : '4. Events Participated'}
        subtitle={
          isVi
            ? 'Chi tiết các hội thảo công nghệ, AWS Community Day và workshop chuyên môn đã tham gia.'
            : 'Details of tech summits, AWS Community Days, and specialized workshops attended.'
        }
      />


      {/* ── Event Cards Deck ─────────────────────────────────────── */}
      <div className="space-y-6">
        {events.map((event, idx) => {
          const isCurrentlyEditing = editingId === event.id && formData

          return (
            <div
              key={event.id}
              className="bg-card border border-border/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs hover:shadow-soft transition-all duration-200"
            >
              {isCurrentlyEditing ? (
                /* ── Edit Form Mode ────────────────────────────── */
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-border/80">
                    <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                      <Edit3 className="w-4 h-4 text-primary" />
                      <span>{isVi ? `Chỉnh sửa sự kiện #${idx + 1}` : `Edit Event #${idx + 1}`}</span>
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null)
                          setFormData(null)
                        }}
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
                        <span>{isVi ? 'Lưu sự kiện' : 'Save'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Language sub-tab switcher for editing */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/60">
                    <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-xl border border-border/70">
                      <button
                        type="button"
                        onClick={() => setEditLang('vi')}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5',
                          editLang === 'vi'
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        <span>🇻🇳 Tiếng Việt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditLang('en')}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5',
                          editLang === 'en'
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        <span>🇬🇧 English</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!formData) return
                        if (editLang === 'vi') {
                          const translatedContent = formData.contentVi?.includes('Tham dự phiên khai mạc')
                            ? AWS_WATCHPARTY_CONTENT_EN
                            : formData.contentVi
                          const translatedValue = formData.valueVi?.includes('quy trình làm việc cơ bản của AI Agent')
                            ? AWS_WATCHPARTY_VALUE_EN
                            : formData.valueVi
                          const translatedLocation = formData.locationVi?.includes('Bitexco')
                            ? AWS_WATCHPARTY_LOCATION_EN
                            : formData.locationVi

                          setFormData({
                            ...formData,
                            nameEn: formData.nameEn || formData.nameVi,
                            locationEn: translatedLocation,
                            roleEn: formData.roleEn || 'Attendee',
                            contentEn: translatedContent,
                            valueEn: translatedValue,
                          })
                          toast.success(isVi ? 'Đã dịch & đồng bộ sang Tiếng Anh chuẩn ✓' : 'Translated & synced to English ✓')
                        } else {
                          setFormData({
                            ...formData,
                            nameVi: formData.nameEn || formData.nameVi,
                            locationVi: formData.locationEn || formData.locationVi,
                            roleVi: formData.roleEn || formData.roleVi,
                            contentVi: formData.contentEn || formData.contentVi,
                            valueVi: formData.valueEn || formData.valueVi,
                          })
                          toast.success(isVi ? 'Đã đồng bộ sang Tiếng Việt ✓' : 'Synced content to Vietnamese ✓')
                        }
                      }}
                      className="btn-secondary text-xs"
                      title={isVi ? 'Sao chép / dịch nội dung sang ngôn ngữ còn lại' : 'Translate / sync to the other language'}
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-primary" />
                      <span>{editLang === 'vi' ? 'Dịch & đồng bộ sang Tiếng Anh' : 'Sync to Vietnamese'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">
                        {editLang === 'vi' ? 'Tên sự kiện (Tiếng Việt)' : 'Event Name (English)'}
                      </label>
                      <input
                        type="text"
                        value={editLang === 'vi' ? formData.nameVi : formData.nameEn}
                        onChange={e => {
                          if (editLang === 'vi') setFormData({ ...formData, nameVi: e.target.value })
                          else setFormData({ ...formData, nameEn: e.target.value })
                        }}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">
                        {editLang === 'vi' ? 'Tên sự kiện (Tiếng Anh - dự phòng)' : 'Event Name (Vietnamese - backup)'}
                      </label>
                      <input
                        type="text"
                        value={editLang === 'vi' ? formData.nameEn : formData.nameVi}
                        onChange={e => {
                          if (editLang === 'vi') setFormData({ ...formData, nameEn: e.target.value })
                          else setFormData({ ...formData, nameVi: e.target.value })
                        }}
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Responsive Edit Grid for Time, Location, Role */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="form-label">{isVi ? 'Thời gian diễn ra' : 'Time'}</label>
                      <input
                        type="text"
                        value={formData.time}
                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                        className="form-input"
                        placeholder="08:30 - 15/09/2025"
                      />
                    </div>
                    <div>
                      <label className="form-label">{editLang === 'vi' ? 'Địa điểm tổ chức' : 'Location'}</label>
                      <input
                        type="text"
                        value={editLang === 'vi' ? formData.locationVi : formData.locationEn}
                        onChange={e => {
                          if (editLang === 'vi') setFormData({ ...formData, locationVi: e.target.value })
                          else setFormData({ ...formData, locationEn: e.target.value })
                        }}
                        className="form-input"
                        placeholder={editLang === 'vi' ? 'Tòa nhà Bitexco / Online' : 'Bitexco Tower / Online'}
                      />
                    </div>
                    <div>
                      <label className="form-label">{editLang === 'vi' ? 'Vai trò tham gia' : 'Role'}</label>
                      <input
                        type="text"
                        value={editLang === 'vi' ? formData.roleVi : formData.roleEn}
                        onChange={e => {
                          if (editLang === 'vi') setFormData({ ...formData, roleVi: e.target.value })
                          else setFormData({ ...formData, roleEn: e.target.value })
                        }}
                        className="form-input"
                        placeholder={editLang === 'vi' ? 'Người tham dự' : 'Attendee'}
                      />
                    </div>
                  </div>

                  {/* Link & Speakers Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label flex items-center gap-1">
                        <LinkIcon className="w-3.5 h-3.5 text-primary" />
                        <span>{isVi ? 'Liên kết sự kiện' : 'Event Link (URL)'}</span>
                      </label>
                      <input
                        type="url"
                        value={formData.link || ''}
                        onChange={e => setFormData({ ...formData, link: e.target.value })}
                        className="form-input"
                        placeholder="https://luma.com/..."
                      />
                    </div>
                    <div>
                      <label className="form-label flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5 text-primary" />
                        <span>{isVi ? 'Danh sách diễn giả (phân cách bằng dấu phẩy)' : 'Speakers (comma separated)'}</span>
                      </label>
                      <input
                        type="text"
                        value={formData.speakers?.join(', ') || ''}
                        onChange={e => setFormData({
                          ...formData,
                          speakers: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        })}
                        className="form-input"
                        placeholder="Dr. Werner Vogels, Huỳnh Hoàng Long"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">
                      {editLang === 'vi'
                        ? 'Nội dung và hoạt động chính (Tiếng Việt)'
                        : 'Key Highlights & Agenda (English)'}
                    </label>
                    <textarea
                      rows={4}
                      value={editLang === 'vi' ? formData.contentVi : formData.contentEn}
                      onChange={e => {
                        if (editLang === 'vi') setFormData({ ...formData, contentVi: e.target.value })
                        else setFormData({ ...formData, contentEn: e.target.value })
                      }}
                      className="form-textarea"
                    />
                  </div>

                  <div>
                    <label className="form-label">
                      {editLang === 'vi'
                        ? 'Kết quả và giá trị học hỏi được (Tiếng Việt)'
                        : 'Outcomes & Value Acquired (English)'}
                    </label>
                    <textarea
                      rows={3}
                      value={editLang === 'vi' ? formData.valueVi : formData.valueEn}
                      onChange={e => {
                        if (editLang === 'vi') setFormData({ ...formData, valueVi: e.target.value })
                        else setFormData({ ...formData, valueEn: e.target.value })
                      }}
                      className="form-textarea"
                    />
                  </div>

                  {/* ── Event Images Management ─────────────────── */}
                  <div className="space-y-3 pt-2 border-t border-border/80">
                    <label className="form-label flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-bold">
                        <ImageIcon className="w-4 h-4 text-primary" />
                        <span>{isVi ? 'Hình ảnh minh chứng sự kiện' : 'Event Photos & Evidence'}</span>
                      </span>
                      <span className="text-xs text-muted-foreground font-normal">
                        {isVi ? 'Tự động nén & lưu bền vững (Tối đa 20MB/ảnh)' : 'Auto-compressed & stored locally (Up to 20MB/image)'}
                      </span>
                    </label>

                    {/* Upload Dropzone & URL Input Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Local File Upload Button / Area */}
                      <label className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-border hover:border-primary/60 bg-muted/20 hover:bg-muted/40 cursor-pointer transition-all duration-200 group">
                        {isUploadingImage ? (
                          <div className="flex flex-col items-center justify-center py-1">
                            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mb-1.5" />
                            <span className="text-xs text-primary font-medium">
                              {isVi ? 'Đang nén và tối ưu hóa ảnh...' : 'Optimizing and compressing...'}
                            </span>
                          </div>
                        ) : (
                          <>
                            <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors mb-1.5" />
                            <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                              {isVi ? 'Tải ảnh từ máy tính' : 'Upload from device'}
                            </span>
                            <span className="text-[11px] text-muted-foreground mt-0.5">
                              {isVi ? 'PNG, JPG, WebP, GIF (Chọn nhiều ảnh)' : 'PNG, JPG, WebP, GIF (Multi-select)'}
                            </span>
                          </>
                        )}
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          disabled={isUploadingImage}
                          onChange={handleImageFileUpload}
                          className="hidden"
                        />
                      </label>

                      {/* URL Input Box */}
                      <div className="flex flex-col justify-center p-3 rounded-xl border border-border/70 bg-muted/15 space-y-2">
                        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                          <LinkIcon className="w-3.5 h-3.5 text-primary" />
                          <span>{isVi ? 'Hoặc chèn từ link URL ảnh' : 'Or insert from image URL'}</span>
                        </span>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            value={imageUrlInput}
                            onChange={e => setImageUrlInput(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                handleAddImageUrl()
                              }
                            }}
                            placeholder="https://example.com/photo.jpg"
                            className="form-input text-xs py-1.5"
                          />
                          <button
                            type="button"
                            onClick={handleAddImageUrl}
                            disabled={!imageUrlInput.trim()}
                            className="btn-secondary text-xs px-3 shrink-0 disabled:opacity-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Thêm' : 'Add'}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Thumbnail Preview Grid in Edit Mode */}
                    {formData.images && formData.images.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs font-semibold text-muted-foreground">
                          {isVi ? `Ảnh đã đính kèm (${formData.images.length}):` : `Attached photos (${formData.images.length}):`}
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                          {formData.images.map((img, i) => (
                            <div
                              key={i}
                              className="relative group rounded-xl overflow-hidden border border-border bg-black/10 aspect-video shadow-xs"
                            >
                              <img
                                src={img}
                                alt={`Event attachment ${i + 1}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 p-1">
                                <button
                                  type="button"
                                  onClick={() => setPreviewImage(img)}
                                  className="p-1.5 rounded-lg bg-black/60 text-white hover:bg-black/90 transition-colors"
                                  title={isVi ? 'Xem ảnh' : 'Preview'}
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveImage(i)}
                                  className="p-1.5 rounded-lg bg-red-600/80 text-white hover:bg-red-700 transition-colors"
                                  title={isVi ? 'Xóa ảnh' : 'Delete'}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2.5 pt-3 border-t border-border/80">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null)
                        setFormData(null)
                      }}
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
                      <span>{isVi ? 'Lưu sự kiện' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* ── Card View Mode ────────────────────────────── */
                <>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {isVi ? `Sự kiện ${idx + 1}` : `Event ${idx + 1}`}
                        </span>
                        {event.link && (
                          <a
                            href={event.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20 border border-sky-500/25 transition-all shadow-2xs hover:scale-102"
                            title={event.link}
                          >
                            <LinkIcon className="w-3 h-3" />
                            <span>{event.link.includes('luma.com') ? 'Luma: Fireside Chat' : (isVi ? 'Liên kết sự kiện' : 'Event Link')}</span>
                          </a>
                        )}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-snug">
                        {getEffectiveName(event, isVi)}
                      </h2>
                      {event.speakers && event.speakers.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
                            <UserCheck className="w-3 h-3 text-primary" />
                            <span>{isVi ? 'Diễn giả:' : 'Speakers:'}</span>
                          </span>
                          {event.speakers.map((sp, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-primary/5 text-foreground/90 border border-primary/15"
                            >
                              {sp}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(event)}
                        className="btn-secondary text-xs flex items-center gap-1.5 hover:border-primary/50 transition-all shadow-xs"
                        title={isVi ? 'Chỉnh sửa sự kiện & đính kèm ảnh' : 'Edit event & manage photos'}
                      >
                        <Edit3 className="w-3.5 h-3.5 text-primary" />
                        <span>{isVi ? 'Chỉnh sửa' : 'Edit'}</span>
                      </button>
                    </div>
                  </div>

                  {/* ── Metadata Row: FIX LOCATION & ROLE COLLISION BUG ──── */}
                  {/* Using responsive 1-to-3 grid with natural wrap and leading-snug */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                    {/* Time Tile */}
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/60">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                          {isVi ? 'Thời gian' : 'Time'}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-foreground mt-0.5 break-words whitespace-normal leading-snug">
                          {event.time}
                        </p>
                      </div>
                    </div>

                    {/* Location Tile (Fixed: No truncate, allows wrapping) */}
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/60">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                          {isVi ? 'Địa điểm' : 'Location'}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-foreground mt-0.5 break-words whitespace-normal leading-snug">
                          {getEffectiveLocation(event, isVi)}
                        </p>
                      </div>
                    </div>

                    {/* Role Tile (Fixed: Independent box, clean wrapping) */}
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/60 sm:col-span-2 md:col-span-1">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                          {isVi ? 'Vai trò' : 'Role'}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-foreground mt-0.5 break-words whitespace-normal leading-snug">
                          {getEffectiveRole(event, isVi)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Highlights Content */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        <span>{isVi ? 'Nội dung và hoạt động nổi bật' : 'Key Highlights & Agenda'}</span>
                      </h4>
                    </div>
                    <div className="rounded-2xl bg-muted/20 border border-border/70 p-4 sm:p-5 space-y-3">
                      {parseStructuredPoints(getEffectiveContent(event, isVi)).map((item, i) => {
                        if (item.type === 'sub') {
                          return (
                            <div key={i} className="flex items-start gap-2.5 pl-4 sm:pl-6 py-0.5 border-l-2 border-primary/25 ml-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 mt-2" />
                              <div className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                                {item.title && <strong className="font-semibold text-foreground mr-1.5">{item.title}</strong>}
                                <span>{item.body}</span>
                              </div>
                            </div>
                          )
                        }

                        if (item.type === 'main') {
                          return (
                            <div key={i} className="flex items-start gap-3">
                              <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2 ring-4 ring-primary/10" />
                              <div className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                                {item.title && <strong className="font-semibold text-foreground mr-1.5">{item.title}</strong>}
                                <span>{item.body}</span>
                              </div>
                            </div>
                          )
                        }

                        return (
                          <p key={i} className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                            {item.title && <strong className="font-semibold text-foreground mr-1.5">{item.title}</strong>}
                            <span>{item.body}</span>
                          </p>
                        )
                      })}
                    </div>
                  </div>

                  {/* Outcomes & Learnings */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>{isVi ? 'Kết quả & Giá trị đạt được' : 'Outcomes & Value Acquired'}</span>
                      </h4>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {isVi ? 'Thu hoạch chuyên môn' : 'Key Learnings'}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/25 p-4 sm:p-5 space-y-2.5 shadow-xs">
                      {parseStructuredPoints(getEffectiveValue(event, isVi)).map((item, i) => {
                        if (item.type === 'sub') {
                          return (
                            <div key={i} className="flex items-start gap-2.5 pl-6 sm:pl-8 py-1">
                              <div className="w-4 h-4 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                                +
                              </div>
                              <div className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200/90 leading-relaxed">
                                {item.title && <strong className="font-bold text-foreground mr-1.5">{item.title}</strong>}
                                <span>{item.body}</span>
                              </div>
                            </div>
                          )
                        }

                        if (item.type === 'main') {
                          return (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-3 rounded-xl bg-card/85 dark:bg-card/50 border border-emerald-500/20 shadow-2xs hover:border-emerald-500/40 transition-colors"
                            >
                              <div className="w-5 h-5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </div>
                              <div className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed flex-1">
                                {item.title && (
                                  <strong className="font-bold text-foreground block sm:inline sm:mr-1.5">
                                    {item.title}
                                  </strong>
                                )}
                                <span>{item.body}</span>
                              </div>
                            </div>
                          )
                        }

                        return (
                          <p key={i} className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed p-2">
                            {item.title && <strong className="font-bold text-foreground mr-1.5">{item.title}</strong>}
                            <span>{item.body}</span>
                          </p>
                        )
                      })}
                    </div>
                  </div>

                  {/* Event Images Gallery & Direct Quick-Upload */}
                  <div className="space-y-3 pt-2 border-t border-border/70">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-primary" />
                        <span>
                          {isVi
                            ? `Hình ảnh sự kiện ${event.images?.length ? `(${event.images.length})` : ''}`
                            : `Event Photos ${event.images?.length ? `(${event.images.length})` : ''}`}
                        </span>
                      </h4>

                      {/* Direct attach photo button right on card */}
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20 transition-all cursor-pointer shadow-2xs hover:scale-102">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isVi ? 'Đính kèm ảnh' : 'Attach photo'}</span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(e) => handleDirectCardImageUpload(e, event.id)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {event.images && event.images.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {event.images.map((img, i) => (
                          <div
                            key={i}
                            className="relative group rounded-xl overflow-hidden border border-border/80 bg-muted/20 aspect-video shadow-xs hover:shadow-soft transition-all duration-200"
                          >
                            <img
                              src={img}
                              alt={`${event.nameVi} - photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 cursor-pointer"
                              onClick={() => setPreviewImage(img)}
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => setPreviewImage(img)}
                                className="p-1.5 rounded-lg bg-black/60 text-white hover:bg-black/90 transition-colors"
                                title={isVi ? 'Xem ảnh phóng to' : 'Preview'}
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDirectDeleteImage(event.id, i)}
                                className="p-1.5 rounded-lg bg-red-600/80 text-white hover:bg-red-700 transition-colors"
                                title={isVi ? 'Xóa ảnh này' : 'Delete photo'}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-2.5 p-4 rounded-xl border-2 border-dashed border-border/80 hover:border-primary/50 bg-muted/10 hover:bg-muted/25 cursor-pointer transition-all group">
                        <Upload className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors font-medium">
                          {isVi
                            ? 'Bấm vào đây để tải ảnh sự kiện lên (Tự động nén & lưu vĩnh cửu tức thì)'
                            : 'Click here to upload event photos (Auto-compressed & instantly saved)'}
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(e) => handleDirectCardImageUpload(e, event.id)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* ── Lightbox Preview Modal ─────────────────────────────── */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 p-1.5 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
              title={isVi ? 'Đóng' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={previewImage}
              alt="Enlarged preview"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
      {/* ── Report Page Prev/Next Navigation ── */}
      <ReportNavigation />
    </div>
  )
}
