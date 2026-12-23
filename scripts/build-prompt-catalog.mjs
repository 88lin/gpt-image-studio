// 由 BUILT_IN_PROMPT_TEMPLATES 生成提示词库的轻量目录 meta.json 和分包正文（供模板库弹窗按需加载）
// 修改 src/lib/*PromptTemplates.ts 后运行：node scripts/build-prompt-catalog.mjs
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'
import os from 'node:os'
import path from 'node:path'

const outFile = path.join(os.tmpdir(), `gen-prompt-catalog-${process.pid}.mjs`)
await build({
  stdin: {
    contents: `
      import fs from 'node:fs'
      import path from 'node:path'
      import { BUILT_IN_PROMPT_TEMPLATES } from './src/lib/promptTemplates'

      const outDir = path.resolve('src/lib/promptLibraryData')
      fs.rmSync(outDir, { recursive: true, force: true })
      fs.mkdirSync(path.join(outDir, 'packs'), { recursive: true })

      const meta = BUILT_IN_PROMPT_TEMPLATES.map(({ id, title, category, subcategory, description, tags, source, sourceUrl, recommendedSize, imageUrl }) => ({
        id, title, category, subcategory, description, tags, source, sourceUrl, recommendedSize, imageUrl,
      }))
      fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify(meta))

      const PACK_SIZE = 100
      let packCount = 0
      for (let i = 0; i < BUILT_IN_PROMPT_TEMPLATES.length; i += PACK_SIZE) {
        const pack = BUILT_IN_PROMPT_TEMPLATES.slice(i, i + PACK_SIZE).map((t) => [t.prompt, t.tips])
        fs.writeFileSync(path.join(outDir, 'packs', 'pack-' + String(packCount).padStart(3, '0') + '.json'), JSON.stringify(pack))
        packCount++
      }
      console.log('Prompt catalog generated:', BUILT_IN_PROMPT_TEMPLATES.length, 'items,', packCount, 'prompt packs')
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: outFile,
})
execFileSync(process.execPath, [outFile], { stdio: 'inherit' })
