import type { PromptTemplate } from './promptTemplates'
import { MOTUART_PROMPT_TEMPLATES } from './motuartPromptTemplates'
import { IGLY_PROMPT_TEMPLATES } from './iglyPromptTemplates'
import { MORIO_PROMPT_TEMPLATES } from './morioPromptTemplates'
import { AILOFT_PROMPT_TEMPLATES } from './ailoftPromptTemplates'
import { MIKU_PROMPT_TEMPLATES } from './mikuPromptTemplates'
import { IDEART_PROMPT_TEMPLATES } from './ideartPromptTemplates'

export const SITE_PROMPT_TEMPLATES: PromptTemplate[] = [
  ...MOTUART_PROMPT_TEMPLATES,
  ...IGLY_PROMPT_TEMPLATES,
  ...MORIO_PROMPT_TEMPLATES,
  ...AILOFT_PROMPT_TEMPLATES,
  ...MIKU_PROMPT_TEMPLATES,
  ...IDEART_PROMPT_TEMPLATES,
]
