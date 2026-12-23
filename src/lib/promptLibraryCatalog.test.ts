import { describe, expect, it } from 'vitest'
import { BUILT_IN_PROMPT_TEMPLATES } from './promptTemplates'
import {
  PROMPT_TEMPLATE_CATEGORIES,
  PROMPT_TEMPLATE_CATEGORY_LABELS_EN,
  PROMPT_TEMPLATE_SUBCATEGORIES,
  PROMPT_TEMPLATE_SUBCATEGORY_LABELS_EN,
} from './promptTemplateCategories'
import {
  getCachedTemplateDetails,
  loadPromptCatalogMeta,
  loadTemplateDetails,
  searchCatalogTemplates,
} from './promptLibraryCatalog'

describe('promptLibraryCatalog', () => {
  it('loads lightweight metadata for every built-in template without prompt text', async () => {
    const metas = await loadPromptCatalogMeta()
    expect(metas.length).toBe(BUILT_IN_PROMPT_TEMPLATES.length)
    for (let i = 0; i < metas.length; i++) {
      const meta = metas[i]
      const source = BUILT_IN_PROMPT_TEMPLATES[i]
      expect('prompt' in meta).toBe(false)
      expect(meta).toMatchObject({
        id: source.id,
        title: source.title,
        category: source.category,
        subcategory: source.subcategory,
        description: source.description,
        imageUrl: source.imageUrl,
      })
    }
  })

  it('serves exact prompt and tips content from lazy packs for every template', async () => {
    const metas = await loadPromptCatalogMeta()
    await Promise.all(metas.map((meta) => loadTemplateDetails(meta.id)))

    for (let i = 0; i < BUILT_IN_PROMPT_TEMPLATES.length; i++) {
      const source = BUILT_IN_PROMPT_TEMPLATES[i]
      expect(getCachedTemplateDetails(source.id)).toEqual({ prompt: source.prompt, tips: source.tips })
    }
  })

  it('searches with title priority, full-width normalization and prompt body matching', async () => {
    const metas = await loadPromptCatalogMeta()
    await Promise.all(metas.map((meta) => loadTemplateDetails(meta.id)))

    const fullWidth = searchCatalogTemplates(metas, 'ＲＡＷ').map((m) => m.id)
    const ascii = searchCatalogTemplates(metas, 'raw').map((m) => m.id)
    expect(fullWidth).toEqual(ascii)
    expect(fullWidth.length).toBeGreaterThan(0)

    const exactTarget = metas.find((m) => m.title === '2026 波士顿春季城市海报') ?? metas[5]
    const exactResults = searchCatalogTemplates(metas, exactTarget.title)
    expect(exactResults[0]?.id).toBe(exactTarget.id)
  })

  it('provides exhaustive English taxonomy labels and matches English taxonomy queries', async () => {
    expect(Object.keys(PROMPT_TEMPLATE_CATEGORY_LABELS_EN).sort()).toEqual([...PROMPT_TEMPLATE_CATEGORIES].sort())
    expect(Object.keys(PROMPT_TEMPLATE_SUBCATEGORY_LABELS_EN).sort()).toEqual([...PROMPT_TEMPLATE_SUBCATEGORIES].sort())
    for (const label of [...Object.values(PROMPT_TEMPLATE_CATEGORY_LABELS_EN), ...Object.values(PROMPT_TEMPLATE_SUBCATEGORY_LABELS_EN)]) {
      expect(label).not.toMatch(/[一-鿿]/)
    }

    const metas = await loadPromptCatalogMeta()
    expect(searchCatalogTemplates(metas, 'poster').length).toBeGreaterThan(0)
    expect(searchCatalogTemplates(metas, 'portrait').length).toBeGreaterThan(0)
  })
})
