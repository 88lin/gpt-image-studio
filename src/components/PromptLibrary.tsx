import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useDialogLayer } from '../hooks/useDialogLayer'
import { useStore } from '../store'
import { CloseIcon, SpinnerIcon } from './icons'

type PromptLibraryComponent = typeof import('./PromptLibraryModal').default

export default function PromptLibrary() {
  const open = useStore((s) => s.showPromptLibrary)
  const setOpen = useStore((s) => s.setShowPromptLibrary)
  const [Library, setLibrary] = useState<PromptLibraryComponent | null>(null)
  const [failed, setFailed] = useState(false)
  const close = () => setOpen(false)
  const layer = useDialogLayer(close, 'app-dialogs', open && !Library)

  useEffect(() => {
    if (!open || Library || failed) return
    let cancelled = false
    import('./PromptLibraryModal')
      .then((module) => {
        if (!cancelled) setLibrary(() => module.default)
      })
      .catch((err) => {
        if (cancelled) return
        console.warn('提示词模板库加载失败：', err)
        setFailed(true)
      })
    return () => { cancelled = true }
  }, [open, Library, failed])

  // 保留弹窗实例，让筛选条件和滚动位置在重新打开时能够恢复。
  if (Library) return <Library />
  if (!open) return null

  return createPortal(
    <div className="modal-shell" data-no-drag-select onClick={close}>
      <div className="modal-backdrop" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="提示词模板库"
        className="relative z-10 w-full max-w-sm modal-panel p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close absolute right-3 top-3" aria-label="关闭" onClick={close}>
          <CloseIcon className="h-5 w-5" />
        </button>
        {failed ? (
          <div className="flex flex-col items-center gap-3 py-6 text-sm text-fg-muted">
            <p role="alert">模板库加载失败，请刷新页面后重试</p>
            <button type="button" className="rounded-lg btn-primary px-3 py-1.5" onClick={() => window.location.reload()}>刷新页面</button>
          </div>
        ) : (
          <p role="status" className="flex items-center justify-center gap-2 py-6 text-sm text-fg-muted">
            <SpinnerIcon aria-hidden="true" className="h-4 w-4 animate-spin" />
            正在加载模板库…
          </p>
        )}
      </div>
    </div>,
    layer,
  )
}
