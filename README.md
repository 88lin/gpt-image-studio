<div align="center">

<img src="public/pwa-icon.svg" alt="GPT Image Studio" width="128" height="128">

# GPT Image Studio

[![GitHub stars](https://img.shields.io/github/stars/88lin/gpt-image-studio?style=flat-square&logo=github&logoColor=white&color=FFB300)](https://github.com/88lin/gpt-image-studio/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/88lin/gpt-image-studio?style=flat-square&logo=github&logoColor=white&color=60A5FA)](https://github.com/88lin/gpt-image-studio/network/members)
[![License](https://img.shields.io/badge/License-MIT-34D399?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-B73BFE?style=flat-square&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

简体中文 | [English](README.en.md)

**支持 GPT Image、Gemini（Nano Banana）、Grok 和 Seedream 的图片生成与编辑工具**

提供 Web UI 和 Windows 客户端，支持 OpenAI 兼容、Google、xAI、字节跳动、New API、sub2api 和 fal.ai 接口，也可通过自定义供应商配置接入非标准 API。<br>
支持文本生图、参考图编辑、画板标注、遮罩编辑与 Agent 多轮对话，图片和历史记录保存在本地。

<br>

[![GitHub Pages 在线体验](https://img.shields.io/badge/GitHub%20Pages-%E2%9C%85%20%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-3FB950?style=for-the-badge&logo=github&logoColor=white)](https://88lin.github.io/gpt-image-studio)
&nbsp;&nbsp;&nbsp;
[![Vercel 在线体验](https://img.shields.io/badge/Vercel-%E2%9A%A1%20%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://gpt-image-2.88lin.eu.org/)

</div>

<br>

> [!TIP]
> 若需调用非 HTTPS 的内网或本地 HTTP API，请注意 Vercel 与 GitHub Pages 均通过 HTTPS 提供页面，浏览器会拦截页面发起的 HTTP 请求（混合内容限制），两者都无法直接使用。此类场景建议本地部署后通过 `localhost` 访问，或使用 Docker / 本地开发代理提供的同源 `/api-proxy/` 转发。

## 🌟 二次开发增强

本项目基于 [GPT Image Playground](https://github.com/CookSleep/gpt_image_playground) 二次开发，额外增加了以下功能：

- **6693 内置中文提示词模板**：聚合多个提示词来源，支持按标题、描述、来源和标签搜索，一键套用：
  - [厚十方 Image2Hub](https://image2hub.netlify.app/) — 全部 145 个 App / 海报 / 插画 / IP 模板
  - [prompts.kkkm.cn](https://prompts.kkkm.cn/) — 292 个中文提示词
  - GPT-Image-2 案例观摩馆（[EvoLink AI](https://github.com/Evolink-AI/awesome-gpt-image-2-API-Prompts) / OpenNana）— 451 个实用案例
  - 社区精选合集（[ZeroLu](https://github.com/ZeroLu/awesome-gpt-image)、[freestylefly](https://github.com/freestylefly/awesome-gpt-image-2)、[wuyoscar](https://github.com/wuyoscar/GPT-Image2-Skill)、[YouMind GPT Image 2](https://github.com/YouMind-OpenLab/awesome-gpt-image-2) 等）— 465 个模板
  - Nano Banana 精选（[PicoTrex](https://github.com/PicoTrex/Awesome-Nano-Banana-images) / [YouMind-OpenLab](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts)）— 139 个生成与参考图编辑模板
  - 画廊精选（[OminiAPI](https://gpt.ominiapi.top/gallery/)、[OpenNana](https://opennana.com/awesome-prompt-gallery)、[AIArt.Pics](https://aiart.pics/)、[Prompt Hub](https://masterzs.github.io/prompt_web/)、[AiWind](https://www.aiwind.org/)、[Open Prompts](https://github.com/rudy2steiner/open-prompts)）— 72 个模板
  - 网页案例精选 — [YouMind](https://youmind.com/zh-CN/prompts) 119 个、[Prompt Atlas](https://lin351540-ship-it.github.io/prompt-atlas-jj/#gallery) 69 个、[苍何](https://gpt-image2.canghe.ai/) 23 个、[MyImage](https://myaiimagegenerator.com/zh/) 27 个
  - 六站精选补充（共 4,891 个，已译为中文、去重并归类）— [igly.ai](https://igly.ai/zh-CN/prompts/image) 1,706 个、[ideart](https://ideart.ai/zh/prompts) 1,117 个、[Miku 灵感库](https://miku.app.itstudio.club/zh/inspiration) 791 个、[墨图](https://motuart.com/prompts) 564 个、[AI Loft](https://ailoft.net/zh/) 442 个（CC BY 4.0）、[Prompts Morio](https://prompts.morio.cc/) 271 个
- **提示词模板库弹窗**：独立 UI 组件，支持分类浏览、关键词检索、示例图预览、分批加载和一键填入输入框
- **移除上游赞助弹窗**：去掉原项目的赞助提示，界面更干净
- **焦点管理优化**：打开 / 关闭弹窗时自动释放焦点，避免移动端键盘残留

## 💖 赞助商

> 想出现在这里？联系 [bytevian@qq.com](mailto:bytevian@qq.com)

<table>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://www.sheapi.top/sign-up?aff=MvcR"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/ScreenShot_2026-08-06_174058_726.webp" alt="SheApi" width="150"></a>
</td>
<td valign="middle"><b><a href="https://www.sheapi.top/sign-up?aff=MvcR">SheApi</a></b>&nbsp;是一家可靠高效的 API 中转服务提供商，主要提供 claude-opus-5.5、GPT-6.2 Astra、gpt-6.2-sol、deepseek-v4.1-flash、gpt-image-2.6 等主流模型的高稳定中转能力，Codex 倍率补贴低至 0.06，gpt-image-2.6生图每张0.04。受邀注册送$1 体验金，每日签到还可领取专属免费额度。</td>
</tr>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://llm.lyzm.xyz/sign-up?aff=kdsN"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/08ad3929-8970-4bdc-a96b-bbfd46fa68ea-WorkBuddy-Screenshot-20261204-141137.278fd2.png" alt="生图小站" width="150"></a>
</td>
<td valign="middle"><b><a href="https://llm.lyzm.xyz/sign-up?aff=kdsN">生图小站</a></b>&nbsp;是一家低价可靠的 API 生图中转服务提供商，主要提供 gpt-image-2.6、gpt-image-2.5、gpt-image-2 生图模型的高稳定中转能力，生图每张0.003。受邀注册送$10 体验金，可免费调用生成2500张图。支持QQ邮箱注册，验证码可能在垃圾邮件里，注意查看。</td>
</tr>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://agentrouter.org/register?aff=G5Sl"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/90C5FAD072EA247822CB88BB32512A41.webp" alt="Agent Router" width="150"></a>
</td>
<td valign="middle"><b><a href="https://agentrouter.org/register?aff=G5Sl">Agent Router</a></b>&nbsp;是免费公益大模型API平台，支持gemini-4-carbon、gemini-4-neon、GPT-6.2 Sol、deepseek-v4.1-flash等主流模型，国内直连。注册送＄175（每日签到得＄25，被邀得＄50），支持GitHub/LinuxDo登录。</td>
</tr>
</table>

## 📸 界面预览

<details>
<summary><b>点击展开截图展示</b></summary>
<br>

<div align="center">
  <b>桌面端主界面</b><br>
  <img src="docs/images/example_pc_1.jpg" alt="桌面端主界面" />
</div>

<br>

<div align="center">
  <b>任务详情与实际参数</b><br>
  <img src="docs/images/example_pc_2.jpg" alt="任务详情与实际参数" />
</div>

<br>

<div align="center">
  <b>桌面端批量选择</b><br>
  <img src="docs/images/example_pc_3.jpg" alt="桌面端批量选择" />
</div>

<br>

<div align="center">
  <b>桌面端 Agent 模式</b><br>
  <img src="docs/images/example_pc_4.jpg" alt="桌面端 Agent 模式" />
</div>

<br>

<div align="center">
  <b>移动端主界面</b><br>
  <img src="docs/images/example_mb_1.jpg" alt="移动端主界面" width="420" />
</div>

<br>

<div align="center">
  <b>移动端侧滑多选</b><br>
  <img src="docs/images/example_mb_2.jpg" alt="移动端侧滑多选" width="420" />
</div>

</details>

## ✨ 核心特性

### 🎨 强大的图像生成与编辑
- **参考图与遮罩**：支持剪贴板、拖拽和图片链接，提交数量上限按模型和服务商确定。超限图片保留并置灰，悬浮或长按可查看原因；切换模型不会删除图片，提交前需移除超限图片或切换模型。参考图区高度受限，图片较多时可上下滚动；移动端横向起拖可排序。内置遮罩编辑器，自动预处理以符合官方分辨率限制；不支持遮罩的模型或输出格式点击“编辑图片”会直接进入画板；已有遮罩图会置灰，悬浮或长按可查看原因，预览右侧可移除遮罩后继续编辑；SVG 和 GIF 作为参考图时转为 PNG（GIF 取第 1 帧）。
- **画板标注**：在空白画布或参考图上用画笔、文字、图形和像素橡皮擦标注修改意图；画板与遮罩编辑器可缩放平移（Alt / Ctrl + 滚轮、Alt + 拖动、双指捏合）。GPT Image 2.5／2.6 的 OpenAI Images API 和 fal.ai 的 GPT Image 2.6 支持独立标注层；Agent、遮罩编辑及其他模型保存合成图。
- **评论标注**：在画板中用评论工具点击图片添加评论，以“@图N 评论”插入提示词，发送时附上评论在图中的位置（如 `(X=52%, Y=41%)`），复用任务时可恢复。
- **复杂度**：`auto`、`low`、`medium`、`high`，仅 GPT Image 2.6 及以上支持，在「更多」中设置；当前模型或模式不支持时选项置灰并说明原因。
- **GIF 动图**：仅画廊模式，可设置帧数（2–16，默认 9）和每帧时长（20–2000 ms，默认 200），带参考图时也可用，但不能使用遮罩。
- **SVG**：仅画廊模式，支持透明背景。Nano Banana 3 可通过 Google、New API 和 fal.ai 原生输出分层 SVG。OpenAI 兼容接口和 fal.ai 的 GPT Image 可通过文本模型编写 SVG，相关选项见 **「设置 → API 配置」**。
- **供应商支持**：各模型和接口提供不同的参数选项。Nano Banana 3 支持最高 8K、最多 14 张参考图，以及原生透明 PNG 和遮罩编辑。自定义供应商可在模板中映射对应的 `$params` 变量。
- **批量与迭代**：支持单次多图生成；一键将满意结果转为参考图，无缝开启下一轮修改。
- **多提示词批量提交**：在习惯配置中开启后，可一次粘贴多条提示词（以两个空行分隔），共用参考图和参数；支持排队或并发（默认上限 10），可随时查看进度或停止。
- **流式生成预览**：`Images API`、`Responses API` 和 Google 图像接口可流式接收中间步骤图像。
- **透明背景**：画廊模式下选择 PNG、WebP、SVG 或 GIF 后可开启，可在 API 配置页为每个配置分别选择 API 原生或本地后处理。

  > - **API 原生**：直接请求模型返回透明通道，需接口和模型支持。接口返回“不支持透明背景”类错误时，应用会提示切换为本地后处理。
  > - **本地后处理**：要求模型使用纯绿或纯洋红背景，结果返回后在浏览器中去除背景色，按所选格式保存。适合图标、贴纸、单主体素材；主体有复杂发丝、半透明材质、强反光或颜色接近背景色时，边缘可能残留或误抠。
  > - **SVG 和 GIF**：只使用 API 原生方式；自定义供应商的生成和编辑请求未映射 `$params.background` 时不提供透明背景。

### 🧠 提示词模板库
- **6693 内置中文精选模板**：覆盖电商图、海报、封面、产品图、亚洲人像、信息图和参考图编辑等场景。
- **搜索与套用**：支持按标题、描述、来源和标签检索，一键填入输入框。再次打开时可以从上次的列表位置继续浏览。
- **示例图辅助判断**：模板附带示例图，便于判断构图、画风和适用场景；GitHub 图片的 CDN 加载失败时，自动尝试对应原图。

模板保留原作者、出处和中文整理或译编标注。YouMind 提示词库采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。人物摄影可搜索「亚洲人像」，图片修改案例可搜索「参考图编辑」。

### 🤖 Agent 多轮对话模式
- **多轮对话与上下文记忆**：Agent 理解上下文并按需调用图像工具。可用 `@` 引用参考图或之前生成的图片，Agent 也会自动识别上下文中的图片。
- **并发批量生成**：`generate_image_batch` 在一轮中并发生成多张关联图像，`continue_generation` 自动追加新一轮以处理依赖关系。
- **分支与重新生成**：编辑重发或重新生成某轮消息会产生可切换的分支，图片引用只在当前分支内解析。
- **画廊同步与隔离删除**：Agent 生成的图片同步到画廊；删除对话默认保留画廊记录，删除画廊任务时自动清理对话中的图片引用。
- **可选 Web 搜索**：开启网络搜索后，Agent 可检索网络信息并展示来源。使用 Google 或 New API 的 Gemini 文本模型时也可读取网页内容。

### ⚙️ 精细化参数追踪
- **智能尺寸控制**：按模型选择比例、分辨率档位或具体宽高，自定义供应商可分别设置各模型的可选值。
- **实际参数对比**：读取每张图片的真实尺寸，推算比例和分辨率档位，并与请求参数高亮对比；同时展示质量、耗时和**模型改写后的提示词**。

### 📁 高效历史管理
- **瀑布流与画廊**：历史任务自动保存，支持按状态过滤、全屏大图预览与快捷下载；多结果任务可在详情中单独删除图片或失败记录。
- **多收藏夹管理**：同一任务可归入多个收藏夹；概览页显示封面和任务数，进入后可叠加搜索与状态筛选；支持拖拽排序、重命名、设为默认和按收藏夹打包下载 ZIP；在收藏夹页新建的任务自动归入当前收藏夹。
- **失败任务重试**：重试方式可选新建任务或覆盖原任务（不限失败任务）；覆盖时保留创建时间和收藏，耗时重新计算。
- **快捷批量操作**：桌面端支持拖拽框选、Ctrl/⌘ 连选，移动端支持侧滑多选，便于批量收藏与清理。
- **图片查看与下载**：大图预览支持左右滑动切换，移动端可长按弹出操作菜单，支持快捷下载与批量下载。
- **图片编辑历史**：在任务详情中可打开独立的编辑历史弹窗，以树状结构查看源图、多轮修改记录和批量编辑产生的分支，支持自由切换预览并跳转到对应任务详情。
- **本地存储与备份**：记录和图片默认保存在本地（网页版为 IndexedDB，客户端为本机数据目录），自动去重压缩，可打包导出 ZIP 备份。
- **多设备增量云同步**：通过[云同步](#cloud-sync)接入 S3 兼容存储或 WebDAV，按内容去重增量同步历史图片、任务、收藏夹、Agent 对话及可选配置。
### 🔌 多配置与供应商增强
- **多配置管理**：保存多个 API 配置（供应商、API Key、模型等）并快速切换；可一键复制当前配置到列表底部，配置和供应商列表均可拖拽排序。
- **多模型切换**：模型 ID 可用逗号分隔填写多个（如 `gpt-image-2.6-sunburst, gpt-image-2`），在首页切换，按配置分别记住；预置配置、URL 传参与导入导出均支持此写法。
- **模型搜索与跨配置切换**：输入框模型列表按配置分组，支持按模型名、配置名或供应商搜索；在 **「设置 → API 配置」** 中开启“在输入框模型列表中展示”，或在 **「设置 → 习惯配置」** 中开启显示全部配置，即可在首页直接选择对应配置的模型并切换配置。
- **多供应商接入**：内置 OpenAI 兼容接口（`Images API` / `Responses API`）、New API、Google、xAI、字节跳动、sub2api（异步）、fal.ai（队列），并可通过 JSON 导入自定义 HTTP 供应商（同步任务或异步任务）。模型选择器会标出已停止适配的旧代模型。
- **Gemini / Grok / Seedream 5.5 图像生成**：支持官方接口、OpenAI Images 兼容接口和 fal.ai。可在 fal.ai 模型广场查看 [Gemini（Nano Banana）](https://fal.ai/explore/search?q=nano-banana)、[Grok](https://fal.ai/explore/search?q=grok-imagine-image) 和 [Seedream 5.5](https://fal.ai/explore/search?q=seedream) 的相关模型 ID，添加参考图后自动使用编辑接口。
- **Google Search / Image Search**：部分 Gemini 模型支持网页和图片搜索，详情展示来源与搜索建议。
- **Agent 模式独立 API 配置**：原生模式使用 Responses API。混合模式可用 Responses API、Google 或 New API 作为文本配置，搭配单独的图像供应商。
- **API 代理**：OpenAI 兼容接口与 fal.ai 均可配置自定义代理；OpenAI 兼容接口还可走同源 `/api-proxy/`，由 Docker 或本地开发服务器转发，绕开浏览器 CORS 限制。
- **Codex CLI 兼容模式**：上游为 Codex CLI 时，按其实际支持的参数发送请求，并把多图生成拆成并发单图。
- **提示词防改写**：Responses API 始终在请求前加入防改写指令；开启 Codex CLI 模式后，Images API 也会加入。
- **智能诊断提示**：检测到接口异常改写或缺少常规参数时，提示开启相应的兼容模式。
- **外观与多语言配置**：支持中英文界面（跟随浏览器或系统语言自动切换，可在「设置 → 外观配置」中手动切换）、颜色模式（跟随系统、浅色、深色）、界面字体与代码字体。
- **习惯配置**：提交后清空输入、重启后保留输入、临时复用历史任务的 API 配置、重试方式、关闭提示词防改写、附加图像生成提示词、系统通知、自动检查更新、隐私模式快捷键等。
- **版本更新**：启动时检查新版本并展示更新说明；客户端可直接下载并安装更新。
- **CLI 与 Skill**：Claude Code、Codex 等本机 AI 工具可通过客户端的 CLI 生图、读取历史和修改设置，见 [Windows 桌面客户端](#desktop-client)。

---

## 🚀 部署与使用

Windows 用户可以直接安装桌面客户端；网页版可以部署到 Vercel、GitHub Pages、Cloudflare Workers、Docker 或任意静态文件服务器。

部署时可以通过环境变量 `VITE_DEFAULT_API_URL` 提供**预置配置**：部署端预先加入用户配置列表的 API 配置，格式与用户自建的配置相同，用户打开页面通常只需补充 API Key。

预置配置也可包含自定义供应商，让用户直接使用部署者配置好的非标准 API。

完整写法见 [预置配置](#preset-config)，其余变量见 [环境变量](#env-vars)。

仓库中的 GitHub Actions 工作流分别负责客户端、Vercel、GitHub Pages 和 Docker 镜像，不需要的可在 **Actions** 中选中对应工作流后停用（**Disable workflow**）。

<a id="desktop-client"></a>
<details>
<summary><strong>🖥️ 方式一：Windows 桌面客户端</strong></summary>

客户端的数据保存在本机，不受浏览器存储配额限制。桌面端和 CLI 由客户端向配置的 API 地址发送请求，不受浏览器跨域限制。

**安装**

- 本仓库发布客户端安装包后，可在 [Releases](https://github.com/88lin/gpt-image-studio/releases/latest) 中下载以 `_x64-setup.exe` 结尾的安装包。
- 安装包没有代码签名，遇到 SmartScreen 提示时点击**「更多信息 → 仍要运行」**。
- 安装到普通文件夹（如 `D:\Apps\GPT Image Studio`）。装到 `C:\Program Files` 等需要管理员权限写入的位置会导致无法保存数据。
- 数据默认保存在 `<安装目录>\data` 中，可在**「设置 → 数据管理」**中更改。

**接入 AI 工具**

Claude Code、Codex 等本机 AI 工具可以通过 CLI `gpt-image-studio` 调用客户端：生成和编辑图片、读取历史记录、查看和修改全部设置（API Key 只能写入）。命令、通信管道和随附 Skill 都使用本项目独立的名称，可与上游客户端并存。参数查询、逐张图片尺寸与结果删除等用法见 [CLI 参考](src-tauri/resources/skills/gpt-image-studio/references/cli.md)。

- `generate --image` 可重复指定参考图，按应用当前启用的模型校验数量；超限时返回错误，不创建任务。
- 安装时勾选“添加到 PATH”即可直接运行；使用时客户端需要保持打开，用法见 `gpt-image-studio --help`。
- 在 **「设置 → Skill」** 中安装随附的 Skill，AI 工具就知道何时、如何调用它；客户端启动时会自动把已安装的 Skill 更新到当前版本。

**自行构建**

需要 Rust 和 Tauri 的 Windows 构建环境，见 [Tauri 前置条件](https://v2.tauri.app/start/prerequisites/)。

```bash
npm install
npm run tauri:dev
npm run tauri:build
```

- 客户端构建读取 [`src-tauri/.env`](src-tauri/.env)，不读取根目录的 `.env`；可在 `src-tauri/.env.local` 中覆盖。
- 客户端专用变量 `VITE_WEB_APP_URL`：复制导入链接时使用的网页版地址，未设置时改用 `gpt-image-studio://` 链接。
- `tauri:build` 需设置 `TAURI_SIGNING_PRIVATE_KEY`（私钥内容或路径）和 `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`，用于给更新包签名。
- 自行分发时，用 `npx tauri signer generate` 生成自己的密钥，并替换 `src-tauri/tauri.conf.json` 中的 `plugins.updater.pubkey` 和更新地址。
- 推送 `v*` tag 时，若仓库 Secrets 配置了 `TAURI_SIGNING_PRIVATE_KEY`（及其密码），会先构建客户端并上传到 Release，成功后再部署网页版和 Docker 镜像；未配置则跳过客户端，直接部署。

</details>

<details>
<summary><strong>▲ 方式二：Vercel 一键部署（网页版推荐）</strong></summary>

**初始部署**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F88lin%2Fgpt-image-studio&project-name=gpt-image-studio&repository-name=gpt-image-studio)

点击按钮导入仓库，Vercel 会自动构建并部署。

**环境变量（可选）**

在 Vercel 项目的 **「Settings → Environment Variables」** 中添加（变量见 [环境变量](#env-vars)），添加或修改后需要重新部署。

**绑定自定义域名（国内直连）**

Vercel 分配的 `.vercel.app` 域名在国内通常无法直接访问，可在 **「Settings → Domains」** 中绑定自己的域名。

**更新方式**

`vercel.json` 关闭了默认的自动部署。Fork 本仓库后，建议配置 Deploy Hook：

1. 在 Vercel 项目的 **「Settings → Git → Deploy Hooks」** 中创建名为 `Release` 的 Hook（Branch 填 `main`），复制生成的 URL。
2. 在 Fork 仓库的 **「Settings → Secrets and variables → Actions」** 中新建 Secret `VERCEL_DEPLOY_HOOK`，填入该 URL。

配置完成后：

- **自动更新**：本仓库发布正式版本（版本号变动）后，在 Fork 页面点击 **Sync fork** 会触发 Vercel 部署；普通提交不会触发。
- **手动触发**：在 **Actions** 中选择 **Deploy to Vercel**，对 `main` 分支执行 **Run workflow**，可立即部署最新代码（包括未发布的提交）。

</details>

<details>
<summary><strong>🌐 方式三：GitHub Pages 部署</strong></summary>

通过 GitHub Actions 工作流构建并发布到 GitHub Pages。

**环境变量（可选）**

在仓库 **「Settings → Secrets and variables → Actions」** 中添加：`VITE_DEFAULT_API_URL` 放进 **Secrets**，其他变量放进 **Variables**，变量名与 [环境变量](#env-vars) 表一致。

**初始部署**

1. 在仓库 **「Settings → Pages」** 中，将 **「Build and deployment → Source」** 设为 **GitHub Actions**。
2. 在 **Actions** 中选择 **Deploy to GitHub Pages**，对 `main` 分支执行 **Run workflow**，完成首次部署。

**更新方式**

- **自动更新**：推送正式版本标签后，默认分支的工作流会部署对应的发布提交。未配置桌面签名的 Fork 在版本号变化后也可通过 **Sync fork** 部署。
- **手动触发**：同样执行 **Deploy to GitHub Pages** 工作流，可立即部署最新代码（包括未发布的提交）。

</details>

<details>
<summary><strong>☁️ 方式四：Cloudflare Workers 部署</strong></summary>

通过内置的 Wrangler 配置，将构建产物作为静态资源部署到 Cloudflare Workers。

**环境变量（可选）**

Cloudflare Workers 不会在部署后改写静态文件，变量必须在构建前设置，例如写入项目根目录的 `.env.local`，变量见 [环境变量](#env-vars)。

**部署**

```bash
npx wrangler login
npm run deploy:cf
```

`deploy:cf` 会先执行 `npm run build`，再通过 `wrangler deploy` 上传 `dist/` 目录。

</details>

<a id="docker-deployment"></a>
<details>
<summary><strong>🐳 方式五：Docker 部署</strong></summary>

如果你已将镜像发布到 `ghcr.io/88lin/gpt-image-studio:latest`，可按下面方式在服务器或本地容器环境中运行。

**Docker CLI**

```bash
docker run -d -p 8080:80 \
  -e DEFAULT_API_URL=https://api.openai.com/v1 \
  ghcr.io/88lin/gpt-image-studio:latest
```

使用 host 网络时加 `--network host`，修改监听端口用 `-e PORT=28080`。

**Docker Compose**

```yaml
services:
  gpt-image-studio:
    image: ghcr.io/88lin/gpt-image-studio:latest
    environment:
      - DEFAULT_API_URL=https://api.openai.com/v1
    ports:
      - "8080:80"
    restart: unless-stopped
```

**挂载配置文件**

`DEFAULT_API_URL` 指向容器内路径时，宿主机上的 JSON 配置文件需通过 volume 挂载：

```bash
docker run -d -p 8080:80 \
  -v ./gpt-image-config.json:/config/gpt-image-config.json:ro \
  -e DEFAULT_API_URL=/config/gpt-image-config.json \
  ghcr.io/88lin/gpt-image-studio:latest
```

**Docker 专属变量**

| 变量 | 说明 |
|------|------|
| `ENABLE_API_PROXY=true` | 开启 Nginx 同源代理，请求发往 `/api-proxy/{路径}` 再转发到 `API_PROXY_URL` |
| `API_PROXY_URL` | 代理转发的完整 API 基础地址（不自动补 `/v1`） |
| `LOCK_API_PROXY=true` | 强制开启代理，用户无法关闭；需同时设置 `ENABLE_API_PROXY=true` |
| `HOST` / `PORT` | Nginx 监听地址和端口，默认 `0.0.0.0:80` |

> 若容器外层还有自己的反向代理（Nginx、Caddy 等），需一并调整其超时时间，否则约 60 秒后的长耗时图片生成仍会失败，详见 [常见问题](#faq)。

> 旧版 `API_URL` 已拆分为 `DEFAULT_API_URL` 和 `API_PROXY_URL`，容器启动时自动兼容，无需立即修改。

**Docker 部署跨域代理（可选）**

Docker 部署的网页版遇到浏览器 CORS 限制时，可开启 Nginx 代理。

- 设置 `ENABLE_API_PROXY=true`，将 `API_PROXY_URL` 设为完整的 API 基础地址。OpenAI 兼容接口通常要写到版本前缀，如 `https://api.example.com/v1`；New API 填站点地址即可。
- 使用新配置重建容器，在 **「设置 → API 配置」** 中开启“API 代理”，请求会按 `http://localhost:8080/api-proxy/... -> API_PROXY_URL/...` 转发。

同步自定义服务商的 GET 和 POST 请求按映射路径转发，包括自定义模型列表路径。异步自定义服务商仍需直连上游。

> 开启 API 代理后，任何人都能将你的服务器作为代理来请求目标 API。建议仅在有访问控制（如 IP 白名单）或本地网络中开启。

**隐藏上游 API 地址（可选）**

同时开启 `ENABLE_API_PROXY` 和 `LOCK_API_PROXY`，真实地址只写在 `API_PROXY_URL` 中：

- OpenAI 兼容接口：`DEFAULT_API_URL` 留空或填占位地址（如 `https://proxy`）。
- 自定义供应商：预置 JSON 中的 `baseUrl` 留空并设置 `apiProxy: true`（仅支持同步配置）。

```bash
docker run -d -p 8080:80 \
  -e DEFAULT_API_URL= \
  -e API_PROXY_URL=https://real-api.example.com/v1 \
  -e ENABLE_API_PROXY=true \
  -e LOCK_API_PROXY=true \
  ghcr.io/88lin/gpt-image-studio:latest
```

**更新方式**

使用 `latest` 标签时，重新拉取镜像并重启即可（如 `docker compose pull && docker compose up -d`）。若你没有发布自己的镜像，也可以直接使用 `npm run build` 生成静态产物后部署。

</details>

<details>
<summary><strong>💻 方式六：本地开发与静态构建</strong></summary>

**1. 环境变量（可选）**

在项目根目录新建 `.env.local`：

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1
```

**2. 安装依赖并启动**

```bash
npm install
npm run dev
```

**3. 本地开发跨域代理（可选）**

本地开发遇到浏览器 CORS 限制时，可开启开发服务器代理：

```bash
cp dev-proxy.config.example.json dev-proxy.config.json
```

- 将 `dev-proxy.config.json` 中的 `target` 设为完整的 API 基础地址。代理不会自动补 `/v1`，OpenAI 兼容接口通常要写到版本前缀，如 `https://api.example.com/v1`；New API 填站点地址即可。
- 重启开发服务器，在 **「设置 → API 配置」** 中开启“API 代理”，请求会按 `http://localhost:5173/api-proxy/... -> target/...` 转发。
- 仅在 `npm run dev` 时生效，不影响构建产物。

**4. 本地故障模拟 API（可选）**

复现图片 URL 跨域、接口返回结构异常、原始响应查看等问题时，可启动内置模拟服务：

```powershell
npm run mock:api
```

用法见 [本地故障模拟 API](docs/mock-image-api.md)。

**5. 构建静态产物**

```bash
npm run build
```

产物位于 `dist/`，可部署到任意静态文件服务器（如 Nginx、Netlify）。

</details>

---

<a id="env-vars"></a>
## ⚙️ 环境变量

以下变量适用于所有部署方式。使用时注意：

- 构建时变量需在构建前设置。
- Docker 使用去掉 `VITE_` 前缀的同名变量，在容器启动时读取。
- Docker 和客户端的专用变量见各自的部署方式。

| 构建时变量 | Docker 变量 | 说明 |
|------|------|------|
| `VITE_DEFAULT_API_URL` | `DEFAULT_API_URL` | 预置配置，见下文 |
| `VITE_LOCK_PRESET_CONFIG_PARAMS=true` | `LOCK_PRESET_CONFIG_PARAMS=true` | 锁定预置配置中除 API Key 外的参数，禁止编辑随预置引入的自定义供应商；当前锁定配置引用的供应商解除引用后才能删除 |
| `VITE_PREVENT_PRESET_CONFIG_DELETION=true` | `PREVENT_PRESET_CONFIG_DELETION=true` | 禁止删除预置配置及随预置引入的自定义供应商，不锁定参数，普通配置不受影响 |
| `VITE_SHOW_PRESET_CONFIG_ONLY=true` | `SHOW_PRESET_CONFIG_ONLY=true` | 只允许使用当前预置配置，禁止创建、复制、删除、拖动配置，禁止切换供应商和管理自定义供应商；未开启锁定时参数仍可编辑，API Key 始终可编辑 |
| `VITE_SHOW_CONFIG_CHANGE_DIALOG=false` | `SHOW_CONFIG_CHANGE_DIALOG=false` | 关闭链接导入配置时的变更确认弹窗，直接导入；默认开启，已有相同配置始终不弹窗 |
| `VITE_DEFAULT_UI_FONT` | `DEFAULT_UI_FONT` | 默认界面字体：`system`（系统字体，默认）、`builtin`（内置）或本机已安装的字体名称 |
| `VITE_DEFAULT_MONO_FONT` | `DEFAULT_MONO_FONT` | 默认代码字体，取值规则同 `VITE_DEFAULT_UI_FONT` |
| `VITE_BUILTIN_FONT_SOURCE` | `BUILTIN_FONT_SOURCE` | 内置字体来源：`cdn`（默认，公共 CDN）或 `local`（[`fonts/`](fonts) 目录中的文件） |

> 旧变量 `VITE_SHOW_DEFAULT_CONFIG_ONLY`／`SHOW_DEFAULT_CONFIG_ONLY` 仍可使用，等同于对应的 `SHOW_PRESET_CONFIG_ONLY`。

---

<a id="preset-config"></a>
## 📋 预置配置

`VITE_DEFAULT_API_URL` 支持三种写法。

**1. API 地址**

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1
```

适合只提供一个配置的部署：

- 自动创建 ID 为 `default-openai` 的 OpenAI 兼容预置配置，模型、超时等使用应用默认值。
- 地址末尾带 `/` 时直接拼接接口，不补 `/v1`。
- 之后改用 JSON 或导入链接时，把 `id` 设为 `default-openai` 即可继续更新这个配置。

**2. API 地址 + 查询参数**

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1?model=gpt-image-2.6-sunburst&apiMode=images
```

在地址后追加参数，预填 Key、模型等字段。可用参数与下文 [URL 传参快速填充](#url-quick-fill) 相同（`profileId` 除外）。

**3. 完整 JSON**

需要预置多个配置、自定义供应商或 Agent 时，按下文 JSON 格式编写，再用以下任一方式提供：

- **仓库内或本地文件（推荐）**：填写相对项目根目录的路径，如 `./gpt-image-config.example.json`。Docker 中填写容器内路径，宿主机文件需挂载到容器内。
- **远程文件**：填写以 `.json` 结尾的 HTTP／HTTPS 地址，只需部署服务器能访问（可位于内网），用户浏览器不必能访问。
- **导入链接**：在 [Vercel 在线体验](https://gpt-image-2.88lin.eu.org/) 或 [GitHub Pages 在线体验](https://88lin.github.io/gpt-image-studio) 中配置好后，复制配置的导入链接（不勾选“New API 变量配置”）。链接只包含当前选中的配置及其关联的自定义供应商。

```dotenv
VITE_DEFAULT_API_URL=./gpt-image-config.example.json
VITE_DEFAULT_API_URL=https://example.com/gpt-image-config.json
VITE_DEFAULT_API_URL=https://你的域名?settings=%7B%22profiles%22%3A%5B...%5D%7D
```

本地文件、远程 JSON 和 `?settings=` 链接在构建、开发服务器启动或容器启动时校验并内嵌。自定义供应商 ID 必须唯一，且不能使用内置供应商 ID。配置或 Agent 引用无效时，部署会停止并提示原因。

**重新部署时**

- **参数更新**：API 地址、模型、超时等与上次部署快照比较。部署值变化时覆盖一次本地值，之后保留用户修改，直到部署值再次变化。
- **API Key**：始终由用户在本地管理，重新部署不覆盖。
- **排序与删除**：预置配置可拖动；预置配置和预置供应商均可删除，删除后重新部署不会恢复。需要锁定参数或禁止删除时，使用上文的限制变量。
- **下线预置清理**：部署端移除某个预置后，若用户未修改过且无历史任务引用，自动从本地删除；否则转为普通配置保留。
- **失效供应商清理**：随预置引入的自定义供应商不再被任何配置使用、且从未被用户修改时，自动清理。

<a id="preset-config-json"></a>
### JSON 格式

顶层字段：

- **`profiles`**（数组）：预置的 API 配置列表，每项对应用户配置列表中的一个配置。
- **`customProviders`**（可选数组）：配置非标准 API 的请求参数、任务查询和结果读取方式，见 [自定义供应商](#custom-provider-config)。只使用内置供应商时可省略。
- **`agent`**（可选对象）：Agent 的独立 API 模式及文本、图像配置选择，见下方示例。

`profiles` 中每项的字段：

| 字段 | 必填 | 说明 |
|------|------|------|
| `id` | 定向更新时填写 | 配置标识，见表下说明。 |
| `isDefault` | 否 | 有多个配置时为默认项设置 `true`（只能有一个），新用户首次使用时自动选中；只有一个配置时不填。 |
| `description` | 否 | 配置说明，支持 Markdown，显示在“当前配置”下方的说明卡片中。 |
| `showInModelList` | 否 | 在输入框模型列表中展示此配置及其模型，默认 `false`。当前配置的模型始终可见。 |
| `name` | 是 | 配置名称。 |
| `provider` | 是 | `"openai"`（OpenAI 兼容）、`"google"`（Google）、`"xai"`（xAI）、`"bytedance"`（字节跳动）、`"new-api"`（New API，New API 渠道优先使用）、`"sb2api-async"`（sub2api 异步，支持 OpenAI 与 Grok 分组）、`"fal"`（fal.ai），或 `customProviders` 中的供应商 ID。 |
| `baseUrl` | 是 | API 基础地址，末尾 `/` 的规则见表下说明；fal.ai 可留空。 |
| `apiProxy` | 否 | 网页版是否使用部署端 API 代理，默认 `false`。桌面端和 CLI 忽略此开关。 |
| `apiKey` | 否 | API Key。建议省略，由用户自行填写。 |
| `apiMode` | 否 | `"images"` 或 `"responses"`，默认 `"images"`。 |
| `model` | 是 | 模型 ID。多个模型以逗号分隔，默认使用第一个，用户可在首页切换。 |
| `reasoningEffort` | 否 | 文本模型推理强度：`none`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`。省略时使用模型默认值。Gemini 也会在档位不适用时使用默认值。 |
| `imageGenerationModel` | 否 | Responses API 的 `image_generation` 工具模型，可填任意该接口支持的图像模型，如 `gpt-image-2.6-sunburst`、`gpt-image-2.6-flare`；留空时不发送，使用 API 默认值。 |
| `svgModel` | 否 | SVG 编写模型。OpenAI 兼容和 New API 的 Images API 留空使用 `gpt-6.2-sol`；Responses API 留空不指定，由接口使用外层 Responses 模型或默认编写模型；fal.ai 留空使用接口默认模型；原生支持 SVG 的模型无需填写。 |
| `svgReasoningEffort` | 否 | SVG 编写模型的推理强度：`none`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`。省略时使用编写模型自身默认值，fal.ai 不适用。 |
| `streamImages` | 否 | 流式传输开关，适用于 OpenAI 兼容、New API 与 Google；Google 及 OpenAI 兼容／New API 的 Responses 模式默认开启，其余默认关闭。 |
| `transparentBackgroundMethod` | 否 | 透明背景实现方式：`"api"`（API 原生）或 `"local"`（本地后处理），默认值见表下说明。 |
| `responseFormatB64Json` | 否 | 是否要求返回 Base64 图片数据。省略时，仅网页版对 `x.ai`、`volces.com`、`bytepluses.com` 及其子域名默认开启；客户端及网页其他域名默认关闭。显式设置 `true` 或 `false` 后不随地址变化。 |
| `timeout` | 否 | 请求超时秒数，默认 600。 |

补充说明：

- **`id`**：之后的链接（查询参数 `profileId`、`settings` 链接）或预置 JSON 携带相同 ID 时，直接更新该配置而非新建。应用内普通分享链接会省略此字段。
- **`baseUrl`**：未以 `/` 结尾时按 OpenAI 规则补齐 `/v1`（Google 补齐 `/v1beta`，字节跳动补齐 `/v3`）；以 `/` 结尾时直接基于该地址请求。New API 填站点地址（末尾 `/v1`、`/v1beta` 等后缀会自动去除）。
- **`transparentBackgroundMethod` 默认值**：OpenAI 兼容、字节跳动和 fal.ai 为 `"api"`，xAI 为 `"local"`，Google 和 New API 按模型自动选择；自定义供应商的生成和编辑请求都映射了 `$params.background` 时为 `"api"`，否则为 `"local"`。

### 示例：仅 OpenAI 兼容

```json
{
  "profiles": [
    {
      "id": "my-openai",
      "description": "使用前请阅读 [接口说明](https://example.com/docs)。",
      "name": "我的 OpenAI 配置",
      "provider": "openai",
      "baseUrl": "https://api.openai.com/v1",
      "model": "gpt-image-2.6-sunburst"
    }
  ]
}
```

### 示例：New API（单配置多模型）

New API 渠道优先使用内置的 `"new-api"` 服务商，单个配置即可按各模型原生接口调用多种模型：

```json
{
  "profiles": [
    {
      "id": "example-new-api",
      "name": "New API",
      "provider": "new-api",
      "baseUrl": "https://newapi.example.com",
      "model": "gpt-image-2.6-sunburst, gemini-nano-banana-3, grok-imagine-image-2.0, doubao-seedream-5-5-261028"
    }
  ]
}
```

- 在 New API 中通过 xAI 渠道调用 Grok 图像模型时，需在该渠道开启「请求体透传」，否则参考图、比例、分辨率和质量字段会被渠道转换过滤。

### 示例：OpenAI 兼容、Google 和 xAI 多配置

```json
{
  "profiles": [
    {
      "id": "example-openai",
      "isDefault": true,
      "showInModelList": false,
      "name": "OpenAI 兼容",
      "provider": "openai",
      "baseUrl": "https://api.openai.com/v1",
      "model": "gpt-image-2.6-sunburst"
    },
    {
      "id": "example-google",
      "showInModelList": false,
      "name": "Google",
      "provider": "google",
      "baseUrl": "https://generativelanguage.googleapis.com/v1beta",
      "model": "gemini-nano-banana-3"
    },
    {
      "id": "example-xai",
      "showInModelList": false,
      "name": "xAI",
      "provider": "xai",
      "baseUrl": "https://api.x.ai/v1",
      "model": "grok-imagine-image-2.0"
    }
  ]
}
```

### 示例：预置 Agent 配置

`agent.apiConfigMode` 决定 Agent 是否使用独立的 API 配置：

- **`off`**：沿用当前 API 配置。
- **`native`**：文本模型通过 Responses API 调用 `image_generation` 工具生成图片。
- **`hybrid`**：文本模型调用自定义工具，再由图像模型生成图片，适用于非原生图像接口或希望拆分文本与图像配置的情况。

```json
{
  "profiles": [
    {
      "id": "default-openai",
      "isDefault": true,
      "name": "图像配置",
      "provider": "openai",
      "baseUrl": "https://api.example.com/v1",
      "apiMode": "images",
      "model": "image-model"
    },
    {
      "id": "default-openai-agent",
      "name": "文本配置",
      "provider": "openai",
      "baseUrl": "https://api.example.com/v1",
      "apiMode": "responses",
      "model": "text-model"
    }
  ],
  "agent": {
    "apiConfigMode": "hybrid",
    "textProfileId": "default-openai-agent",
    "imageProfileId": "default-openai"
  }
}
```

- `textProfileId` 和 `imageProfileId` 引用 `profiles` 中的 ID。
- 文本配置在 `native` 模式下须使用 Responses API 配置；在 `hybrid` 模式下可使用 Responses API、Google 或 New API 的文本模型配置。图像配置可使用任意支持的供应商。
- `agent` 及其三个字段都可省略，随部署更新和锁定的规则与预置配置相同。

---

<a id="custom-provider-config"></a>
## 🔌 自定义供应商

支持接入非标准的图像生成接口，包括同步请求和异步任务。每个模型都可按输出格式、参考图数量或其他已选参数，设置哪些参数可用、哪些必填，以及允许的取值和范围。可以通过以下两种方式让 AI 根据提示词和第三方 API 文档生成配置：

- **作为用户在网页/应用中添加**：进入 **「设置 → API 配置 → 供应商类型 → 创建自定义供应商」**，点击“复制生成提示词”，将提示词和 API 文档发给 AI；复制返回的 JSON，再回到网页或应用点击“从剪贴板粘贴并导入”。
- **作为部署者配置预置供应商**：将 [文档中的提示词](docs/custom-provider-llm-prompt.md) 和 API 文档发给 AI，获取完整配置 JSON，再按 [预置配置](#preset-config) 的说明用于部署。

`modelOverrides` 可按模型 ID（支持 `*` 通配符）配置不同接口，路径支持 `{model}` 占位符。完整字段见 [自定义供应商 LLM 提示词](docs/custom-provider-llm-prompt.md)。

**获取供应商定义**

- **AI 生成**：在 [Vercel 在线体验](https://gpt-image-2.88lin.eu.org/) 或 [GitHub Pages 在线体验](https://88lin.github.io/gpt-image-studio) 的 **「设置 → API 配置 → 供应商类型 → 创建自定义供应商 → AI 一键生成与导入」** 中粘贴第三方 API 文档生成配置，再复制该配置的导入链接作为预置值。
- **手动生成**：将 [自定义供应商 LLM 提示词](docs/custom-provider-llm-prompt.md) 和第三方 API 文档发给任意 LLM，获取完整 JSON。

**完整 JSON 示例（异步任务供应商）**

```json
{
  "customProviders": [
    {
      "id": "custom-example-task",
      "name": "示例异步任务供应商",
      "submit": {
        "path": "images/generations",
        "method": "POST",
        "contentType": "json",
        "body": {
          "model": "$profile.model",
          "prompt": "$prompt",
          "size": "$params.size",
          "quality": "$params.quality",
          "output_format": "$params.output_format",
          "output_compression": "$params.output_compression",
          "n": "$params.n",
          "image_urls": "$inputImages.dataUrls"
        },
        "taskIdPath": "data.0.task_id"
      },
      "poll": {
        "path": "tasks/{task_id}",
        "method": "GET",
        "intervalSeconds": 5,
        "statusPath": "data.status",
        "successValues": ["completed"],
        "failureValues": ["failed", "cancelled"],
        "errorPath": "data.error.message",
        "result": {
          "imageUrlPaths": ["data.result.images.*.url.*"],
          "b64JsonPaths": []
        }
      }
    }
  ],
  "profiles": [
    {
      "id": "example-profile",
      "name": "示例异步任务供应商",
      "provider": "custom-example-task",
      "baseUrl": "https://api.example.com/v1",
      "model": "gpt-image-2.6-sunburst",
      "apiMode": "images"
    }
  ]
}
```

---

<a id="cloud-sync"></a>
## ☁️ 云同步（S3 / WebDAV）

在 **「设置 → 云同步」** 中配置自己的 S3 兼容存储或 WebDAV 服务，即可在电脑、手机等多台设备之间增量同步数据，无需部署额外后端。
参与同步的设备应使用当前版本，存储服务需能在文件上传完成后立即列出该文件。

- **支持协议**：
  - **S3 兼容存储**：支持 Cloudflare R2、AWS S3、Backblaze B2、MinIO、阿里云 OSS、腾讯云 COS 等，可配置服务端点、存储桶、区域、目录前缀以及路径风格（Path-Style）。Studio 的默认目录前缀为 `gpt-image-studio`。
  - **WebDAV**：支持自建 WebDAV 容器、Alist、Nextcloud、坚果云等标准 WebDAV 服务。
- **增量同步与合并**：图片按内容哈希去重增量上传下载，任务、收藏夹与 Agent 对话按记录自动合并并同步删除；同步删除记录时会自动清理不再被引用的云端原图，在「设置 → 数据管理」中清空本机数据不会影响云端，如需手动扫描残留图片或重置远端，可在「设置 → 云同步」中清理云端未引用图片或清空云端数据。
- **可控触发与同步范围**：支持分别勾选「包含配置」（含 API 密钥与偏好设置，默认关闭）与「包含任务和图片」（覆盖范围与「数据管理」一致），并可调整传输并发数（1–16，默认 4）；默认手动点击同步，也可按需开启「启动时自动同步」。同步期间会显示高优先级进度弹窗并支持取消。
- **网页版跨域（CORS）说明**：
  - 网页版直连 S3 兼容存储时，需在存储桶中为当前站点配置 CORS 规则，允许 `GET`、`PUT`、`HEAD`、`DELETE` 方法以及 `Authorization`、`Content-Type`、`x-amz-date`、`x-amz-content-sha256` 请求头（或 `*`）。
  - 坚果云等公有 WebDAV 通常不支持浏览器跨域，网页版直连会被浏览器拦截；建议在 Windows 桌面客户端中直连，或通过同域反向代理访问自建 WebDAV，也可改用 S3 兼容存储。

---

<a id="url-quick-fill"></a>
## 🛠️ URL 传参快速填充

单个内置服务商配置可通过 URL 查询参数分享。自定义服务商、多个配置或含配置说明等复杂字段时，使用 `?settings=<JSON>`。

| 参数 | 说明 | 示例 |
|------|------|------|
| `profileId` | 目标配置 ID；匹配到同 ID 配置时直接更新 | `?profileId=my-service` |
| `provider` | 内置服务商 ID，可选 `openai`、`google`、`xai`、`bytedance`、`new-api`、`sb2api-async`、`fal`，省略时默认 `openai` | `?provider=new-api` |
| `showInModelList` | 在输入框模型列表中展示此配置及其模型，默认关闭 | `?showInModelList=true` |
| `profileName` | 配置名称，默认“URL 参数配置” | `?profileName=我的配置` |
| `apiUrl` | API Base URL | `?apiUrl=https://api.example.com/v1` |
| `apiKey` | API Key | `?apiKey=sk-xxxx` |
| `apiMode` | `images` 或 `responses`，默认 `images` | `?apiMode=responses` |
| `model` | 模型 ID，多个模型以逗号分隔，可在首页切换 | `?model=gpt-image-2.6-sunburst,gpt-image-2` |
| `reasoningEffort` | 文本模型推理强度 | `?reasoningEffort=high` |
| `imageGenerationModel` | Responses API 的图像生成工具模型，留空使用 API 默认值 | `?imageGenerationModel=gpt-image-2.6-sunburst` |
| `svgModel` | SVG 编写模型；留空行为见上方配置字段说明 | `?svgModel=gpt-6.2-sol` |
| `svgReasoningEffort` | SVG 编写模型的独立推理强度，fal.ai 不适用 | `?svgReasoningEffort=high` |
| `streamImages` | 流式传输，`true` 开启、`false` 关闭 | `?streamImages=true` |
| `streamPartialImages` | 中间步骤图像数（需配合 streamImages） | `?streamPartialImages=2` |
| `transparentBackgroundMethod` | 透明背景实现方式：`api`（原生）或 `local`（本地后处理） | `?transparentBackgroundMethod=local` |
| `responseFormatB64Json` | 是否要求返回 Base64 图片数据，留空按默认值 | `?responseFormatB64Json=false` |
| `codexCli` | Codex CLI 兼容模式 | `?codexCli=true` |
| `timeout` | 请求超时秒数 | `?timeout=600` |

手写链接省略参数时，更新已有配置会保留原值（切换服务商时，未指定的连接参数改用目标服务商的设置），新建配置使用部署或程序默认值。应用复制的链接只携带该服务商适用的参数。`reasoningEffort=`、`svgModel=`、`svgReasoningEffort=`、`responseFormatB64Json=` 均表示恢复默认。

在客户端中，复制导入链接后切回客户端，即会提示导入。

集成示例（New API 聊天系统）：

```text
https://gpt-image-2.88lin.eu.org/?provider=new-api&apiUrl={address}&apiKey={key}&model=gpt-image-2.6-sunburst
```

```text
https://88lin.github.io/gpt-image-studio?provider=new-api&apiUrl={address}&apiKey={key}&model=gpt-image-2.6-sunburst
```

---

<a id="faq"></a>
## 🩺 常见问题

<details>
<summary><strong>⏱️ 图片生成耗时超过约 1 分钟就失败</strong></summary>

**现象**：文生图、图生图进行约 60 秒后失败，提示 `504 Gateway Timeout` 或网络错误，稍后重试依旧失败；耗时较短的生成不受影响。

**原因**：请求经过了默认读超时为 60 秒的反向代理。最常见的是自建部署时挡在应用前面的 Nginx——`proxy_read_timeout` 默认 60 秒，且它计算的是两次成功读取上游数据之间的间隔。图片生成期间，非流式请求的上游没有任何数据返回，Nginx 等待满 60 秒即返回 504。使用第三方中转站时，其中转网关也可能有同样的限制。（参考上游仓库 [Issue #7](https://github.com/CookSleep/gpt_image_playground/issues/7)。）

**解决方案**：

1. **自建 Nginx 反代**：在代理 location 中加大超时，以下为实测可用的配置：

```nginx
# 长时间图像生成 / 上游 API 请求超时设置
# 解决 generations 约 60 秒被 Nginx 504 的问题
proxy_connect_timeout 60s;
proxy_send_timeout 600s;
proxy_read_timeout 600s;
send_timeout 600s;

# 请求里有图片上传、base64、较大 JSON 时保留
client_body_timeout 300s;
client_header_timeout 60s;
```

2. **Docker 部署**：镜像内的 Nginx 已按同样思路配置（`proxy_read_timeout 600s` 等，见 [`deploy/nginx.conf`](deploy/nginx.conf)），无需额外修改。但如果容器外层还有自己的 Nginx、Caddy 或 HTTPS 网关，外层代理同样需要修改；请求链路上每一层代理的超时都不应小于应用内的请求超时。

3. **应用内缓解**（设置 → API 配置，对无法修改的网关同样有效）：
   - 开启**流式传输**，并把**请求中间步骤图像数**设为 2 或 3：生成期间会持续推送中间图，代理的读超时不会触发，这是对网关超时最有效的缓解；需要服务商和网关支持流式。
   - **请求超时 (秒)** 默认 600，可按实际生成耗时调整；它只影响浏览器端的等待，且不应大于链路上任一代理的超时。

4. **GitHub Pages / Vercel / Cloudflare Workers 部署**：这些平台只托管静态文件，图片请求由浏览器直连 API 地址，链路中没有平台方的反向代理，不会出现此 60 秒限制（Vercel Serverless Functions 的时长上限也不适用，本项目不包含函数）。这些部署方式下仍出现约 1 分钟失败时，问题在 API 服务商或其中转网关一侧，可用上面的流式方案缓解，或更换无此限制的服务商。

</details>

> [!IMPORTANT]
> 给域名开启 Cloudflare 代理（小黄云）时注意：免费版代理请求上限为 100 秒（错误 524）。本应用的 API 请求由浏览器直连服务商、不经过你的域名，通常不受影响；但若把 API 也反向代理到该域名下，则需要关闭该域名的代理或升级方案。

---

<a id="announcements"></a>
## 📢 公告卡片

[`public/announcements.json`](public/announcements.json) 定义启动时显示的公告卡片，随应用一起打包。

- **添加公告**：在数组中追加一个对象，媒体文件放在 `public/announcements/` 中。
- **关闭公告**：自行部署时把该文件改为 `[]`。

| 字段 | 说明 |
|------|------|
| `id` | 必填，唯一标识；已读记录按 id 保存，换 id 才会再次提示 |
| `title` | 必填，标题 |
| `content` | 必填，Markdown 正文 |
| `note` | 可选，正文下方的次要说明（纯文本） |
| `when` | 可选，显示条件，缺省时总是显示 |
| `action` | 可选，主按钮 `{ "label": "下载客户端", "url": "https://..." }` |
| `media` | 可选，卡片顶部的媒体 `{ "type": "html" \| "image", "src": "announcements/xxx.html", "aspectRatio": "16/9" }` |
| `locales` | 可选，按语言代码（如 `"en"`、`"zh-CN"`）覆盖展示文案与媒体地址，支持 `title`、`content`、`note`、`actionLabel`、`mediaSrc`，同一 `id` 共享已读状态 |

`media.src` 为不以 `/` 开头的相对路径；`html` 页面需引用同目录下的外部 `.css`、`.js` 文件。

`when` 是一个对象，每个键都要满足：

- 值可以是字面量（等于）、数组（等于其中之一）或运算对象 `{ "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in": 值 }`。
- 可用 `all`、`any`、`not` 组合条件。
- 条件写错时该条公告不显示，并在控制台提示。

| 变量 | 取值 |
|------|------|
| `platform` | `"web"` 或 `"client"` |
| `os` | `"windows"`、`"macos"`、`"linux"`、`"android"`、`"ios"` 或 `"other"` |
| `language` | 应用当前界面语言，`"zh-CN"` 或 `"en"` |
| `version` | 当前应用版本，如 `{ "gte": "0.8.0" }` |
| `imageCount` | 画廊中成功生成的图片数 |
| `taskCount` | 画廊任务数 |
| `standalone` | 网页版是否以 PWA 方式运行 |
| `now` | 当前时间，写带时区的 ISO 时间，如 `{ "lt": "2026-12-01T00:00:00+08:00" }` |

示例：

```json
[
  { "id": "web-windows", "title": "网页版 Windows 用户", "content": "……", "when": { "platform": "web", "os": "windows" } },
  { "id": "power-user", "title": "已生成超过 100 张图片", "content": "……", "when": { "imageCount": { "gt": 100 } } }
]
```

---

## 🔤 字体许可

本项目内置以下两款字体，由 `VITE_BUILTIN_FONT_SOURCE` 决定从公共 CDN 加载还是使用 [`fonts/`](fonts) 目录中的字体文件。完整许可文本位于 [`third-party-licenses/`](third-party-licenses)，也可在应用的 **「设置 → 关于 → 第三方许可」** 中查看。

| 字体 | 版权方 | 许可 | 项目地址 | 许可文件 |
|------|------|------|------|------|
| HarmonyOS Sans SC | Huawei Device Co., Ltd. | HarmonyOS Sans Fonts License Agreement | [HarmonyOS 设计资源](https://developer.huawei.com/consumer/cn/design/resource/)，[许可证（License）](https://github.com/openharmony/resources/blob/master/LICENSE_Fonts) | [`third-party-licenses/HarmonyOS-Sans-LICENSE.txt`](third-party-licenses/HarmonyOS-Sans-LICENSE.txt) |
| Maple Mono NF CN | The Maple Mono Project Authors | SIL Open Font License 1.1 | [subframe7536/maple-font](https://github.com/subframe7536/maple-font) | [`third-party-licenses/MapleMono-LICENSE.txt`](third-party-licenses/MapleMono-LICENSE.txt) |

- HarmonyOS Sans SC 为官方未经修改的 TTF 文件（Regular、Medium、Bold）。
- Maple Mono NF CN 取自官方 v7.9 Release 的 Regular 字重，按 OFL 转换为 woff2 格式，未改动字形和名称。

## ⭐ Star History

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/88lin/gpt-image-studio/star-history/assets/my-star-history/star-history-dark.svg">
  <img alt="Star history" src="https://raw.githubusercontent.com/88lin/gpt-image-studio/star-history/assets/my-star-history/star-history-light.svg">
</picture>

---

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。
