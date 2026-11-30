import React, { Component, ErrorInfo, ReactNode } from 'react'
import { AlertCircle, RotateCcw, Home } from 'lucide-react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-card border border-destructive/30 rounded-2xl p-6 shadow-soft text-center space-y-4 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Đã xảy ra lỗi hiển thị</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {this.state.error?.message || 'Có lỗi bất ngờ khi tải nội dung này.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Tải lại trang
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem('fcaj_report_custom_data_v2')
                    localStorage.removeItem('worklog-app-store')
                  } catch {}
                  window.location.reload()
                }}
                className="px-3.5 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 rounded-xl text-xs font-semibold hover:bg-amber-500/20 flex items-center gap-1.5 transition-colors"
                title="Xóa cache cũ và nạp dữ liệu chuẩn mới nhất"
              >
                <span>Khôi phục dữ liệu chuẩn</span>
              </button>
              <a
                href="/profile"
                className="px-4 py-2 bg-muted text-foreground rounded-xl text-xs font-semibold hover:bg-muted/80 flex items-center gap-1.5 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                Về trang chủ
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
