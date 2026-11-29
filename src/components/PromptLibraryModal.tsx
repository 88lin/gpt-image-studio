import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BUILT_IN_PROMPT_TEMPLATES,
  IMAGE2HUB_PROMPT_TEMPLATE_CATEGORIES,
  PROMPT_TEMPLATE_CATEGORIES,
  getPromptTemplateSubcategories,
  searchPromptTemplates,
  type PromptTemplate,
  type PromptTemplateCategory,
  type PromptTemplateSubcategory,
} from '../lib/promptTemplates'
import { copyTextToClipboard, getClipboardFailureMessage } from '../lib/clipboard'
import { useStore } from '../store'
import { useDialogLayer } from '../hooks/useDialogLayer'
import { CloseIcon, CopyIcon } from './icons'
import { PromptTemplateImage } from './PromptTemplateImage'

const ALL_CATEGORY = '全部' as const
type CategoryFilter = typeof ALL_CATEGORY | PromptTemplateCategory
const ALL_SUBCATEGORY = '全部细分' as const
type SubcategoryFilter = typeof ALL_SUBCATEGORY | PromptTemplateSubcategory
const TEMPLATE_PAGE_SIZE = 48
const DESKTOP_QUERY = '(min-width: 64rem)'
const CATEGORY_GROUPS = [
  { label: 'Image2Hub 分类', categories: IMAGE2HUB_PROMPT_TEMPLATE_CATEGORIES },
  { label: '按用途分类', categories: PROMPT_TEMPLATE_CATEGORIES.slice(IMAGE2HUB_PROMPT_TEMPLATE_CATEGORIES.length) },
]

function focusPromptInput() {
  window.requestAnimationFrame(() => {
    document.querySelector<HTMLElement>('[data-prompt-input]')?.focus()
  })
}

function TemplateBadge({ children, tone = 'default' }: { children: string; tone?: 'default' | 'warm' | 'ink' }) {
  const toneClass =
    tone === 'warm'
      ? 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300'
      : tone === 'ink'
        ? 'bg-zinc-900 text-zinc-50 dark:bg-white/[0.08] dark:text-zinc-200'
        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'

  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-1 text-[11px] font-semibold leading-none ${toneClass}`}>
      {children}
    </span>
  )
}

function SearchIcon() {
  return (
    <svg className="h-4 w-4 text-zinc-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
    </svg>
  )
}

function ApplyIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  )
}

function AppendIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

function ZoomInIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </svg>
  )
}

function TemplatePreviewImage({
  src,
  alt,
  className = '',
  fit = 'cover',
  eager = false,
}: {
  src?: string
  alt?: string
  className?: string
  fit?: 'cover' | 'contain'
  eager?: boolean
}) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-400 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-500 ${className}`}>
        无示例图
      </div>
    )
  }

  return (
    <PromptTemplateImage
      src={src}
      alt={alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  )
}

function TemplateDetailPanel({
  template,
  compact = false,
  onApply,
  onAppend,
  onCopy,
  onZoom,
  onClose,
}: {
  template: PromptTemplate
  compact?: boolean
  onApply: (template: PromptTemplate) => void
  onAppend: (template: PromptTemplate) => void
  onCopy: (template: PromptTemplate) => void
  onZoom: (template: PromptTemplate) => void
  onClose?: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const showSubcategoryBadge = template.subcategory !== template.category

  useLayoutEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [template.id])

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {compact && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-full bg-white text-zinc-600 transition hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          aria-label="关闭模板详情"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      )}

      <div ref={contentRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 [scrollbar-gutter:stable] lg:p-5">
        <div className={`mb-3 ${compact ? 'pr-10' : ''}`}>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <TemplateBadge>{template.category}</TemplateBadge>
            {showSubcategoryBadge && <TemplateBadge tone="ink">{template.subcategory}</TemplateBadge>}
            <TemplateBadge tone="warm">{template.recommendedSize}</TemplateBadge>
          </div>
          <h3 className={`${compact ? 'text-lg' : 'text-xl'} font-bold leading-tight text-zinc-950 dark:text-zinc-50`}>{template.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{template.description}</p>
        </div>

        {template.imageUrl ? (
          <button
            type="button"
            onClick={() => onZoom(template)}
            className={`relative mx-auto flex w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition hover:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-white/[0.12] dark:bg-zinc-950 dark:hover:border-emerald-400 ${
              compact ? 'h-[min(31dvh,18rem)]' : 'h-[min(39dvh,23rem)]'
            }`}
            aria-label="放大查看示例图"
          >
            <TemplatePreviewImage
              src={template.imageUrl}
              alt={template.imageAlt ?? template.title}
              fit="contain"
              eager
            />
            <span className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-zinc-950/80 text-white dark:bg-white/90 dark:text-zinc-950" aria-hidden="true">
              <ZoomInIcon />
            </span>
          </button>
        ) : (
          <TemplatePreviewImage className="min-h-24" />
        )}

        <div className="mt-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">提示词</h4>
            <div className="flex flex-wrap items-center gap-x-3">
              <button
                type="button"
                onClick={() => onCopy(template)}
                className="flex min-h-9 items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline dark:text-emerald-300"
              >
                <CopyIcon className="size-4" />
                复制提示词
              </button>
              {template.sourceUrl && (
                <a
                  href={template.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center text-sm text-zinc-600 hover:underline dark:text-zinc-300"
                >
                  查看原帖
                </a>
              )}
            </div>
          </div>
          <div
            data-selectable-text
            className="whitespace-pre-wrap rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm leading-relaxed text-zinc-800 [overflow-wrap:anywhere] dark:border-white/[0.1] dark:bg-zinc-950/70 dark:text-zinc-200"
          >
            {template.prompt}
          </div>
        </div>

        {template.tips.length > 0 && (
          <div className="mt-4">
            <h4 className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">使用提示</h4>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {template.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
        )}
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-zinc-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-white/[0.1] dark:bg-zinc-900 lg:px-5">
        <button
          type="button"
          onClick={() => onApply(template)}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-2 text-sm font-semibold text-white transition hover:bg-emerald-800 dark:bg-emerald-400 dark:text-emerald-950 dark:hover:bg-emerald-300"
        >
          <ApplyIcon />
          填入提示词
        </button>
        <button
          type="button"
          onClick={() => onAppend(template)}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.1]"
        >
          <AppendIcon />
          追加到末尾
        </button>
      </div>
    </div>
  )
}

export default function PromptLibraryModal() {
  const showPromptLibrary = useStore((s) => s.showPromptLibrary)
  const setShowPromptLibrary = useStore((s) => s.setShowPromptLibrary)
  const prompt = useStore((s) => s.prompt)
  const setPrompt = useStore((s) => s.setPrompt)
  const showToast = useStore((s) => s.showToast)
  const setConfirmDialog = useStore((s) => s.setConfirmDialog)

  const listRef = useRef<HTMLDivElement>(null)
  const loadMoreRef = useRef<HTMLButtonElement>(null)
  const previewRef = useRef<HTMLElement>(null)
  const listScrollTop = useRef(0)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>(ALL_CATEGORY)
  const [subcategory, setSubcategory] = useState<SubcategoryFilter>(ALL_SUBCATEGORY)
  const [selectedId, setSelectedId] = useState('')
  const [mobileDetailId, setMobileDetailId] = useState<string | null>(null)
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null)
  const [isMobile, setIsMobile] = useState(() => !window.matchMedia(DESKTOP_QUERY).matches)
  const [visibleCount, setVisibleCount] = useState(TEMPLATE_PAGE_SIZE)

  const resetList = () => {
    listScrollTop.current = 0
    if (listRef.current) listRef.current.scrollTop = 0
    setVisibleCount(TEMPLATE_PAGE_SIZE)
    setSelectedId('')
  }
  const changeCategory = (nextCategory: CategoryFilter) => {
    if (nextCategory === category && subcategory === ALL_SUBCATEGORY) return
    setCategory(nextCategory)
    setSubcategory(ALL_SUBCATEGORY)
    resetList()
  }
  const close = () => {
    listScrollTop.current = listRef.current?.scrollTop ?? listScrollTop.current
    setZoomImage(null)
    setMobileDetailId(null)
    setShowPromptLibrary(false)
  }
  const closeZoomImage = () => setZoomImage(null)
  const closeMobileDetail = () => setMobileDetailId(null)

  const searchedTemplates = useMemo(() => searchPromptTemplates(query), [query])
  const availableSubcategories = useMemo(() => getPromptTemplateSubcategories(category), [category])
  const categoryTemplates = useMemo(
    () => category === ALL_CATEGORY ? searchedTemplates : searchedTemplates.filter((template) => template.category === category),
    [category, searchedTemplates],
  )
  const filteredTemplates = useMemo(
    () => subcategory === ALL_SUBCATEGORY ? categoryTemplates : categoryTemplates.filter((template) => template.subcategory === subcategory),
    [categoryTemplates, subcategory],
  )
  const categoryCounts = useMemo(() => {
    const counts = new Map<PromptTemplateCategory, number>()
    for (const template of searchedTemplates) {
      counts.set(template.category, (counts.get(template.category) ?? 0) + 1)
    }
    return counts
  }, [searchedTemplates])
  const subcategoryCounts = useMemo(() => {
    const counts = new Map<PromptTemplateSubcategory, number>()
    for (const template of categoryTemplates) {
      counts.set(template.subcategory, (counts.get(template.subcategory) ?? 0) + 1)
    }
    return counts
  }, [categoryTemplates])

  const selectedTemplate = filteredTemplates.find((template) => template.id === selectedId) ?? filteredTemplates[0]
  const mobileDetailTemplate = isMobile ? filteredTemplates.find((template) => template.id === mobileDetailId) : undefined
  const layer = useDialogLayer(close, 'app-dialogs', showPromptLibrary)
  const detailLayer = useDialogLayer(closeMobileDetail, 'app-dialogs', showPromptLibrary && !!mobileDetailTemplate)
  const zoomLayer = useDialogLayer(closeZoomImage, 'app-dialogs', showPromptLibrary && !!zoomImage)
  const openZoomImage = (template: PromptTemplate) => {
    if (template.imageUrl) setZoomImage({ src: template.imageUrl, alt: template.imageAlt ?? template.title })
  }

  useLayoutEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listScrollTop.current
  }, [showPromptLibrary])

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      setIsMobile(!event.matches)
      if (event.matches) setMobileDetailId(null)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const hasMore = visibleCount < filteredTemplates.length
  useEffect(() => {
    const button = loadMoreRef.current
    if (!hasMore || !button) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setVisibleCount((count) => Math.max(count, visibleCount + TEMPLATE_PAGE_SIZE))
    }, { root: listRef.current, rootMargin: '0px 0px 320px' })
    observer.observe(button)
    return () => observer.disconnect()
  }, [filteredTemplates, hasMore, showPromptLibrary, visibleCount])

  const applyTemplate = (template: PromptTemplate) => {
    const writeTemplate = () => {
      setPrompt(template.prompt)
      close()
      showToast('已填入模板', 'success')
      focusPromptInput()
    }

    if (prompt.trim()) {
      setConfirmDialog({
        title: '替换当前提示词',
        message: '当前输入框已有内容，确定要用模板替换吗？',
        confirmText: '替换',
        tone: 'warning',
        action: writeTemplate,
      })
      return
    }

    writeTemplate()
  }

  const appendTemplate = (template: PromptTemplate) => {
    setPrompt(prompt.trim() ? `${prompt.trimEnd()}\n\n${template.prompt}` : template.prompt)
    close()
    showToast('已追加模板', 'success')
    focusPromptInput()
  }

  const copyTemplatePrompt = async (template: PromptTemplate) => {
    try {
      await copyTextToClipboard(template.prompt)
      showToast('模板提示词已复制', 'success')
    } catch (err) {
      showToast(getClipboardFailureMessage('复制失败', err), 'error')
    }
  }

  if (!showPromptLibrary) return null

  const selectClass = 'min-h-11 min-w-0 rounded-lg border border-zinc-300 bg-white px-2 text-sm text-zinc-800 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-white/[0.15] dark:bg-zinc-900 dark:text-zinc-100'
  const detailActions = {
    onApply: applyTemplate,
    onAppend: appendTemplate,
    onCopy: copyTemplatePrompt,
    onZoom: openZoomImage,
  }

  return (
    <>
      {createPortal(
        <div
          data-no-drag-select
          role="dialog"
          aria-modal="true"
          aria-labelledby="prompt-library-title"
          className="fixed inset-0 flex flex-col bg-[#f8faf5] dark:bg-zinc-950"
          style={{ paddingTop: 'var(--safe-area-top)' }}
        >
          <header className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 border-b border-zinc-200 bg-white px-3 pb-2 pt-1 dark:border-white/[0.1] dark:bg-zinc-900 sm:px-5 lg:grid-cols-[168px_minmax(0,32rem)_1fr_auto] lg:gap-x-4 lg:py-2">
            <h2 id="prompt-library-title" className="text-base font-semibold text-zinc-950 dark:text-white lg:text-lg">提示词模板库</h2>
            <label className="col-span-2 row-start-2 flex min-h-11 min-w-0 items-center gap-2 rounded-xl border border-zinc-300 bg-zinc-50 px-3 focus-within:border-emerald-600 dark:border-white/[0.15] dark:bg-zinc-950 dark:focus-within:border-emerald-400 lg:col-span-1 lg:row-start-auto">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  resetList()
                }}
                placeholder="搜索模板，如：韩国 胶片"
                className="min-w-0 flex-1 bg-transparent text-base text-zinc-900 outline-none placeholder:text-zinc-600 dark:text-zinc-100 dark:placeholder:text-zinc-400 lg:text-sm"
                aria-label="搜索模板"
              />
            </label>
            <button
              type="button"
              onClick={close}
              className="col-start-2 row-start-1 grid size-11 place-items-center rounded-full text-zinc-600 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.08] lg:col-start-4"
              aria-label="关闭模板库"
            >
              <CloseIcon className="size-5" />
            </button>
          </header>

          <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[184px_minmax(0,1fr)_minmax(290px,30%)]">
            <aside className="hidden min-h-0 overflow-y-auto overscroll-contain border-r border-zinc-200 bg-[#eef4ec]/70 p-3 dark:border-white/[0.1] dark:bg-white/[0.02] lg:block">
              <nav aria-label="模板分类">
                {[{ label: '', categories: [ALL_CATEGORY] }, ...CATEGORY_GROUPS].map((group) => (
                  <div key={group.label} className="mb-2 last:mb-0">
                    {group.label && <p className="px-2.5 pb-1 pt-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">{group.label}</p>}
                    {group.categories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={category === item}
                        onClick={() => changeCategory(item)}
                        className={`mb-0.5 flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-left text-sm transition ${
                          category === item
                            ? 'bg-emerald-100 font-semibold text-emerald-950 dark:bg-emerald-400/[0.17] dark:text-emerald-100'
                            : 'text-zinc-700 hover:bg-white dark:text-zinc-300 dark:hover:bg-white/[0.06]'
                        }`}
                      >
                        <span>{item === ALL_CATEGORY ? '全部模板' : item}</span>
                        <span className="text-xs tabular-nums">{item === ALL_CATEGORY ? searchedTemplates.length : categoryCounts.get(item) ?? 0}</span>
                      </button>
                    ))}
                  </div>
                ))}
              </nav>
            </aside>

            <section aria-label="模板结果" className="flex min-h-0 min-w-0 flex-col">
              <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-zinc-200 bg-[#f8faf5] px-3 py-2 dark:border-white/[0.1] dark:bg-zinc-950 lg:grid-cols-[minmax(0,1fr)_minmax(0,12rem)] lg:px-4">
                <select
                  aria-label="模板分类"
                  value={category}
                  onChange={(event) => changeCategory(event.target.value as CategoryFilter)}
                  className={`${selectClass} lg:hidden`}
                >
                  <option value={ALL_CATEGORY}>全部分类</option>
                  {CATEGORY_GROUPS.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.categories.map((item) => (
                        <option key={item} value={item}>{item}（{categoryCounts.get(item) ?? 0}）</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="col-span-2 row-start-2 flex min-w-0 items-baseline gap-2 lg:col-span-1 lg:row-start-1">
                  <h3 className="hidden truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100 lg:block">
                    {category === ALL_CATEGORY ? '全部模板' : category}
                  </h3>
                  <span role="status" className="shrink-0 text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                    {filteredTemplates.length} 个模板
                  </span>
                </div>
                <select
                  aria-label="模板细分"
                  value={subcategory}
                  onChange={(event) => {
                    setSubcategory(event.target.value as SubcategoryFilter)
                    resetList()
                  }}
                  className={selectClass}
                >
                  <option value={ALL_SUBCATEGORY}>全部细分</option>
                  {availableSubcategories.map((item) => (
                    <option key={item} value={item}>{item}（{subcategoryCounts.get(item) ?? 0}）</option>
                  ))}
                </select>
              </div>

              <div ref={listRef} data-prompt-template-list className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]">
                {filteredTemplates.length === 0 ? (
                  <div className="grid min-h-52 place-content-center justify-items-center gap-2 px-4 text-center">
                    <SearchIcon />
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">没有匹配的模板</p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('')
                        setCategory(ALL_CATEGORY)
                        setSubcategory(ALL_SUBCATEGORY)
                        resetList()
                        layer.querySelector<HTMLInputElement>('input[type="search"]')?.focus()
                      }}
                      className="min-h-11 rounded-lg px-3 text-sm font-medium text-emerald-800 hover:bg-emerald-100 dark:text-emerald-300 dark:hover:bg-emerald-400/10"
                    >
                      清除搜索和筛选
                    </button>
                  </div>
                ) : (
                  <div className="p-3 lg:p-4">
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 lg:gap-3 xl:grid-cols-3 2xl:grid-cols-4">
                      {filteredTemplates.slice(0, visibleCount).map((template) => {
                        const selected = (isMobile ? selectedId : selectedTemplate?.id) === template.id
                        return (
                          <button
                            key={template.id}
                            type="button"
                            aria-label={template.title}
                            aria-pressed={isMobile ? undefined : selected}
                            aria-haspopup={isMobile ? 'dialog' : undefined}
                            onClick={(event) => {
                              setSelectedId(template.id)
                              if (isMobile) setMobileDetailId(template.id)
                              else if (event.detail === 0) previewRef.current?.focus({ preventScroll: true })
                            }}
                            className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-zinc-900 ${
                              selected
                                ? 'border-emerald-600 dark:border-emerald-400'
                                : 'border-zinc-200 hover:border-emerald-500 dark:border-white/[0.12] dark:hover:border-emerald-400'
                            }`}
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                              <TemplatePreviewImage
                                src={template.imageUrl}
                                className="absolute inset-0"
                                fit={template.category === '人物写真' || template.category === '摄影与写实' ? 'cover' : 'contain'}
                              />
                            </div>
                            <div className="w-full px-2.5 pb-2.5 pt-2">
                              <div className="mb-1 flex items-center justify-between gap-1 text-xs text-zinc-600 dark:text-zinc-400">
                                <span className="truncate">{template.subcategory === '通用模板' ? template.category : template.subcategory}</span>
                                <span className="shrink-0 tabular-nums">{template.recommendedSize}</span>
                              </div>
                              <div className="line-clamp-2 min-h-[2.5em] text-sm font-semibold leading-tight text-zinc-950 [overflow-wrap:anywhere] dark:text-zinc-50">
                                {template.title}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    {hasMore && (
                      <button
                        ref={loadMoreRef}
                        type="button"
                        onClick={() => setVisibleCount((count) => count + TEMPLATE_PAGE_SIZE)}
                        className="mx-auto mt-4 block min-h-11 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-white/[0.15] dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      >
                        加载更多模板
                      </button>
                    )}
                  </div>
                )}
              </div>
            </section>

            <aside
              ref={previewRef}
              aria-label="模板详情"
              tabIndex={-1}
              className="hidden min-h-0 min-w-0 flex-col border-l border-zinc-200 bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-600 dark:border-white/[0.1] dark:bg-zinc-900 lg:flex"
            >
              {!isMobile && (selectedTemplate
                ? <TemplateDetailPanel template={selectedTemplate} {...detailActions} />
                : <p className="m-auto p-4 text-sm text-zinc-600 dark:text-zinc-400">详情会显示在这里</p>)}
            </aside>
          </div>
        </div>,
        layer,
      )}
      {mobileDetailTemplate && createPortal(
        <div
          data-no-drag-select
          data-prompt-template-drawer
          className="fixed inset-0 flex items-end bg-zinc-950/35 lg:hidden"
          onClick={closeMobileDetail}
        >
          <div
            data-prompt-template-drawer-panel
            role="dialog"
            aria-modal="true"
            aria-label={mobileDetailTemplate.title}
            className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_-10px_32px_rgba(15,23,42,0.18)] dark:bg-zinc-900"
            onClick={(event) => event.stopPropagation()}
          >
            <TemplateDetailPanel template={mobileDetailTemplate} compact onClose={closeMobileDetail} {...detailActions} />
          </div>
        </div>,
        detailLayer,
      )}
      {zoomImage && createPortal(
        <div
          data-no-drag-select
          data-prompt-template-lightbox
          role="dialog"
          aria-modal="true"
          aria-label="示例图预览"
          className="fixed inset-0 flex items-center justify-center bg-zinc-950/90 p-4 sm:p-7"
          onClick={closeZoomImage}
        >
          <button
            type="button"
            onClick={closeZoomImage}
            className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:top-6"
            style={{ marginTop: 'var(--safe-area-top)' }}
            aria-label="关闭示例图预览"
          >
            <CloseIcon className="size-5" />
          </button>
          <PromptTemplateImage
            src={zoomImage.src}
            alt={zoomImage.alt}
            className="max-h-[90dvh] max-w-full rounded-xl object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>,
        zoomLayer,
      )}
    </>
  )
}
