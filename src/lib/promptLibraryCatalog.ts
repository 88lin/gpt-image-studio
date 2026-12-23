import type { PromptTemplate } from './promptTemplates'
import {
  PROMPT_TEMPLATE_CATEGORY_LABELS_EN,
  PROMPT_TEMPLATE_SUBCATEGORY_LABELS_EN,
} from './promptTemplateCategories'

export type PromptTemplateMeta = Omit<PromptTemplate, 'prompt' | 'tips' | 'imageAlt'>
type PromptPackItem = [string, string[]]

const PROMPT_CATALOG_PACK_SIZE = 100

const rawPackModules = import.meta.glob('./promptLibraryData/packs/*.json')
const packLoaders: Array<() => Promise<unknown>> = Object.entries(rawPackModules)
  .sort(([a], [b]) => Number(a.match(/(\d+)\.json$/)?.[1] ?? 0) - Number(b.match(/(\d+)\.json$/)?.[1] ?? 0))
  .map(([, loader]) => loader)

let metaPromise: Promise<PromptTemplateMeta[]> | null = null
let metaList: PromptTemplateMeta[] = []
const indexById = new Map<string, number>()
const packPromises = new Map<number, Promise<void>>()
const detailsCache = new Map<string, { prompt: string; tips: string[] }>()
const promptLowerCache = new Map<string, string>()
const metaHaystackCache = new WeakMap<PromptTemplateMeta, string>()

let warmStarted = false

function normalizeQuery(text: string) {
  return text.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
}

function getMetaHaystack(meta: PromptTemplateMeta) {
  let haystack = metaHaystackCache.get(meta)
  if (!haystack) {
    const enLabels = `${PROMPT_TEMPLATE_CATEGORY_LABELS_EN[meta.category] ?? ''} ${PROMPT_TEMPLATE_SUBCATEGORY_LABELS_EN[meta.subcategory] ?? ''}`
    haystack = normalizeQuery([meta.title, meta.category, meta.subcategory, enLabels, meta.description, meta.tags.join(' '), meta.source].join(' '))
    metaHaystackCache.set(meta, haystack)
  }
  return haystack
}

export function loadPromptCatalogMeta(): Promise<PromptTemplateMeta[]> {
  metaPromise ??= import('./promptLibraryData/meta.json').then((mod) => {
    metaList = mod.default as PromptTemplateMeta[]
    metaList.forEach((meta, idx) => indexById.set(meta.id, idx))
    return metaList
  })
  return metaPromise
}

export function getCachedTemplateDetails(id: string) {
  return detailsCache.get(id)
}

function loadPack(packIndex: number): Promise<void> {
  const cached = packPromises.get(packIndex)
  if (cached) return cached

  const loader = packLoaders[packIndex]
  if (!loader) return Promise.reject(new Error(`提示词分包不存在：${packIndex}`))

  const promise = Promise.all([loader(), loadPromptCatalogMeta()]).then(([mod]) => {
    const items = (mod as { default: PromptPackItem[] }).default
    const start = packIndex * PROMPT_CATALOG_PACK_SIZE
    items.forEach(([prompt, tips], offset) => {
      const meta = metaList[start + offset]
      if (!meta) return
      detailsCache.set(meta.id, { prompt, tips })
      promptLowerCache.set(meta.id, normalizeQuery(prompt))
    })
  })
  packPromises.set(packIndex, promise)
  return promise
}

export async function loadTemplateDetails(id: string): Promise<{ prompt: string; tips: string[] }> {
  await loadPromptCatalogMeta()
  const idx = indexById.get(id)
  if (idx === undefined) return { prompt: '', tips: [] }
  await loadPack(Math.floor(idx / PROMPT_CATALOG_PACK_SIZE))
  return detailsCache.get(id) ?? { prompt: '', tips: [] }
}

export function warmPromptCatalog(onUpdate?: () => void) {
  if (warmStarted) return
  warmStarted = true

  const queue = Array.from({ length: packLoaders.length }, (_, i) => i)
  let lastNotify = 0
  const notify = (force = false) => {
    const now = Date.now()
    if (force || now - lastNotify > 200) {
      lastNotify = now
      onUpdate?.()
    }
  }

  const worker = async () => {
    while (queue.length) {
      const packIndex = queue.shift()
      if (packIndex === undefined) break
      try {
        await loadPack(packIndex)
        notify()
      } catch (err) {
        console.warn('预加载提示词分包失败：', err)
      }
      // 让出主线程与网络给首屏卡片缩略图，避免后台预热影响交互
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
  }

  void Promise.all([worker(), worker()]).then(() => notify(true))
}

export function searchCatalogTemplates(templates: PromptTemplateMeta[], query: string): PromptTemplateMeta[] {
  const normalizedQuery = normalizeQuery(query)
  if (!normalizedQuery) return templates

  const terms = normalizedQuery.split(' ')
  const titleMatches: PromptTemplateMeta[] = []
  const otherMatches: PromptTemplateMeta[] = []

  for (const meta of templates) {
    const title = normalizeQuery(meta.title)
    if (terms.every((term) => title.includes(term))) {
      if (title === normalizedQuery) titleMatches.unshift(meta)
      else titleMatches.push(meta)
      continue
    }
    if (terms.every((term) => getMetaHaystack(meta).includes(term))) {
      otherMatches.push(meta)
      continue
    }
    const promptLower = promptLowerCache.get(meta.id)
    if (promptLower && terms.every((term) => promptLower.includes(term))) {
      otherMatches.push(meta)
    }
  }
  return [...titleMatches, ...otherMatches]
}
