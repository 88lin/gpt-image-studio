<div align="center">

<img src="public/pwa-icon.svg" alt="GPT Image Studio" width="128" height="128">

# GPT Image Studio

[![GitHub stars](https://img.shields.io/github/stars/88lin/gpt-image-studio?style=flat-square&logo=github&logoColor=white&color=FFB300)](https://github.com/88lin/gpt-image-studio/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/88lin/gpt-image-studio?style=flat-square&logo=github&logoColor=white&color=60A5FA)](https://github.com/88lin/gpt-image-studio/network/members)
[![License](https://img.shields.io/badge/License-MIT-34D399?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-B73BFE?style=flat-square&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[简体中文](README.md) | English

**An image generation and editing workspace for GPT Image, Gemini (Nano Banana), Grok, and Seedream**

Available as a Web UI and Windows desktop app. Supports OpenAI-compatible, Google, xAI, ByteDance, New API, sub2api, and fal.ai endpoints, plus custom provider configurations for nonstandard APIs.<br>
Supports text-to-image, reference-image editing, canvas annotations, mask editing, built-in prompt templates, and multi-turn Agent conversations, with images and history stored locally.

<br>

[![GitHub Pages Live Demo](https://img.shields.io/badge/GitHub%20Pages-%E2%9C%85%20Live%20Demo-3FB950?style=for-the-badge&logo=github&logoColor=white)](https://88lin.github.io/gpt-image-studio/en/)
&nbsp;&nbsp;&nbsp;
[![Vercel Live Demo](https://img.shields.io/badge/Vercel-%E2%9A%A1%20Live%20Demo-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://gpt-image-2.88lin.eu.org/en/)

</div>

<br>

> [!TIP]
> Both Vercel and GitHub Pages serve over HTTPS, so browsers block requests to plain HTTP local or intranet APIs (mixed content). For local/intranet HTTP APIs, self-host via `localhost` or use the same-origin `/api-proxy/` provided by Docker or the local dev server.

## 🌟 Fork Enhancements

Built on [GPT Image Playground](https://github.com/CookSleep/gpt_image_playground), this fork adds:

- **1,802 Built-in Prompt Templates**: Curated from multiple sources, searchable by title, description, source, and tags with one-click apply:
  - [Houshifang Image2Hub](https://image2hub.netlify.app/) — 145 app / poster / illustration / IP templates
  - [prompts.kkkm.cn](https://prompts.kkkm.cn/) — 292 curated prompts
  - GPT-Image-2 Showcase ([EvoLink AI](https://github.com/Evolink-AI/awesome-gpt-image-2-API-Prompts) / OpenNana) — 451 practical examples
  - Community Collections ([ZeroLu](https://github.com/ZeroLu/awesome-gpt-image), [freestylefly](https://github.com/freestylefly/awesome-gpt-image-2), [wuyoscar](https://github.com/wuyoscar/GPT-Image2-Skill), [YouMind GPT Image 2](https://github.com/YouMind-OpenLab/awesome-gpt-image-2), etc.) — 465 templates
  - Nano Banana Picks ([PicoTrex](https://github.com/PicoTrex/Awesome-Nano-Banana-images) / [YouMind-OpenLab](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts)) — 139 generation and reference-editing templates
  - Gallery Picks ([OminiAPI](https://gpt.ominiapi.top/gallery/), [OpenNana](https://opennana.com/awesome-prompt-gallery), [AIArt.Pics](https://aiart.pics/), [Prompt Hub](https://masterzs.github.io/prompt_web/), [AiWind](https://www.aiwind.org/), [Open Prompts](https://github.com/rudy2steiner/open-prompts)) — 72 templates
  - Web Showcase Picks — [YouMind](https://youmind.com/zh-CN/prompts) (119), [Prompt Atlas](https://lin351540-ship-it.github.io/prompt-atlas-jj/#gallery) (69), [Canghe](https://gpt-image2.canghe.ai/) (23), [MyImage](https://myaiimagegenerator.com/zh/) (27)
- **Prompt Template Library Modal**: Dedicated modal with category browsing, keyword search, example previews, and one-click insertion into the prompt editor.
- **No Sponsor Popups**: Removed the upstream milestone sponsor dialog for a cleaner interface.
- **Focus Management Improvements**: Automatically blurs active inputs when opening/closing modals to prevent lingering mobile keyboards.

## 💖 Sponsors

> Interested in sponsoring? Contact [bytevian@qq.com](mailto:bytevian@qq.com)

<table>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://www.sheapi.top/sign-up?aff=MvcR"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/ScreenShot_2026-08-06_174058_726.webp" alt="SheApi" width="150"></a>
</td>
<td valign="middle"><b><a href="https://www.sheapi.top/sign-up?aff=MvcR">SheApi</a></b>&nbsp;is a reliable, high-efficiency API relay offering stable access to mainstream models including claude-opus-5.5, GPT-6.2 Astra, gpt-6.2-sol, deepseek-v4.1-flash, and gpt-image-2.6 (from $0.04/image). Sign up via invite for $1 trial credit plus daily check-in bonuses.</td>
</tr>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://llm.lyzm.xyz/sign-up?aff=kdsN"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/08ad3929-8970-4bdc-a96b-bbfd46fa68ea-WorkBuddy-Screenshot-20261204-141137.278fd2.png" alt="生图小站" width="150"></a>
</td>
<td valign="middle"><b><a href="https://llm.lyzm.xyz/sign-up?aff=kdsN">生图小站</a></b>&nbsp;is a low-cost, reliable image API relay supporting gpt-image-2.6, gpt-image-2.5, and gpt-image-2 (from $0.003/image). Sign up via invite for $10 trial credit (~2,500 images).</td>
</tr>
<tr>
<td width="180" align="center" valign="middle">
  <a href="https://agentrouter.org/register?aff=G5Sl"><img src="https://raw.githubusercontent.com/88lin/picx-images-hosting/master/90C5FAD072EA247822CB88BB32512A41.webp" alt="Agent Router" width="150"></a>
</td>
<td valign="middle"><b><a href="https://agentrouter.org/register?aff=G5Sl">Agent Router</a></b>&nbsp;is a free community LLM API platform supporting gemini-4-carbon, gemini-4-neon, GPT-6.2 Sol, deepseek-v4.1-flash, and more. Sign up for $175 credit ($25 daily check-in, $50 referral bonus) with GitHub/LinuxDo login.</td>
</tr>
</table>

---

## 📸 Preview

<details>
<summary><b>Click to expand screenshots</b></summary>
<br>

<div align="center">
  <b>Desktop main interface</b><br>
  <img src="docs/images/example_pc_1.en.jpg" alt="Desktop main interface" />
</div>

<br>

<div align="center">
  <b>Task details and actual parameters</b><br>
  <img src="docs/images/example_pc_2.en.jpg" alt="Task details and actual parameters" />
</div>

<br>

<div align="center">
  <b>Desktop batch selection</b><br>
  <img src="docs/images/example_pc_3.en.jpg" alt="Desktop batch selection" />
</div>

<br>

<div align="center">
  <b>Desktop Agent mode</b><br>
  <img src="docs/images/example_pc_4.en.jpg" alt="Desktop Agent mode" />
</div>

<br>

<div align="center">
  <b>Mobile main interface</b><br>
  <img src="docs/images/example_mb_1.en.jpg" alt="Mobile main interface" width="420" />
</div>

<br>

<div align="center">
  <b>Mobile swipe multi-select</b><br>
  <img src="docs/images/example_mb_2.en.jpg" alt="Mobile swipe multi-select" width="420" />
</div>

</details>

---

## ✨ Features

- **Multi-model & multi-provider**: Supports GPT Image, Gemini (Nano Banana), Grok, Seedream, and other mainstream image models. Save multiple API profiles, quickly search and switch models, and get automatic warnings for unsupported legacy models.
- **Connect nonstandard APIs**: Configure request mappings and response extraction through [Custom Providers](#custom-provider-config) without touching code—or have an external LLM generate the configuration from API documentation.
- **From generation to refinement**: Supports multiple reference images, local masks, drawing canvas, and comment annotations. Feed generated results directly into the next edit pass, and produce transparent backgrounds, SVGs, or GIFs where supported by the model.
- **Image edit history**: Open a dedicated edit history modal from task details to browse the source image, iterative edits, and branches in a tree view, preview any version, and jump straight to its task details.
- **Batch generation & live preview**: Generate multiple images per prompt or submit multiple prompts in batch with queued or concurrent execution. Includes streaming previews, live progress tracking, and failed-task retry.
- **Multi-turn Agent creation**: Generate and iterate on images through conversation, reference earlier outputs, switch conversation branches, and enable web search when needed. Supports both native mode and hybrid mode (separate text and image profiles), with generated images synced to the gallery.
- **Transparent parameters & outputs**: Pick aspect ratios, resolution tiers, or custom dimensions; inspect actual image size, elapsed time, and revised prompts; and highlight differences between requested and returned parameters.
- **Local gallery & collections**: Stores tasks and images locally with search, filtering, multiple collections, batch download, and backup. Delete individual images from a task or remove failed records cleanly.
- **Incremental multi-device cloud sync**: Connect S3-compatible storage or WebDAV via [Cloud Sync](#cloud-sync) for content-deduplicated incremental sync of images, tasks, collections, Agent conversations, and optional configurations.
- **Great on desktop and mobile**: Supports paste, drag-and-drop, marquee selection, and mobile swipe multi-select, with Chinese & English UI (automatically matches your browser or system language, or switch manually in **Settings → Appearance**), themes, fonts, and preference settings. The Windows desktop app adds in-app updates and local AI tool integration.

---

## 🚀 Deployment & Usage

Windows users can install the desktop app directly. The web app can be deployed to Vercel, GitHub Pages, Cloudflare Workers, Docker, or any static file host.

During deployment, you can set `VITE_DEFAULT_API_URL` to provide **preset configurations**—API profiles pre-populated into the user's profile list in the same format as user-created profiles, so users typically only need to enter an API key.

Preset configurations can also bundle custom providers so users can immediately use nonstandard APIs configured by the deployer.

See [Preset Configuration](#preset-config) for the full format and [Environment Variables](#env-vars) for all supported variables.

GitHub Actions workflows in this repository handle the desktop app, Vercel, GitHub Pages, and Docker images independently. You can disable any workflow you do not need under **Actions → Disable workflow**.

<a id="desktop-client"></a>
<details>
<summary><strong>🖥️ Option 1: Windows Desktop App</strong></summary>

The desktop app stores data locally without browser storage quota limits. Both the desktop UI and CLI send requests directly to configured API URLs, bypassing browser CORS restrictions.

**Installation**

- Download the installer ending in `_x64-setup.exe` from [Releases](https://github.com/88lin/gpt-image-studio/releases/latest).
- The installer is not code-signed. If Windows SmartScreen appears, click **More info → Run anyway**.
- Install into a regular user-writable folder (such as `D:\Apps\GPT Image Studio`). Installing to `C:\Program Files` or another administrator-protected folder prevents the app from saving data.
- Data is saved in `<install-dir>\data` by default and can be changed in **Settings → Data management**.

**AI Tool Integration**

Local AI tools such as Claude Code and Codex can invoke the desktop app via the `gpt-image-studio` CLI to generate and edit images, read history, and manage configurations. The CLI, named pipe, and bundled Skill use dedicated names and can coexist with the upstream app.

Check "Add to PATH" during installation, then install the bundled Skill in **Settings → Skill** so AI tools know how to invoke the CLI. Keep the desktop app running while in use; installed Skills update automatically with the app. See the [CLI Reference](src-tauri/resources/skills/en/gpt-image-studio/references/cli.md) for usage details.

**Building from Source**

Requires the Rust and Tauri Windows build environment. See the [Tauri Prerequisites](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run tauri:dev
npm run tauri:build
```

- Desktop builds read [`src-tauri/.env`](src-tauri/.env) instead of the repository root `.env`; override values in `src-tauri/.env.local`.
- Desktop-only variable `VITE_WEB_APP_URL`: web app base URL used when copying import links. When unset, `gpt-image-studio://` links are used instead.
- `tauri:build` requires `TAURI_SIGNING_PRIVATE_KEY` (key contents or file path) and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` to sign update packages.
- For self-distribution, generate your own signing key with `npx tauri signer generate` and update `plugins.updater.pubkey` and the update endpoint in `src-tauri/tauri.conf.json`.
- Pushing a `v*` tag builds the desktop app and uploads it to the Release first when `TAURI_SIGNING_PRIVATE_KEY` (and its password) are configured in repository Secrets, then triggers web and Docker deployments after it succeeds. If not configured, the desktop build is skipped and web/Docker deployments run directly.

</details>

<details>
<summary><strong>▲ Option 2: Vercel One-Click Deployment (Recommended for Web)</strong></summary>

**Initial Deployment**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F88lin%2Fgpt-image-studio&project-name=gpt-image-studio&repository-name=gpt-image-studio)

Click the button to import the repository; Vercel builds and deploys automatically.

**Environment Variables (Optional)**

Add variables in your Vercel project under **Settings → Environment Variables** (see [Environment Variables](#env-vars)), then redeploy after adding or changing them.

**Custom Domain**

Default `.vercel.app` domains may not be directly reachable from mainland China. You can bind your own domain under **Settings → Domains**.

**Updating**

Default automatic deployments are disabled in `vercel.json`. After forking this repository, configuring a Deploy Hook is recommended:

1. In your Vercel project, go to **Settings → Git → Deploy Hooks**, create a hook named `Release` for branch `main`, and copy the generated URL.
2. In your forked repository, go to **Settings → Secrets and variables → Actions** and add a Secret named `VERCEL_DEPLOY_HOOK` with that URL.

Once configured:

- **Automatic updates**: When this repository publishes a new release (version bump), clicking **Sync fork** on your fork triggers a Vercel deployment. Regular commits do not trigger deployments.
- **Manual trigger**: Under **Actions**, select **Deploy to Vercel** and run **Run workflow** on `main` to deploy the latest code immediately (including unreleased commits).

</details>

<details>
<summary><strong>🌐 Option 3: GitHub Pages Deployment</strong></summary>

Builds and publishes to GitHub Pages via GitHub Actions.

**Environment Variables (Optional)**

Configure them in your repository under **Settings → Secrets and variables → Actions**: put `VITE_DEFAULT_API_URL` in **Secrets** and all other variables in **Variables**, using the names listed in [Environment Variables](#env-vars).

**Initial Deployment**

1. In your repository, go to **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. Go to **Actions**, select **Deploy to GitHub Pages**, and click **Run workflow** on `main` to run the first deployment.

**Updating**

- **Automatic updates**: When this repository publishes a new release (version bump), clicking **Sync fork** on your fork automatically builds and deploys. Regular commits do not trigger deployments.
- **Manual trigger**: Run the **Deploy to GitHub Pages** workflow to deploy the latest code immediately (including unreleased commits).

</details>

<details>
<summary><strong>☁️ Option 4: Cloudflare Workers Deployment</strong></summary>

Deploys the static build output to Cloudflare Workers using the included Wrangler configuration.

**Environment Variables (Optional)**

Cloudflare Workers does not rewrite static files after deployment, so variables must be set before building (for example in `.env.local` at the project root). See [Environment Variables](#env-vars).

**Deploy**

```bash
npx wrangler login
npm run deploy:cf
```

`deploy:cf` runs `npm run build` and uploads `dist/` via `wrangler deploy`.

</details>

<a id="docker-deployment"></a>
<details>
<summary><strong>🐳 Option 5: Docker Deployment</strong></summary>

Run the official container image on a server or locally.

**Docker CLI**

```bash
docker run -d -p 8080:80 \
  -e DEFAULT_API_URL=https://api.openai.com/v1 \
  ghcr.io/88lin/gpt-image-studio:latest
```

Add `--network host` for host networking, and set `-e PORT=28080` to change the listen port.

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

**Mounting a Configuration File**

When `DEFAULT_API_URL` points to a path inside the container, mount the host JSON file as a volume:

```bash
docker run -d -p 8080:80 \
  -v ./gpt-image-config.json:/config/gpt-image-config.json:ro \
  -e DEFAULT_API_URL=/config/gpt-image-config.json \
  ghcr.io/88lin/gpt-image-studio:latest
```

**Docker-Specific Variables**

| Variable | Description |
|------|------|
| `ENABLE_API_PROXY=true` | Enables Nginx same-origin proxying: requests to `/api-proxy/{path}` are forwarded to `API_PROXY_URL` |
| `API_PROXY_URL` | Full upstream API base URL to forward to (does not append `/v1` automatically) |
| `LOCK_API_PROXY=true` | Forces the proxy on so users cannot disable it; requires `ENABLE_API_PROXY=true` |
| `HOST` / `PORT` | Nginx listen address and port (default `0.0.0.0:80`) |

> The legacy `API_URL` variable has been split into `DEFAULT_API_URL` and `API_PROXY_URL`. Existing setups using `API_URL` remain compatible on startup without immediate changes.

**CORS Proxy for Docker Deployments (Optional)**

If a Docker-hosted web deployment hits browser CORS restrictions, enable the built-in Nginx proxy:

- Set `ENABLE_API_PROXY=true` and set `API_PROXY_URL` to the full upstream API base URL. For OpenAI-compatible APIs, include the version prefix such as `https://api.example.com/v1`; for New API, use the site base URL.
- Recreate the container with the updated variables, then enable **API proxy** in **Settings → API configuration**. Requests are forwarded as `http://localhost:8080/api-proxy/... -> API_PROXY_URL/...`.

Synchronous custom providers forward both GET and POST requests along their mapped paths, including custom model-list endpoints. Asynchronous custom providers still connect directly to the upstream host.

> Enabling the API proxy allows anyone who can reach your server to proxy requests to the target API. Only enable it behind access control (such as an IP allowlist) or on a local network.

**Hiding the Upstream API URL (Optional)**

Enable both `ENABLE_API_PROXY` and `LOCK_API_PROXY` so the real URL only lives in `API_PROXY_URL`:

- OpenAI-compatible APIs: leave `DEFAULT_API_URL` empty or set a placeholder URL (such as `https://proxy`).
- Custom providers: leave `baseUrl` empty in the preset JSON and set `apiProxy: true` (synchronous providers only).

```bash
docker run -d -p 8080:80 \
  -e DEFAULT_API_URL= \
  -e API_PROXY_URL=https://real-api.example.com/v1 \
  -e ENABLE_API_PROXY=true \
  -e LOCK_API_PROXY=true \
  ghcr.io/88lin/gpt-image-studio:latest
```

**Updating**

When tracking `latest`, pull the updated image and recreate the container (for example `docker compose pull && docker compose up -d`). Use version tags (such as `0.2.x`) to pin a specific release.

</details>

<details>
<summary><strong>💻 Option 6: Local Development & Static Build</strong></summary>

**1. Environment Variables (Optional)**

Create `.env.local` in the project root:

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1
```

**2. Install Dependencies and Start**

```bash
npm install
npm run dev
```

**3. Local Development CORS Proxy (Optional)**

If local development hits browser CORS restrictions, enable the dev server proxy:

```bash
cp dev-proxy.config.example.json dev-proxy.config.json
```

- Set `target` in `dev-proxy.config.json` to the full upstream API base URL. The proxy does not append `/v1` automatically: include the version prefix for OpenAI-compatible APIs (e.g. `https://api.example.com/v1`), or use the site URL for New API.
- Restart the dev server and enable **API proxy** in **Settings → API configuration**. Requests are forwarded as `http://localhost:5173/api-proxy/... -> target/...`.
- Only active during `npm run dev`; does not affect production builds.

**4. Local Fault-Simulation Mock API (Optional)**

To reproduce cross-origin image URL failures, malformed API responses, or raw response inspection, start the built-in mock server:

```powershell
npm run mock:api
```

See [Local Fault-Simulation Mock API](docs/mock-image-api.md) for usage.

**5. Build Static Assets**

```bash
npm run build
```

Output is written to `dist/` and can be hosted on any static file server (such as Nginx or Netlify).

</details>

---

<a id="env-vars"></a>
## ⚙️ Environment Variables

The following variables apply to all deployment methods:

- Build-time variables must be set before building.
- Docker uses the same variable names without the `VITE_` prefix and reads them at container startup.
- Docker-only and desktop-only variables are documented in their respective deployment sections above.

| Build-Time Variable | Docker Variable | Description |
|------|------|------|
| `VITE_DEFAULT_API_URL` | `DEFAULT_API_URL` | Preset configuration; see below |
| `VITE_LOCK_PRESET_CONFIG_PARAMS=true` | `LOCK_PRESET_CONFIG_PARAMS=true` | Locks all parameters in preset profiles except API key and prevents editing custom providers bundled with presets; referenced providers can only be deleted after being unreferenced |
| `VITE_PREVENT_PRESET_CONFIG_DELETION=true` | `PREVENT_PRESET_CONFIG_DELETION=true` | Prevents deleting preset profiles and custom providers bundled with presets without locking their parameters; regular profiles are unaffected |
| `VITE_SHOW_PRESET_CONFIG_ONLY=true` | `SHOW_PRESET_CONFIG_ONLY=true` | Restricts users to current preset profiles only—disables creating, duplicating, deleting, or reordering profiles, switching providers, and managing custom providers. Parameters remain editable unless locked, and API key is always editable |
| `VITE_SHOW_CONFIG_CHANGE_DIALOG=false` | `SHOW_CONFIG_CHANGE_DIALOG=false` | Skips the confirmation dialog when importing configurations via links (enabled by default; identical existing configurations never show a dialog) |
| `VITE_DEFAULT_UI_FONT` | `DEFAULT_UI_FONT` | Default interface font: `system` (default), `builtin`, or the name of a locally installed font |
| `VITE_DEFAULT_MONO_FONT` | `DEFAULT_MONO_FONT` | Default code font; accepts the same values as `VITE_DEFAULT_UI_FONT` |
| `VITE_BUILTIN_FONT_SOURCE` | `BUILTIN_FONT_SOURCE` | Built-in font source: `cdn` (default, public CDN) or `local` (files in [`fonts/`](fonts)) |

> The legacy `VITE_SHOW_DEFAULT_CONFIG_ONLY` / `SHOW_DEFAULT_CONFIG_ONLY` variables are still supported as aliases for `SHOW_PRESET_CONFIG_ONLY`.

---

<a id="preset-config"></a>
## 📋 Preset Configuration

`VITE_DEFAULT_API_URL` supports three formats.

**1. API URL**

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1
```

Best for single-profile deployments:

- Automatically creates an OpenAI-compatible preset profile with ID `default-openai` using default model, timeout, and other settings.
- A trailing `/` appends endpoint paths directly without adding `/v1`.
- If you later switch to JSON or an import link, keep `"id": "default-openai"` to update this profile in place.

**2. API URL + Query Parameters**

```dotenv
VITE_DEFAULT_API_URL=https://api.openai.com/v1?model=gpt-image-2.6-sunburst&apiMode=images
```

Append query parameters to prefill key, model, and other fields. Supported parameters match [Quick Fill via URL Parameters](#url-quick-fill) (except `profileId`).

**3. Full JSON**

To preconfigure multiple profiles, custom providers, or Agent settings, write JSON in the format below and supply it via any of these methods:

- **Local or repository file (recommended)**: path relative to the project root, such as `./gpt-image-config.example.json`. In Docker, specify the path inside the container and mount the host file.
- **Remote file**: an HTTP/HTTPS URL ending in `.json`. Only the build or deployment server needs access (intranet URLs are fine); end-user browsers do not fetch it.
- **Import link**: configure a profile in the [Vercel Live Demo](https://gpt-image-2.88lin.eu.org) or [GitHub Pages Live Demo](https://88lin.github.io/gpt-image-studio) and copy its import URL (with **New API variables** unchecked). The link includes only the active profile and its associated custom provider.

```dotenv
VITE_DEFAULT_API_URL=./gpt-image-config.example.json
VITE_DEFAULT_API_URL=https://example.com/gpt-image-config.json
VITE_DEFAULT_API_URL=https://your-domain.example.com?settings=%7B%22profiles%22%3A%5B...%5D%7D
```

Local files, remote JSON, and `?settings=` links are validated and embedded at build time, dev server startup, or container startup. Custom provider IDs must be unique and cannot collide with built-in provider IDs. Invalid profile or Agent references fail the deployment with an error message.

**Redeployment Behavior**

- **Parameter updates**: API URL, model, timeout, and other parameters are compared against the previous deployment snapshot. When a deployed value changes, the local value is updated once; subsequent user edits are preserved until the deployed value changes again.
- **API Key**: Always managed locally by the user and never overwritten on redeployment.
- **Reordering & deletion**: Preset profiles can be reordered, and both preset profiles and preset providers can be deleted (and stay deleted across redeployments). Use the restriction variables above to lock parameters or prevent deletion.
- **Removed presets**: When a preset is removed from deployment, it is automatically deleted locally if untouched by the user and unreferenced by history tasks; otherwise it is converted into a regular profile.
- **Unused preset providers**: Custom providers bundled with presets are automatically removed once no profile references them and they have never been edited by the user.

<a id="preset-config-json"></a>
### JSON Format

Top-level fields:

- **`profiles`** (array): List of preset API profiles, one per entry in the user's profile list.
- **`customProviders`** (optional array): Request parameters, polling, and response extraction definitions for nonstandard APIs; see [Custom Providers](#custom-provider-config). Omit when using only built-in providers.
- **`agent`** (optional object): Separate Agent API configuration mode and text/image profile references; see the example below.

Fields for each item in `profiles`:

| Field | Required | Description |
|------|------|------|
| `id` | For in-place updates | Profile identifier; see notes below. |
| `isDefault` | No | Set `true` on one profile when providing multiple presets so new users select it automatically. Omit for a single profile. |
| `description` | No | Profile description (supports Markdown), shown in the info card below **Current configuration**. |
| `showInModelList` | No | Show this profile and its models in the prompt input's model list (default `false`). The active profile's models are always shown. |
| `name` | Yes | Profile display name. |
| `provider` | Yes | `"openai"` (OpenAI-compatible), `"google"` (Google), `"xai"` (xAI), `"bytedance"` (ByteDance), `"new-api"` (New API; recommended for New API channels), `"sb2api-async"` (sub2api async, supports OpenAI and Grok groups), `"fal"` (fal.ai), or a custom provider ID from `customProviders`. |
| `baseUrl` | Yes | API base URL (see trailing `/` rules below); may be omitted for fal.ai. |
| `apiProxy` | No | Whether the web app routes requests through the deployment API proxy (default `false`). Ignored by desktop and CLI. |
| `apiKey` | No | API key. Recommended to omit so users enter their own. |
| `apiMode` | No | `"images"` or `"responses"` (default `"images"`). |
| `model` | Yes | Model ID(s). Separate multiple models with commas; the first is active by default and users can switch on the home screen. |
| `reasoningEffort` | No | Reasoning effort for text models: `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, or `max`. Uses the model default when omitted. |
| `imageGenerationModel` | No | Model for the Responses API `image_generation` tool (any model supported by the endpoint, e.g. `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`). Omitted when empty to use the API default. |
| `svgModel` | No | SVG generation model. When empty: OpenAI-compatible and New API Images API default to `gpt-6.2-sol`; Responses API leaves it unspecified to use the outer Responses model or endpoint default; fal.ai uses the endpoint default. Not needed for models with native SVG support. |
| `svgReasoningEffort` | No | Reasoning effort for the SVG model: `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, or `max`. Uses the model's own default when omitted; not applicable to fal.ai. |
| `streamImages` | No | Enables streaming for OpenAI-compatible, New API, and Google. Defaults to `true` for Google and for OpenAI-compatible / New API Responses mode; `false` otherwise. |
| `transparentBackgroundMethod` | No | Transparent background method: `"api"` (native API) or `"local"` (local post-processing); see default rules below. |
| `responseFormatB64Json` | No | Whether to request Base64 image responses. When omitted, defaults to `true` only in the web app for `x.ai`, `volces.com`, `bytepluses.com`, and their subdomains, and `false` elsewhere (including desktop). Explicit `true` or `false` values do not change with the URL. |
| `timeout` | No | Request timeout in seconds (default `600`). |

Notes:

- **`id`**: Future links (`profileId` query parameter or `?settings=` links) or preset JSON carrying the same ID update this profile in place instead of creating a duplicate. Standard share links copied in-app omit this field.
- **`baseUrl`**: Without a trailing `/`, `/v1` is appended for OpenAI-compatible endpoints (`/v1beta` for Google, `/v3` for ByteDance). With a trailing `/`, requests are appended directly to the given URL. For New API, provide the site URL (trailing `/v1`, `/v1beta`, etc. are stripped automatically).
- **`transparentBackgroundMethod` defaults**: `"api"` for OpenAI-compatible, ByteDance, and fal.ai; `"local"` for xAI; automatic per model for Google and New API; `"api"` for custom providers when both generation and editing map `$params.background`, otherwise `"local"`.

### Example: OpenAI-Compatible Only

```json
{
  "profiles": [
    {
      "id": "my-openai",
      "description": "Read the [API docs](https://example.com/docs) before getting started.",
      "name": "My OpenAI Profile",
      "provider": "openai",
      "baseUrl": "https://api.openai.com/v1",
      "model": "gpt-image-2.6-sunburst"
    }
  ]
}
```

### Example: New API (Single Profile, Multiple Models)

Use the built-in `"new-api"` provider for New API channels so a single profile can invoke multiple model families through their native endpoints:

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

- When calling Grok image models via an xAI channel in New API, enable request body passthrough on that channel; otherwise reference images, aspect ratio, resolution, and quality fields will be stripped during channel conversion.

### Example: Multiple Profiles (OpenAI-Compatible, Google, and xAI)

```json
{
  "profiles": [
    {
      "id": "example-openai",
      "isDefault": true,
      "showInModelList": false,
      "name": "OpenAI-Compatible",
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

### Example: Preset Agent Configuration

`agent.apiConfigMode` controls whether Agent uses separate API configurations (configured in **Settings → Agent configuration**):

- **`off`**: Uses the current API profile.
- **`native`**: The text model invokes the Responses API `image_generation` tool to generate images.
- **`hybrid`**: The text model invokes a custom tool and delegates image generation to a separate image profile—useful for non-native image endpoints or splitting text and image providers.

```json
{
  "profiles": [
    {
      "id": "default-openai",
      "isDefault": true,
      "name": "Image Profile",
      "provider": "openai",
      "baseUrl": "https://api.example.com/v1",
      "apiMode": "images",
      "model": "image-model"
    },
    {
      "id": "default-openai-agent",
      "name": "Text Profile",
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

- `textProfileId` and `imageProfileId` reference IDs in `profiles`.
- The text profile must use Responses API in `native` mode, and may use a Responses API, Google, or New API text model profile in `hybrid` mode. The image profile can use any supported provider.
- `agent` and all three of its fields are optional, and follow the same redeployment update and locking rules as preset profiles.

---

<a id="custom-provider-config"></a>
## 🔌 Custom Providers

Connect nonstandard image generation APIs, including both synchronous requests and asynchronous task polling. Each model can define which parameters are enabled or required—as well as allowed values and ranges—based on output format, reference image count, or other selected parameters. You can have an LLM generate the configuration from third-party API documentation in two ways:

- **As a user in the web or desktop app**: Open **Settings → API configuration → Provider type → Create custom provider**, click **Copy generation prompt**, and send the prompt along with the API docs to an LLM. Copy the returned JSON, then click **Paste and import** back in the app.
- **As a deployer bundling preset providers**: Send the [prompt in the documentation](docs/custom-provider-llm-prompt.en.md) along with the API docs to an LLM to produce a full configuration JSON, then deploy it as described in [Preset Configuration](#preset-config).

For the full schema, field reference, parameter examples, and copy-ready LLM prompt, see the [Custom Provider Configuration Guide](docs/custom-provider-llm-prompt.en.md).

---

<a id="cloud-sync"></a>
## ☁️ Cloud Sync (S3 / WebDAV)

Configure your own S3-compatible storage or WebDAV server in **Settings → Cloud sync** to incrementally sync data across desktops, phones, and other devices with no extra backend required.

- **Supported protocols**:
  - **S3-compatible storage**: Works with Cloudflare R2, AWS S3, Backblaze B2, MinIO, Alibaba Cloud OSS, Tencent Cloud COS, and more, with configurable endpoint, bucket, region, folder prefix, and Path-Style access.
  - **WebDAV**: Works with self-hosted WebDAV containers, Alist, Nextcloud, Nutstore (Jianguoyun), and other standard WebDAV servers.
- **Incremental sync & merging**: Images are deduplicated by content hash and uploaded/downloaded incrementally. Tasks, collections, and Agent conversations merge per record and propagate deletions. Deleting records automatically removes unreferenced cloud images. Clearing local data in **Settings → Data management** does not affect the cloud; to manually scan for leftover images or reset remote data, use **Clean up unreferenced cloud images** or **Clear cloud data** in **Settings → Cloud sync**.
- **Configurable triggers & scope**: Toggle **Include configurations** (API keys and preferences; off by default) and **Include tasks and images** (matches the scope of **Settings → Data management**) independently, and tune transfer concurrency (1–16, default 4). Sync is manual by default and can optionally run on startup via **Sync automatically at startup**. A high-priority progress dialog is shown during sync with cancel support.
- **Web CORS notes**:
  - Connecting directly from the web app to S3-compatible storage requires configuring CORS on the bucket to allow `GET`, `PUT`, `HEAD`, and `DELETE` methods as well as `Authorization`, `Content-Type`, `x-amz-date`, and `x-amz-content-sha256` headers (or `*`).
  - Public WebDAV services such as Nutstore typically block cross-origin browser requests. Use the Windows desktop app for direct WebDAV access, put a self-hosted WebDAV server behind a same-origin reverse proxy, or use S3-compatible storage instead.

---

<a id="url-quick-fill"></a>
## 🛠️ Quick Fill via URL Parameters

A single built-in provider profile can be shared via URL query parameters. For custom providers, multiple profiles, or rich fields such as profile descriptions, use `?settings=<JSON>`.

| Parameter | Description | Example |
|------|------|------|
| `profileId` | Target profile ID; updates an existing profile with the same ID in place | `?profileId=my-service` |
| `provider` | Built-in provider ID: `openai`, `google`, `xai`, `bytedance`, `new-api`, `sb2api-async`, or `fal` (default `openai`) | `?provider=new-api` |
| `showInModelList` | Show this profile and its models in the input model list (default `false`) | `?showInModelList=true` |
| `profileName` | Profile name | `?profileName=MyConfig` |
| `apiUrl` | API Base URL | `?apiUrl=https://api.example.com/v1` |
| `apiKey` | API Key | `?apiKey=sk-xxxx` |
| `apiMode` | `images` or `responses` (default `images`) | `?apiMode=responses` |
| `model` | Model ID(s), comma-separated; switchable from the home screen | `?model=gpt-image-2.6-sunburst,gpt-image-2` |
| `reasoningEffort` | Reasoning effort for text models | `?reasoningEffort=high` |
| `imageGenerationModel` | Responses API image generation tool model; uses API default when empty | `?imageGenerationModel=gpt-image-2.6-sunburst` |
| `svgModel` | SVG generation model; see profile field notes above for empty behavior | `?svgModel=gpt-6.2-sol` |
| `svgReasoningEffort` | Separate reasoning effort for the SVG model (not applicable to fal.ai) | `?svgReasoningEffort=high` |
| `streamImages` | Streaming toggle: `true` or `false` | `?streamImages=true` |
| `streamPartialImages` | Number of partial streaming images (requires `streamImages`) | `?streamPartialImages=2` |
| `transparentBackgroundMethod` | Transparent background method: `api` (native) or `local` (local post-processing) | `?transparentBackgroundMethod=local` |
| `responseFormatB64Json` | Whether to request Base64 image data; uses default when empty | `?responseFormatB64Json=false` |
| `codexCli` | Codex CLI compatibility mode | `?codexCli=true` |
| `timeout` | Request timeout in seconds | `?timeout=600` |

When hand-crafted links omit parameters, updating an existing profile preserves its current values (if switching providers, unspecified connection settings adopt the target provider's defaults), while creating a new profile uses deployment or app defaults. Links copied from the app include only parameters applicable to that provider. Passing empty values such as `reasoningEffort=`, `svgModel=`, `svgReasoningEffort=`, or `responseFormatB64Json=` resets those fields to default.

In the desktop app, copying an import link and switching back to the app prompts you to import it automatically.

Integration examples (New API chat UI):

```text
https://gpt-image-2.88lin.eu.org?provider=new-api&apiUrl={address}&apiKey={key}&model=gpt-image-2.6-sunburst
```

```text
https://88lin.github.io/gpt-image-studio?provider=new-api&apiUrl={address}&apiKey={key}&model=gpt-image-2.6-sunburst
```

---

<a id="announcements"></a>
## 📢 Announcement Cards

[`public/announcements.json`](public/announcements.json) defines announcement cards displayed on startup and is bundled with the app.

- **Add an announcement**: Append an object to the array and place any media files under `public/announcements/`.
- **Disable announcements**: Replace the file contents with `[]` in your own deployment.

| Field | Description |
|------|------|
| `id` | Required, unique identifier. Read status is tracked by `id`; change the `id` to show an announcement again. |
| `title` | Required, card title. |
| `content` | Required, Markdown body. |
| `note` | Optional, secondary plain-text note below the body. |
| `when` | Optional, display condition (always shown when omitted). |
| `action` | Optional, primary button `{ "label": "Download desktop app", "url": "https://..." }`. |
| `media` | Optional, top media `{ "type": "html" \| "image", "src": "announcements/xxx.html", "aspectRatio": "16/9" }`. |
| `locales` | Optional, per-language overrides keyed by language code (e.g. `"en"`, `"zh-CN"`), supporting `title`, `content`, `note`, `actionLabel`, and `mediaSrc`; read status is shared across languages by `id`. |

`media.src` must be a relative path without a leading `/`. HTML pages should reference external `.css` and `.js` files in the same directory.

`when` is an object where every key must match:

- Values can be a literal (equality), an array (match any item), or an operator object `{ "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in": value }`.
- Combine conditions with `all`, `any`, and `not`.
- Announcements with invalid conditions are skipped with a console warning.

| Variable | Values |
|------|------|
| `platform` | `"web"` or `"client"` |
| `os` | `"windows"`, `"macos"`, `"linux"`, `"android"`, `"ios"`, or `"other"` |
| `language` | Current app UI language, `"zh-CN"` or `"en"` |
| `version` | Current app version, e.g. `{ "gte": "0.8.0" }` |
| `imageCount` | Number of successfully generated images in the gallery |
| `taskCount` | Number of tasks in the gallery |
| `standalone` | Whether the web app is running as an installed PWA |
| `now` | Current time as a timezone-aware ISO timestamp, e.g. `{ "lt": "2026-12-01T00:00:00+08:00" }` |

Example:

```json
[
  { "id": "web-windows", "title": "Windows Web Users", "content": "...", "when": { "platform": "web", "os": "windows" } },
  { "id": "power-user", "title": "100+ Images Generated", "content": "...", "when": { "imageCount": { "gt": 100 } } }
]
```

---

## 💻 Tech Stack

<div align="center">
  <br>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 3" /></a>
  <a href="https://zustand.docs.pmnd.rs/"><img src="https://img.shields.io/badge/Zustand-764ABC?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" /></a>
  <br>
  <br>
</div>

## 🔤 Font Licenses

This project includes two built-in fonts, loaded either from a public CDN or from [`fonts/`](fonts) according to `VITE_BUILTIN_FONT_SOURCE`. Full license texts are available in [`third-party-licenses/`](third-party-licenses) and in-app under **Settings → About → Third-party licenses**.

| Font | Copyright | License | Homepage | License File |
|------|------|------|------|------|
| HarmonyOS Sans SC | Huawei Device Co., Ltd. | HarmonyOS Sans Fonts License Agreement | [HarmonyOS Design Resources](https://developer.huawei.com/consumer/cn/design/resource/), [License](https://github.com/openharmony/resources/blob/master/LICENSE_Fonts) | [`third-party-licenses/HarmonyOS-Sans-LICENSE.txt`](third-party-licenses/HarmonyOS-Sans-LICENSE.txt) |
| Maple Mono NF CN | The Maple Mono Project Authors | SIL Open Font License 1.1 | [subframe7536/maple-font](https://github.com/subframe7536/maple-font) | [`third-party-licenses/MapleMono-LICENSE.txt`](third-party-licenses/MapleMono-LICENSE.txt) |

- HarmonyOS Sans SC uses unmodified official TTF files (Regular, Medium, Bold).
- Maple Mono NF CN is converted from the Regular weight of the official v7.9 release to woff2 under OFL with no changes to glyphs or font names.

## 📄 License & Acknowledgments

Open-sourced under the [MIT License](LICENSE).

## ⭐ Star History

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/88lin/gpt-image-studio/star-history/assets/my-star-history/star-history-dark.svg">
  <img alt="Star history" src="https://raw.githubusercontent.com/88lin/gpt-image-studio/star-history/assets/my-star-history/star-history-light.svg">
</picture>

---

## 📄 License

This project is open source under the [MIT License](LICENSE).
