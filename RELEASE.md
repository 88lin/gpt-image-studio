## v1.0.6（2026-12-23）

### 新增
- 内置中文提示词模板从 1,802 个扩充至 6,693 个，新增六个提示词网站精选共 4,891 个模板。
  - 新增来源为 [igly.ai](https://igly.ai/zh-CN/prompts/image) 1,706 个、[ideart](https://ideart.ai/zh/prompts) 1,117 个、[Miku 灵感库](https://miku.app.itstudio.club/zh/inspiration) 791 个、[墨图](https://motuart.com/prompts) 564 个、[AI Loft](https://ailoft.net/zh/) 442 个（CC BY 4.0）和 [Prompts Morio](https://prompts.morio.cc/) 271 个；外文模板已翻译润色为中文，示例图经过视觉筛选，并在跨站及与原库之间去重。
  - 所有新模板归入现有的分类与子类体系，补充了中文标题、简介与标签，保留来源说明和原帖链接。
- 任务详情新增「编辑历史」入口与独立树状预览弹窗，可按树形分支查看源图、多轮修改与批量编辑分支，切换预览后跳转到对应任务详情。
- 「设置 → 习惯配置」新增「在输入框模型列表中显示全部配置」开关，开启后首页输入框模型列表无需逐个配置勾选即可显示全部配置。

### 变更
- 优化提示词模板库的加载与浏览性能，界面显示更清晰顺滑。
  - 打开弹窗时先加载轻量目录，正文按分包在查看时按需加载并在后台自动缓存，首次打开等待更短。
  - 列表改为默认渲染少量卡片并在滚动接近底部时自动追加加载，示例图仅在接近可视区域时挂载加载并带加载占位与淡入效果。
  - 优化搜索索引与输入响应，减少连续输入关键词时的卡顿；卡片信息层级、标签排布与详情提示交互同步调整。
- 默认界面与代码字体改为使用系统字体，首次打开不再下载十几 MB 的内置字体文件；仍可在「设置 → 外观配置」手动选择内置字体，部署时也可通过 `VITE_DEFAULT_UI_FONT=builtin` 指定。
- 网页版构建产物不再包含未使用的本地字体文件，减小网页部署包体积；Windows 桌面客户端仍保留离线本地字体。
- 合并上游 v0.10.4 至 v0.10.7 的提示气泡交互调整：说明图标、实际参数徽章、解释禁用原因的控件与静态截断文本统一支持点击与长按展开（长按 500ms），文本未截断时不再弹出多余气泡。
- 首页输入框模型选择器调整到底部参数栏内，方便切换模型时对照其他生成参数。

### 修复
- 修复提示气泡在点击外部关闭后再次点击无法弹出、输入栏部分禁用按钮缺少触屏或键盘提示、尺寸弹窗禁用选项触屏滑动误弹提示及点击任务卡片参数徽章误打开详情弹窗的问题。
- 修复编辑历史弹窗在手机横屏或窄屏下树节点被挤出可视区域、底部模型名重叠，以及长文本气泡超出视口边界的问题。

### 贡献
- @volker-fr 通过 PR #187 贡献了图片编辑历史树功能的基础实现，特此感谢。
- @volker-fr 通过 PR #188 贡献了首页输入框模型列表快速切换全部配置的方案，特此感谢。

---

## v1.0.6 (2026-12-23)

### Added
- Expanded the built-in Chinese prompt library from 1,802 to 6,693 templates by adding 4,891 curated templates from six prompt websites.
  - New sources include 1,706 from [igly.ai](https://igly.ai/zh-CN/prompts/image), 1,117 from [ideart](https://ideart.ai/zh/prompts), 791 from [Miku](https://miku.app.itstudio.club/zh/inspiration), 564 from [Motuart](https://motuart.com/prompts), 442 from [AI Loft](https://ailoft.net/zh/) (CC BY 4.0), and 271 from [Prompts Morio](https://prompts.morio.cc/); foreign prompts were translated and polished into Chinese, example images were visually screened, and duplicates were removed both across sites and against the existing library.
  - All new templates use the existing categories and subcategories with Chinese titles, summaries, and tags, and retain attribution and links to the original posts.
- Added an “Edit history” entry and standalone tree-based preview modal to task details for browsing source images, iterative edits, and batch branches, then jumping to the corresponding task detail.
- Added a “Show all configurations in the model picker” switch under “Settings → Preferences” so the home model picker can list all configurations without enabling them individually.

### Changed
- Improved prompt library loading and browsing performance for faster, smoother navigation.
  - Opening the library loads lightweight metadata first, while prompt text loads in on-demand chunks when viewed and warms in the background, reducing initial wait time.
  - Cards now render in small initial batches with automatic loading as you scroll near the end, and example thumbnails mount only when near the viewport with skeleton and fade-in transitions.
  - Added a cached search index and deferred query rendering to prevent typing lag, alongside cleaner card typography, tag layout, and detail tooltips.
- Changed the default interface and monospace fonts to system fonts so first launch no longer downloads tens of megabytes of font files; built-in fonts can still be selected in “Settings → Appearance” or via `VITE_DEFAULT_UI_FONT=builtin` at build time.
- Removed unused local font files from web build artifacts to shrink web deployments, while keeping offline local fonts in the Windows desktop client.
- Merged upstream tooltip interaction updates from v0.10.4 to v0.10.7: info icons, actual-value badges, disabled-reason controls, and static truncated text now open tooltips on click/tap and long-press (500 ms), and unclipped text no longer shows redundant tooltips.
- Moved the composer model picker into the bottom parameter bar beside the other generation controls.

### Fixed
- Fixed tooltips failing to reopen after outside clicks, missing touch or keyboard tooltips on disabled composer buttons, accidental tooltips on disabled size options during touch scrolling, and task detail modals opening when clicking parameter badges on task cards.
- Fixed edit history nodes being pushed off-screen in landscape or narrow viewports, overlapping footer labels on narrow screens, and long-text tooltips overflowing viewport bounds.

### Contributors
- Thanks to @volker-fr for contributing the initial image edit tree implementation in PR #187.
- Thanks to @volker-fr for contributing the proposal to switch across all configurations from the home model picker in PR #188.
