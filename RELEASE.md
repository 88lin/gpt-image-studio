## v1.0.5（2026-12-19）

### 新增
- 支持中英文双语界面与本地化体验。
  - 默认跟随浏览器或系统语言在简体中文与英文之间自动切换，可在「设置 → 外观配置」中手动切换，并随备份与云同步迁移。
  - 补全 Windows 桌面客户端、NSIS 安装器与随附 Skill 的双语支持，切换语言时自动同步更新已安装的 Skill。
  - 新增 `/en/` 英文静态入口、双语 SEO 元数据与英文版 README。
- 新增画廊全局跨任务看图导航，在任务详情与全屏预览中可直接切换上一张/下一张图片，关闭全屏预览时保留当前浏览的图片。
- 支持 sub2api 异步接口的 Grok 图像模型。
- 放开 Seedream 5.5 像素上限至 4K，并新增 4K 快捷档位。

### 变更
- 下拉菜单与设置页侧栏宽度改为按当前语言最长选项自适应，避免中英文切换时截断或抖动。
- 精简云同步基线升级、流式断流兜底与弹窗焦点管理等内部实现。

### 修复
- 修复 Docker 镜像构建时缺少 `RELEASE.md` 导致本地版本说明读取异常的问题。
- 修复 Google 流式生图断流时丢弃已收到完整图片的问题，并完善能力规则与 CLI 参数同步行为。
- 修复云同步升级时的偏好覆盖、Agent 分支同步与备份导出过滤问题。
- 修复统一模型列表拉取时未一致遵循 API 代理判断的问题。
- 修复详情与全屏预览联动交互、移动端长按提示关闭状态同步及双语显示细节问题。

---

## v1.0.5 (2026-12-19)

### Added
- Added bilingual Chinese and English localization across the app.
  - Automatically switches between Simplified Chinese and English based on the browser or system language, with a manual toggle in “Settings → Appearance” that syncs across backups and cloud sync.
  - Localized the Windows desktop client, NSIS installer, and bundled Skill, automatically updating installed Skills when switching languages.
  - Added the `/en/` static English entry point, bilingual SEO metadata, and an English README.
- Added gallery-wide image navigation in task details and fullscreen preview, retaining the currently viewed image when closing zoom.
- Added support for Grok image models via sub2api async endpoints.
- Raised the Seedream 5.5 pixel limit to 4K and added a 4K quick resolution preset.

### Changed
- Adapted dropdown menus and the settings sidebar width to fit the longest label in the active language.
- Simplified internal implementations for cloud sync baseline upgrades, streaming disconnect fallbacks, and modal focus handling.

### Fixed
- Fixed an issue where `RELEASE.md` was excluded from the Docker build context, breaking local release notes.
- Fixed an issue where Google streaming image generation discarded a completed image on disconnect, and improved capability rules and CLI parameter syncing.
- Fixed cloud sync preference overwrites on upgrade, Agent branch syncing, and backup export filtering.
- Fixed inconsistent API proxy checks when fetching model lists across providers.
- Fixed detail/lightbox navigation interactions, touch long-press tooltip dismissal, and bilingual UI display details.
