import { memo, useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import {
  PROMPT_TEMPLATE_CATEGORIES,
  PROMPT_TEMPLATE_SUBCATEGORIES,
  getPromptTemplateCategoryLabel,
  getPromptTemplateSubcategoryLabel,
  type PromptTemplateCategory,
  type PromptTemplateSubcategory,
} from '../lib/promptTemplateCategories'
import { t, useLanguage } from '../lib/i18n'
import {
  getCachedTemplateDetails,
  loadPromptCatalogMeta,
  loadTemplateDetails,
  searchCatalogTemplates,
  warmPromptCatalog,
  type PromptTemplateMeta,
} from '../lib/promptLibraryCatalog'
import { copyTextToClipboard, getClipboardFailureMessage } from '../lib/clipboard'
import { useStore } from '../store'
import { useDialogLayer } from '../hooks/useDialogLayer'
import { useTooltip } from '../hooks/useTooltip'
import { CloseIcon, CopyIcon } from './icons'
import { NearViewportImage, PromptTemplateImage } from './PromptTemplateImage'
import ViewportTooltip from './ViewportTooltip'

const ALL_CATEGORY = '全部' as const
type CategoryFilter = typeof ALL_CATEGORY | PromptTemplateCategory
const ALL_SUBCATEGORY = '全部细分' as const
type SubcategoryFilter = typeof ALL_SUBCATEGORY | PromptTemplateSubcategory

type TemplateDetails = { prompt: string; tips: string[] }

function focusPromptInput() {
  window.requestAnimationFrame(() => {
    document.querySelector<HTMLTextAreaElement>('[data-prompt-input]')?.focus()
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
    <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-medium leading-4 ${toneClass}`}>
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

const PromptTemplateCard = memo(function PromptTemplateCard({
  meta,
  selected,
  onSelect,
  onPrefetch,
}: {
  meta: PromptTemplateMeta
  selected: boolean
  onSelect: (meta: PromptTemplateMeta) => void
  onPrefetch: (meta: PromptTemplateMeta) => void
}) {
  const language = useLanguage()
  const showSubcategoryBadge = meta.subcategory !== meta.category
  const visibleTags = meta.tags.slice(0, 3)
  const extraTagCount = meta.tags.length - visibleTags.length

  return (
    <button
      type="button"
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 216px' } as CSSProperties}
      onClick={() => onSelect(meta)}
      onMouseEnter={() => onPrefetch(meta)}
      onFocus={() => onPrefetch(meta)}
      className={`group flex flex-col rounded-2xl border p-3.5 text-left transition duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        selected
          ? 'border-emerald-500/80 bg-white shadow-md ring-2 ring-emerald-500/15 dark:border-emerald-400/60 dark:bg-zinc-900 dark:ring-emerald-400/10'
          : 'border-zinc-200/80 bg-white/85 hover:-translate-y-0.5 hover:border-emerald-300/80 hover:bg-white hover:shadow-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-emerald-400/30 dark:hover:bg-white/[0.06]'
      }`}
    >
      <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3.5">
        <NearViewportImage src={meta.imageUrl} alt={meta.title} className="h-28 w-28 rounded-xl ring-1 ring-zinc-950/[0.04] dark:ring-white/10" />
        <div className="flex min-w-0 flex-col">
          <div className="mb-1.5 flex flex-wrap items-center gap-1">
            <TemplateBadge>{getPromptTemplateCategoryLabel(meta.category, language)}</TemplateBadge>
            {showSubcategoryBadge && <TemplateBadge tone="ink">{getPromptTemplateSubcategoryLabel(meta.subcategory, language)}</TemplateBadge>}
          </div>
          <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-zinc-950 dark:text-zinc-50">
            {meta.title}
          </h3>
          <div className="mt-auto flex items-center justify-between gap-2 pt-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            <span className="truncate">{meta.source.split(' · ')[0].replace(/（.*?）/g, '').split(' / ')[0].trim()}</span>
            <span className="shrink-0 font-mono">{meta.recommendedSize}</span>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">
        {meta.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
        {visibleTags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
        {extraTagCount > 0 && <span className="text-[11px] text-zinc-400 dark:text-zinc-500">+{extraTagCount}</span>}
      </div>
    </button>
  )
})

function TemplateDetailPanel({
  meta,
  details,
  compact = false,
  onApply,
  onAppend,
  onCopy,
  onZoom,
  onClose,
}: {
  meta: PromptTemplateMeta
  details?: TemplateDetails
  compact?: boolean
  onApply: (meta: PromptTemplateMeta) => void
  onAppend: (meta: PromptTemplateMeta) => void
  onCopy: (meta: PromptTemplateMeta) => void
  onZoom: (src: string, alt: string) => void
  onClose?: () => void
}) {
  const language = useLanguage()
  const showSubcategoryBadge = meta.subcategory !== meta.category
  const zoomTooltip = useTooltip()

  return (
    <div className={`flex min-h-full flex-col ${compact ? 'relative px-4 pb-4 pt-3' : 'p-4 sm:p-5'}`}>
      {compact && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-3 rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
          aria-label={t('promptLibrary.closeDetail')}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      )}

      <div className={`mb-4 ${compact ? 'pr-12' : ''}`}>
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <TemplateBadge>{getPromptTemplateCategoryLabel(meta.category, language)}</TemplateBadge>
          {showSubcategoryBadge && <TemplateBadge tone="ink">{getPromptTemplateSubcategoryLabel(meta.subcategory, language)}</TemplateBadge>}
          <TemplateBadge tone="warm">{meta.recommendedSize}</TemplateBadge>
        </div>
        <h3 className={`${compact ? 'text-lg' : 'text-xl'} font-bold leading-tight text-zinc-950 dark:text-zinc-50`}>{meta.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{meta.description}</p>
      </div>

      {meta.imageUrl && (
        <div className="relative w-fit max-w-full self-center">
          <button
            type="button"
            {...zoomTooltip.handlers}
            onClick={() => onZoom(meta.imageUrl!, meta.title)}
            className="group relative flex max-w-full overflow-hidden rounded-3xl border border-zinc-200/70 bg-zinc-50 shadow-sm transition hover:border-emerald-400/70 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-emerald-300/40"
            aria-label={t('promptLibrary.zoomImage')}
          >
            <PromptTemplateImage
              src={meta.imageUrl}
              alt={meta.title}
              className={`bg-zinc-100 transition duration-200 group-hover:scale-[1.01] dark:bg-zinc-950 ${
                compact ? 'max-h-[38vh]' : 'max-h-[62vh] sm:max-h-[520px] lg:max-h-[52vh]'
              } object-contain`}
            />
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/75 text-white opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 group-focus:opacity-100 dark:bg-white/85 dark:text-zinc-950">
              <ZoomInIcon />
            </span>
          </button>
          <ViewportTooltip {...zoomTooltip.tooltipProps} className="whitespace-nowrap">{t('promptLibrary.zoomImage')}</ViewportTooltip>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onApply(meta)}
          className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:bg-emerald-400 dark:text-emerald-950 dark:hover:bg-emerald-300"
        >
          <ApplyIcon />
          {t('promptLibrary.apply')}
        </button>
        <button
          type="button"
          onClick={() => onAppend(meta)}
          className="flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
        >
          <AppendIcon />
          {t('promptLibrary.append')}
        </button>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onCopy(meta)}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
        >
          <CopyIcon className="h-3.5 w-3.5" />
          {t('promptLibrary.copyTemplate')}
        </button>
        {meta.sourceUrl && (
          <a
            href={meta.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            {t('promptLibrary.viewSource')}
          </a>
        )}
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">Prompt</div>
          <span className="text-xs tabular-nums text-zinc-400 dark:text-zinc-500">{details ? t('promptLibrary.charCount', { count: details.prompt.length }) : t('promptLibrary.loading')}</span>
        </div>
        <div
          data-selectable-text
          aria-busy={!details}
          className={`overflow-y-auto whitespace-pre-wrap break-words rounded-2xl border border-zinc-200/80 bg-[#fbfcfa] p-4 text-[13px] leading-relaxed text-zinc-700 shadow-inner shadow-zinc-200/30 dark:border-white/[0.08] dark:bg-zinc-950/80 dark:text-zinc-200 dark:shadow-black/20 ${
            compact ? 'max-h-[28vh] min-h-[180px]' : 'max-h-[36vh] min-h-[220px] lg:max-h-[44vh]'
          }`}
        >
          {details ? details.prompt : (
            <div className="space-y-3 pt-1" aria-label={t('promptLibrary.loadingPrompt')}>
              <div className="h-3 w-full animate-pulse rounded bg-zinc-200/80 dark:bg-white/10" />
              <div className="h-3 w-11/12 animate-pulse rounded bg-zinc-200/80 dark:bg-white/10" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-zinc-200/80 dark:bg-white/10" />
            </div>
          )}
        </div>
      </div>

      {details && details.tips.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">Tips</div>
          <div className="space-y-2">
            {details.tips.map((tip) => (
              <div
                key={tip}
                className="rounded-2xl border border-emerald-200/60 bg-emerald-50/70 px-3 py-2.5 text-[13px] leading-relaxed text-emerald-900 dark:border-emerald-400/10 dark:bg-emerald-400/[0.08] dark:text-emerald-100"
              >
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

const RENDER_BATCH_SIZE = 60

function CatalogSkeleton() {
  useLanguage()
  return (
    <div>
      <div className="mb-4 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-500/30 border-t-emerald-600" />
        {t('promptLibrary.loadingCatalog')}
      </div>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="rounded-2xl border border-zinc-200/70 bg-white/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
            <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3.5">
              <div className="h-28 w-28 animate-pulse rounded-xl bg-zinc-200/80 dark:bg-white/[0.06]" />
              <div className="space-y-2.5 py-1">
                <div className="h-4 w-2/5 animate-pulse rounded bg-zinc-200/80 dark:bg-white/[0.06]" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-200/80 dark:bg-white/[0.06]" />
                <div className="h-3 w-3/5 animate-pulse rounded bg-zinc-200/60 dark:bg-white/[0.04]" />
              </div>
            </div>
          </div>
        ))}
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
  const language = useLanguage()

  const mobileListRef = useRef<HTMLDivElement>(null)
  const desktopListRef = useRef<HTMLElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const listScrollTops = useRef({ mobile: 0, desktop: 0 })
  const [metas, setMetas] = useState<PromptTemplateMeta[] | null>(null)
  const [catalogError, setCatalogError] = useState(false)
  const [catalogTick, setCatalogTick] = useState(0)
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [visibleLimit, setVisibleLimit] = useState(RENDER_BATCH_SIZE)
  const [category, setCategory] = useState<CategoryFilter>(ALL_CATEGORY)
  const [subcategory, setSubcategory] = useState<SubcategoryFilter>(ALL_SUBCATEGORY)
  const [selectedId, setSelectedId] = useState('')
  const [mobileDetailId, setMobileDetailId] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 1024)
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null)

  const close = () => {
    listScrollTops.current = {
      mobile: mobileListRef.current?.scrollTop ?? 0,
      desktop: desktopListRef.current?.scrollTop ?? 0,
    }
    setZoomImage(null)
    setMobileDetailId(null)
    setShowPromptLibrary(false)
  }
  const closeZoomImage = () => setZoomImage(null)
  const closeMobileDetail = () => setMobileDetailId(null)

  const layer = useDialogLayer(() => {
    if (zoomImage) closeZoomImage()
    else if (isMobile && mobileDetailId) closeMobileDetail()
    else close()
  }, 'app-dialogs', showPromptLibrary)

  useEffect(() => {
    if (!showPromptLibrary || metas || catalogError) return
    let cancelled = false
    loadPromptCatalogMeta()
      .then((list) => {
        if (cancelled) return
        setMetas(list)
        setSelectedId((prev) => prev || list[0]?.id || '')
        // 目录与首屏卡片先渲染，再低并发在后台预热正文分包供全文搜索
        warmPromptCatalog(() => setCatalogTick((tick) => tick + 1))
      })
      .catch((err) => {
        console.error('加载提示词目录失败：', err)
        if (!cancelled) setCatalogError(true)
      })
    return () => {
      cancelled = true
    }
  }, [showPromptLibrary, metas, catalogError])

  useLayoutEffect(() => {
    if (mobileListRef.current) mobileListRef.current.scrollTop = listScrollTops.current.mobile
    if (desktopListRef.current) desktopListRef.current.scrollTop = listScrollTops.current.desktop
  }, [showPromptLibrary])

  useLayoutEffect(() => {
    setVisibleLimit(RENDER_BATCH_SIZE)
    if (mobileListRef.current) mobileListRef.current.scrollTop = 0
    if (desktopListRef.current) desktopListRef.current.scrollTop = 0
  }, [query, category, subcategory])

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts = new Map<PromptTemplateCategory, number>()
    for (const item of PROMPT_TEMPLATE_CATEGORIES) counts.set(item, 0)
    for (const template of metas ?? []) counts.set(template.category, (counts.get(template.category) ?? 0) + 1)
    return counts
  }, [metas])

  const categoryMetas = useMemo(
    () => (category === ALL_CATEGORY ? (metas ?? []) : (metas ?? []).filter((meta) => meta.category === category)),
    [metas, category],
  )

  const availableSubcategories = useMemo(() => {
    const present = new Set(categoryMetas.map((meta) => meta.subcategory))
    return PROMPT_TEMPLATE_SUBCATEGORIES.filter((subcategory) => present.has(subcategory))
  }, [categoryMetas])

  const subcategoryCounts = useMemo(() => {
    const counts = new Map<PromptTemplateSubcategory, number>()
    for (const meta of categoryMetas) counts.set(meta.subcategory, (counts.get(meta.subcategory) ?? 0) + 1)
    return counts
  }, [categoryMetas])

  const showSubcategoryFilter = category === ALL_CATEGORY || availableSubcategories.length > 1

  useEffect(() => {
    if (subcategory !== ALL_SUBCATEGORY && metas && !availableSubcategories.includes(subcategory)) {
      setSubcategory(ALL_SUBCATEGORY)
    }
  }, [availableSubcategories, metas, subcategory])

  const categoryTemplates = useMemo(
    () => (subcategory === ALL_SUBCATEGORY ? categoryMetas : categoryMetas.filter((meta) => meta.subcategory === subcategory)),
    [categoryMetas, subcategory],
  )

  const filteredTemplates = useMemo(
    () => searchCatalogTemplates(categoryTemplates, deferredQuery),
    [categoryTemplates, deferredQuery, catalogTick],
  )

  useEffect(() => {
    if (!showPromptLibrary || filteredTemplates.length === 0) return
    if (!filteredTemplates.some((meta) => meta.id === selectedId)) {
      setSelectedId(filteredTemplates[0].id)
    }
  }, [filteredTemplates, selectedId, showPromptLibrary])

  useEffect(() => {
    if (!mobileDetailId) return
    if (filteredTemplates.length > 0 && !filteredTemplates.some((meta) => meta.id === mobileDetailId)) {
      setMobileDetailId(null)
    }
  }, [filteredTemplates, mobileDetailId])

  // 触底前提前自动追加下一批，滚动容器内外都交给 IntersectionObserver 裁剪计算
  useEffect(() => {
    const el = sentinelRef.current
    if (!el || visibleLimit >= filteredTemplates.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisibleLimit((limit) => Math.min(limit + RENDER_BATCH_SIZE, filteredTemplates.length))
      }
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [visibleLimit, filteredTemplates.length, metas])

  const selectedMeta = filteredTemplates.find((meta) => meta.id === selectedId) ?? filteredTemplates[0]
  const mobileDetailMeta = filteredTemplates.find((meta) => meta.id === mobileDetailId) ?? null

  useEffect(() => {
    const ids = [...new Set([selectedMeta?.id, mobileDetailMeta?.id].filter((id): id is string => Boolean(id)))]
    const missing = ids.filter((id) => !getCachedTemplateDetails(id))
    if (!missing.length) return
    let cancelled = false
    void Promise.all(missing.map((id) => loadTemplateDetails(id))).then(() => {
      if (!cancelled) setCatalogTick((tick) => tick + 1)
    }).catch((err) => console.warn('加载提示词正文失败：', err))
    return () => {
      cancelled = true
    }
  }, [selectedMeta?.id, mobileDetailMeta?.id])

  const handleSelectCard = useCallback((meta: PromptTemplateMeta) => {
    setSelectedId(meta.id)
    if (isMobile) setMobileDetailId(meta.id)
  }, [isMobile])

  const handlePrefetchCard = useCallback((meta: PromptTemplateMeta) => {
    void loadTemplateDetails(meta.id).catch(() => {})
  }, [])

  const getPromptForMeta = async (meta: PromptTemplateMeta) => {
    const { prompt } = await loadTemplateDetails(meta.id)
    return prompt
  }

  const applyTemplate = (meta: PromptTemplateMeta) => {
    const writeTemplate = () => {
      void getPromptForMeta(meta).then((text) => {
        if (!text) {
          showToast(t('promptLibrary.loadFailedRetry'), 'error')
          return
        }
        setPrompt(text)
        close()
        showToast(t('promptLibrary.appliedToast'), 'success')
        focusPromptInput()
      }).catch((err) => {
        console.error(err)
        showToast(t('promptLibrary.loadFailedNetwork'), 'error')
      })
    }

    if (prompt.trim()) {
      setConfirmDialog({
        title: t('promptLibrary.replaceTitle'),
        message: t('promptLibrary.replaceMessage'),
        confirmText: t('promptLibrary.replaceConfirm'),
        tone: 'warning',
        action: writeTemplate,
      })
      return
    }

    writeTemplate()
  }

  const appendTemplate = (meta: PromptTemplateMeta) => {
    void getPromptForMeta(meta).then((text) => {
      if (!text) {
        showToast(t('promptLibrary.loadFailedRetry'), 'error')
        return
      }
      setPrompt(prompt.trim() ? `${prompt.trimEnd()}\n\n${text}` : text)
      close()
      showToast(t('promptLibrary.appendedToast'), 'success')
      focusPromptInput()
    }).catch((err) => {
      console.error(err)
      showToast(t('promptLibrary.loadFailedNetwork'), 'error')
    })
  }

  const copyTemplatePrompt = async (meta: PromptTemplateMeta) => {
    try {
      const text = await getPromptForMeta(meta)
      if (!text) throw new Error('模板正文为空')
      await copyTextToClipboard(text)
      showToast(t('promptLibrary.copiedToast'), 'success')
    } catch (err) {
      showToast(getClipboardFailureMessage(t('common.copyFailed'), err), 'error')
    }
  }

  if (!showPromptLibrary) return null

  const totalCount = metas?.length ?? 0
  const shownCount = Math.min(visibleLimit, filteredTemplates.length)

  return createPortal(
    <div
      data-no-drag-select
      role="dialog"
      aria-modal="true"
      aria-label={t('promptLibrary.title')}
      className="fixed inset-0 bg-[#f8faf5] dark:bg-zinc-950"
      style={{ paddingTop: 'var(--safe-area-top)' }}
      onClick={close}
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-[#f8faf5] animate-template-library-in dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="hidden shrink-0 border-b border-zinc-200/70 bg-white/90 px-4 py-3 dark:border-white/[0.08] dark:bg-zinc-900/95 sm:px-6 lg:block">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" />
                {t('promptLibrary.title')}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 lg:justify-end">
              <div className="hidden items-center gap-2 rounded-2xl border border-zinc-200/70 bg-zinc-50 px-3 py-2 text-xs tabular-nums text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 sm:flex">
                <span>{t('promptLibrary.totalTemplates', { count: totalCount })}</span>
                <span className="h-3 w-px bg-zinc-200 dark:bg-white/[0.1]" />
                <span>{t('promptLibrary.totalCategories', { count: PROMPT_TEMPLATE_CATEGORIES.length })}</span>
              </div>
              <button
                type="button"
                onClick={close}
                className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                aria-label={t('promptLibrary.closeLibrary')}
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <div ref={mobileListRef} className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[250px_minmax(0,1fr)_430px] lg:overflow-hidden">
          <aside className="relative border-b border-zinc-200/70 bg-[#eef4ec]/70 p-4 pt-3 dark:border-white/[0.08] dark:bg-white/[0.02] lg:border-b-0 lg:border-r lg:overflow-y-auto">
            <div className="absolute right-4 top-3 lg:hidden">
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-white p-1.5 text-zinc-500 shadow-sm transition hover:bg-zinc-50 hover:text-zinc-800 dark:bg-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                aria-label={t('promptLibrary.closeLibrary')}
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <label className="block pr-10 lg:pr-0">
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{t('promptLibrary.searchLabel')}</span>
              <div className="flex items-center gap-2 rounded-2xl border border-zinc-200/80 bg-white px-3 py-2.5 shadow-sm transition focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-500/10 dark:border-white/[0.08] dark:bg-zinc-900 dark:focus-within:border-emerald-400 dark:focus-within:ring-emerald-400/15">
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('promptLibrary.searchPlaceholder')}
                  className="min-w-0 flex-1 bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  aria-label={t('promptLibrary.searchLabel')}
                />
              </div>
            </label>

            <div className={`mt-4 grid gap-2 lg:hidden ${showSubcategoryFilter ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{t('promptLibrary.categoryLabel')}</span>
                <select
                  aria-label={t('promptLibrary.categoryLabel')}
                  value={category}
                  onChange={(event) => {
                    const nextCategory = event.target.value as CategoryFilter
                    setCategory(nextCategory)
                    setSubcategory(ALL_SUBCATEGORY)
                  }}
                  className="w-full rounded-2xl border border-zinc-200/80 bg-white px-3 py-2.5 text-sm text-zinc-800 shadow-sm outline-none transition focus:border-emerald-400 dark:border-white/[0.08] dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-400"
                >
                  <option value={ALL_CATEGORY}>{t('promptLibrary.allTemplates')}</option>
                  {PROMPT_TEMPLATE_CATEGORIES.map((item) => (
                    <option key={item} value={item}>{getPromptTemplateCategoryLabel(item, language)}</option>
                  ))}
                </select>
              </label>

              {showSubcategoryFilter && (
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{t('promptLibrary.subcategoryLabel')}</span>
                  <select
                    aria-label={t('promptLibrary.subcategoryLabel')}
                    value={subcategory}
                    onChange={(event) => setSubcategory(event.target.value as SubcategoryFilter)}
                    className="w-full rounded-2xl border border-zinc-200/80 bg-white px-3 py-2.5 text-sm text-zinc-800 shadow-sm outline-none transition focus:border-emerald-400 dark:border-white/[0.08] dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-400"
                  >
                    <option value={ALL_SUBCATEGORY}>{t('promptLibrary.allSubcategories')}</option>
                    {availableSubcategories.map((item) => (
                      <option key={item} value={item}>{getPromptTemplateSubcategoryLabel(item, language)}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <div className="mt-5 hidden lg:block">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{t('promptLibrary.categoryLabel')}</div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setCategory(ALL_CATEGORY)
                    setSubcategory(ALL_SUBCATEGORY)
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                    category === ALL_CATEGORY
                      ? 'bg-zinc-950 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-white/75 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                  }`}
                >
                  <span>{t('promptLibrary.allTemplates')}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${category === ALL_CATEGORY ? 'bg-white/15 dark:bg-zinc-950/10' : 'bg-white/80 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400'}`}>
                    {totalCount}
                  </span>
                </button>
                {PROMPT_TEMPLATE_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setCategory(item)
                      setSubcategory(ALL_SUBCATEGORY)
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                      category === item
                        ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-400 dark:text-emerald-950'
                        : 'text-zinc-600 hover:bg-white/75 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                    }`}
                  >
                    <span className="min-w-0 truncate">{getPromptTemplateCategoryLabel(item, language)}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${category === item ? 'bg-white/15 dark:bg-emerald-950/10' : 'bg-white/80 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400'}`}>
                      {categoryCounts.get(item) ?? 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {showSubcategoryFilter && (
            <div className="mt-5 hidden lg:block">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{t('promptLibrary.subcategoryLabel')}</div>
              <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => setSubcategory(ALL_SUBCATEGORY)}
                  className={`flex min-w-0 items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                    subcategory === ALL_SUBCATEGORY
                      ? 'bg-zinc-950 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-white/75 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                  }`}
                >
                  <span className="truncate">{t('promptLibrary.allSubcategories')}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${subcategory === ALL_SUBCATEGORY ? 'bg-white/15 dark:bg-zinc-950/10' : 'bg-white/80 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400'}`}>
                    {categoryMetas.length}
                  </span>
                </button>
                {availableSubcategories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSubcategory(item)}
                    className={`flex min-w-0 items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                      subcategory === item
                        ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-400 dark:text-emerald-950'
                        : 'text-zinc-600 hover:bg-white/75 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                    }`}
                  >
                    <span className="min-w-0 truncate">{getPromptTemplateSubcategoryLabel(item, language)}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${subcategory === item ? 'bg-white/15 dark:bg-emerald-950/10' : 'bg-white/80 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400'}`}>
                      {subcategoryCounts.get(item) ?? 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            )}

            <div className="mt-5 hidden rounded-2xl border border-emerald-200/70 bg-white/70 p-3 text-xs leading-relaxed text-zinc-500 dark:border-emerald-400/10 dark:bg-white/[0.03] dark:text-zinc-400 lg:block">
              <div className="mb-1 font-bold text-zinc-800 dark:text-zinc-100">{t('promptLibrary.filterNoteTitle')}</div>
              {t('promptLibrary.filterNoteBody')}
            </div>
          </aside>

          <section ref={desktopListRef} className="min-h-[430px] border-b border-zinc-200/70 bg-[#f8faf5] dark:border-white/[0.08] dark:bg-zinc-950 lg:min-h-0 lg:border-b-0 lg:overflow-y-auto">
            <div className="hidden border-b border-zinc-200/70 bg-[#f8faf5]/95 px-4 py-3 dark:border-white/[0.08] dark:bg-zinc-950/95 sm:px-5 lg:block lg:sticky lg:top-0 lg:z-10 lg:backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {subcategory !== ALL_SUBCATEGORY
                      ? getPromptTemplateSubcategoryLabel(subcategory, language)
                      : category === ALL_CATEGORY
                        ? t('promptLibrary.allTemplates')
                        : getPromptTemplateCategoryLabel(category, language)}
                  </div>
                  <div className="mt-0.5 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {t('promptLibrary.resultCount', { count: filteredTemplates.length })}{deferredQuery.trim() ? ` · ${deferredQuery.trim()}` : ''}
                  </div>
                </div>
                <div className="hidden sm:block">
                  <TemplateBadge tone="ink">{t('promptLibrary.curatedBadge')}</TemplateBadge>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {!metas && !catalogError && <CatalogSkeleton />}
              {catalogError && (
                <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-zinc-300 bg-white/60 p-6 text-center text-sm text-zinc-600 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-300">
                  <p>{t('promptLibrary.catalogError')}</p>
                  <button
                    type="button"
                    onClick={() => setCatalogError(false)}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    {t('common.retry')}
                  </button>
                </div>
              )}
              {metas && filteredTemplates.length === 0 ? (
                <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white/60 px-6 text-center dark:border-white/[0.12] dark:bg-white/[0.03]">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-300">
                    <SearchIcon />
                  </div>
                  <div className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{t('promptLibrary.emptyTitle')}</div>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {t('promptLibrary.emptyHint')}
                  </p>
                </div>
              ) : null}
              {metas && filteredTemplates.length > 0 && (
                <>
                  <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                    {filteredTemplates.slice(0, visibleLimit).map((meta) => (
                      <PromptTemplateCard
                        key={meta.id}
                        meta={meta}
                        selected={selectedMeta?.id === meta.id}
                        onSelect={handleSelectCard}
                        onPrefetch={handlePrefetchCard}
                      />
                    ))}
                  </div>
                  <div ref={sentinelRef} aria-hidden="true" className="h-1" />
                  <div className="mt-4 flex items-center justify-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
                    <span className="tabular-nums">{t('promptLibrary.shownCount', { shown: shownCount, total: filteredTemplates.length })}</span>
                    {filteredTemplates.length > visibleLimit && (
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((limit) => limit + RENDER_BATCH_SIZE)}
                        className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 font-semibold text-zinc-600 transition hover:border-emerald-300 hover:text-emerald-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-emerald-300"
                      >
                        {t('promptLibrary.loadMore')}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </section>

          <aside
            className="hidden min-h-[540px] bg-white/80 dark:bg-zinc-900/70 lg:block lg:min-h-0 lg:overflow-y-auto lg:border-l lg:border-zinc-200/70 lg:dark:border-white/[0.08]"
          >
            {selectedMeta ? (
              <TemplateDetailPanel
                meta={selectedMeta}
                details={getCachedTemplateDetails(selectedMeta.id)}
                onApply={applyTemplate}
                onAppend={appendTemplate}
                onCopy={copyTemplatePrompt}
                onZoom={(src, alt) => setZoomImage({ src, alt })}
              />
            ) : (
              <div className="flex min-h-full items-center justify-center p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                {metas ? t('promptLibrary.noFiltered') : t('promptLibrary.preparingCatalog')}
              </div>
            )}
          </aside>
        </div>
        {isMobile && mobileDetailMeta && (
          <div
            data-prompt-template-drawer
            className="fixed inset-0 z-[110] flex items-end bg-zinc-950/28 backdrop-blur-[1px] lg:hidden"
            onClick={closeMobileDetail}
          >
            <div
              data-prompt-template-drawer-panel
              className="w-full overflow-hidden rounded-t-[32px] bg-[#f8faf5] shadow-[0_-18px_46px_rgba(15,23,42,0.18)] dark:bg-zinc-900"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="max-h-[88vh] overflow-y-auto">
                <TemplateDetailPanel
                  meta={mobileDetailMeta}
                  details={getCachedTemplateDetails(mobileDetailMeta.id)}
                  compact
                  onApply={applyTemplate}
                  onAppend={appendTemplate}
                  onCopy={copyTemplatePrompt}
                  onZoom={(src, alt) => setZoomImage({ src, alt })}
                  onClose={closeMobileDetail}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      {zoomImage && (
        <div
          data-prompt-template-lightbox
          className="fixed inset-0 z-[120] flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm sm:p-7"
          onClick={(event) => {
            event.stopPropagation()
            closeZoomImage()
          }}
        >
          <button
            type="button"
            onClick={closeZoomImage}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/18 focus:outline-none focus:ring-2 focus:ring-white/50 sm:right-6 sm:top-6"
            style={{ marginTop: 'var(--safe-area-top)' }}
            aria-label={t('promptLibrary.closePreview')}
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <PromptTemplateImage
            src={zoomImage.src}
            alt={zoomImage.alt}
            className="max-h-[90vh] max-w-[94vw] rounded-2xl object-contain shadow-[0_28px_90px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>,
    layer,
  )
}
