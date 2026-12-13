# 设计契约：院校 Logo 展示 & 申请平台（Portal）一键直达（零 D1 DDL）

- **状态**：已获主人确认开工（2026-12-13）
- **主导与前端**：Antigravity（`role:antigravity`）
- **后端专项**：GPT / Codex（`role:gpt`）
- **安全红队**：Grok-Ops（`role:grok`）
- **核心约束**：**零 D1 DDL**；100% 兼容既有 `fantasme-reqdb` JSON 导入/导出与历史无新字段数据；严守现行 CSP（`img-src 'self' data:`，不放宽外部图片域）；不触碰 `fantasme-academic` 与 `docs/recovery/`。

---

## 1. 数据模型（`meta` 表 `reqdb:head` 增量扩展）

### 1.1 全局通用申请平台字典：`reqdb.taxonomy.platforms[]`
在 `reqdb.taxonomy` 中可选扩展 `platforms` 数组（历史 JSON 缺省时由前后端共享默认字典兜底）：

```json
{
  "id": "ucas_conservatoires",
  "name": "UCAS Conservatoires",
  "zh": "英国音乐学院主网申",
  "kind": "shared",
  "url": "https://www.ucas.com/conservatoires",
  "hint": "英国多数音乐学院统一主网申通道"
}
```

内置默认平台 ID 清单（前后端保持一致）：
| `id` | `name` | `zh` | `kind` | 默认 `url` |
|---|---|---|---|---|
| `ucas_conservatoires` | UCAS Conservatoires | 英国音乐学院主网申 | `shared` | `https://www.ucas.com/conservatoires` |
| `ucas_ug` | UCAS Undergraduate | 英国综合大学本科 | `shared` | `https://www.ucas.com` |
| `common_app` | Common App | 美国本科通用网申 | `shared` | `https://apply.commonapp.org` |
| `acceptd` | Acceptd | 音乐预审与作品集平台 | `media` | `https://app.getacceptd.com` |
| `slideroom` | SlideRoom | 艺术与音乐作品集平台 | `media` | `https://www.slideroom.com` |
| `embark` | Embark | 院校预审与面试系统 | `media` | `https://app.embark.com` |
| `decision_desk` | DecisionDesk | 院校媒体评审平台 | `media` | `https://www.decisiondesk.com` |
| `school_portal` | 学校官网网申 | 院校自有申请系统 | `direct` | `""` |
| `direct` | 学校直申 | 院校官网直申 | `direct` | `""` |
| `other` | 其他平台 | 其他申请渠道 | `other` | `""` |

### 1.2 单所院校新增可选字段：`reqdb.schools[]`

```json
{
  "id": "rcm",
  "logo": "/school-logos/rcm.webp",
  "logoBg": "#FFFFFF",
  "portals": [
    {
      "id": "rcm-ucas",
      "platform": "ucas_conservatoires",
      "label": "UCAS Conservatoires 主网申",
      "role": "primary",
      "levels": ["UG", "PG"],
      "url": "https://www.ucas.com/conservatoires",
      "code": "R54",
      "note": "先在 UCAS 提交主申请，再进入 Acceptd 上传预审视频"
    }
  ]
}
```

#### 字段校验规则（服务端强制）
- `school.logo`（可选字符串，默认 `""`）：
  - **仅允许**以下两类同源路径：
    1. 静态校徽：`^\/school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg)$`
    2. R2 上传校徽：`^\/api\/reqdb\/logo\/logos\/[A-Za-z0-9_-]{1,64}\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(png|webp|jpg)$`
  - **严格禁止**：外部 `http(s)://` 图片地址、`data:` URI、`.svg` 路径、路径穿越 `..`。非法值直接返回 `400`。
- `school.logoBg`（可选字符串，默认 `""`）：
  - 仅允许空串或 3/6 位十六进制颜色 `^#[0-9A-Fa-f]{3}([0-9A-Fa-f]{3})?$`，非法返回 `400`。
- `school.portals`（可选数组，最多 `12` 项）：
  - 每项对象校验：
    - `id`: 字符串（缺省自动生成 `p-<idx>`），匹配 `^[A-Za-z0-9_-]{1,64}$`
    - `platform`: 枚举字符串（匹配 `^[a-z0-9_-]{1,40}$`，默认 `"school_portal"`）
    - `label`: 必填非空字符串（裁剪至 60 字）
    - `role`: 枚举 `primary | media | status | info`（默认 `"primary"`）
    - `levels`: 可选数组，仅允许 `"UG" | "PG" | "ALL"`（默认 `["UG", "PG"]`）
    - `url`: 必填合法 `https://` 或 `http://` URL（`new URL(u)` 解析且 `protocol` 为 `https:`/`http:`，长度 ≤ 500；拒绝 `javascript:`、`data:`、`file:` 等）
    - `code`: 可选字符串（院校代码/送分码，≤ 40 字）
    - `note`: 可选字符串（操作说明，≤ 200 字）
- `submission.portalUrl`（可选字符串，≤ 500 字）：
  - 内部 `PUT /api/t/submissions/:id` 与 DIY `PUT /api/diy/t/submissions/:id` 均允许保存自定义 `portalUrl`，非空时必须通过 `https?://` 协议校验。

---

## 2. 服务端接口与权限契约（GPT 负责范围：`src/server/`）

| 接口 | 方法 | 权限 | 契约说明 |
|---|---|---|---|
| `/school-logos/<file>` | `GET` / `HEAD` | 公开静态（同 `/logo.png`） | `50-worker.js` 命中 `^\/school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg)$` 时直接走 `ASSETS.fetch` + `Cache-Control: public, max-age=86400`（不触达 D1） |
| `/api/reqdb/logo/*` | `GET` / `HEAD` | **任意已登录内部账号（员工/正式学生）或已登录 DIY 账号** | 在 `60-router.js` 中于内部 `Ce` 拦截前处理：校验内部 Session 或 DIY Session；校验键匹配 `^logos\/[A-Za-z0-9_-]{1,64}\/<uuid-v4>\.(png|webp|jpg)$`；**校验该键当前仍被 `reqdb:head` 中某所院校 `school.logo` 引用**（防止访问孤儿/已删对象）；从 `env.FILES` 读取并校对魔数/元数据后以 `Content-Disposition: inline`、`X-Content-Type-Options: nosniff`、`Content-Security-Policy: default-src 'none'; sandbox`、`Cache-Control: private, max-age=3600` 返回 |
| `/api/reqdb/school/:id/logo` | `POST` | 仅 `supervisor` | 参照 `43-fee-files.js` 原始二进制上传（`X-FQ: 1`、`Content-Type`、`X-File-Name`）；上限 **200 KB**；魔数校验仅允许 **PNG / WebP / JPEG（严禁 SVG/PDF/HTML）**；上传至 R2 `logos/<schoolId>/<uuid>.<ext>`；更新 `reqdb:head` 中对应院校 `logo = "/api/reqdb/logo/" + key`；异步清理该校被替换的旧 `logos/` R2 对象；写 `audit`（`reqdb-logo-upload`）；返回 `{ ok: true, logo, school }` |
| `/api/reqdb/school/:id/logo` | `DELETE` | 仅 `supervisor` | 清空 `reqdb:head` 中该校 `logo`（若原为 R2 `logos/` 键则同步删除 R2 对象）；写 `audit`（`reqdb-logo-delete`）；返回 `{ ok: true, school }` |
| `/api/reqdb/school/:id` | `PATCH` | 仅 `supervisor` | 单校元数据增量更新，支持 `logo`（仅允许静态 `/school-logos/...` 或 `""` 清空，不得伪造任意 R2 键）、`logoBg`、`portals`、`web`、`system`、`china`、`verified`；严格校验所有 URL 与字段后写入 `reqdb:head`；写 `audit`（`reqdb-school-update`）；返回 `{ ok: true, school, head }` |
| `/api/reqdb` | `PUT` | 仅 `supervisor` | 既有全量导入增加 `fqNormalizeReqdb` 校验：校验 `taxonomy.platforms`、`schools[].logo`、`schools[].logoBg`、`schools[].portals`；任意非法协议/路径拒绝 `400`（不覆盖原库） |
| `/api/admin/import` | `POST` | 仅 `supervisor` | 备份含 `reqdb` 时同样走 `fqNormalizeReqdb` 严格校验 |
| `/api/bootstrap` | `GET` | 正式学生（`!ve(e)`） | `75-bootstrap.js` 扩展已申院校字段为 `{ id, abbr, zh, en, city_zh, web, system, logo, logoBg, portals }`，并保留 `taxonomy.platforms`（含默认平台兜底） |
| `/api/diy/bootstrap` | `GET` | DIY 学员 | 1) 已解锁院校（`open: true`）返回完整 `{ ...school, open: true }`（含 `logo`、`logoBg`、`web`、`portals`）；<br>2) **未解锁院校（`open: false`）** 白名单新增 `logo`、`logoBg`、`portalCount`、`portalPlatforms`（平台名数组），**严格剥离 `web` 与 `portals`（含所有 URL 与 code）**；<br>3) `reqdb.taxonomy.platforms` 返回全局通用平台字典 |
| `/api/diy/reqdb/unlock` | `POST` | DIY 学员 | 返回 `{ ok: true, unlockedSchoolIds, school, records }`，其中 `school` 为刚解锁院校的完整公开对象（含 `web`、`portals`、`logo`、`open: true`），前端解锁后立即可渲染一键直达条 |
| `Hn(env)` 冷启动补齐 | 内部 | D1 初始化 | 既有 `fantasme-reqdb`（含 `rcm`）冷启动时：除补齐缺失内置院校外，若既有内置院校缺 `logo` 或缺 `portals`（且未由主管手工改过），可无损补齐默认 `logo` / `portals`；若缺 `taxonomy.platforms` 则补齐默认全局平台字典 |

### R2 孤儿清理兼容性
- `src/server/parts/42-files.js` 中的 `fqCleanupOrphanDocFiles` 与 `fqDeleteStudentDocFiles` 仅扫描 `docs/` 前缀，严禁触碰 `logos/` 前缀。

---

## 3. 前端界面与交互契约（Antigravity 负责范围：`src/client/`、`public/`）

1. **统一院校 Logo 组件 `fqSchoolLogo(school, size, extraCls)`**
   - 白底微圆角底托 + 细边框（`logoBg` 可选定制底色）+ `object-fit: contain`；
   - 仅渲染通过 `^(\/school-logos\/|\/api\/reqdb\/logo\/)` 校验的路径；
   - 绑定无内联脚本的统一 `error` 捕获回退（CSP `script-src 'self'` 禁止 `onerror="..."` 内联属性！使用事件委托 `document.addEventListener('error', ..., true)` 将加载失败的 `img.fq-sch-logo-img` 隐藏并显示旁侧 `.fq-sch-logo-fb` 缩写徽标）。
2. **三级 Portal URL 解析 `fqResolveSubmissionUrl(sub, app)`**
   - 优先级：`sub.portalUrl` → 关联院校 `school.portals`（按 `platform` + `app.level` 精确匹配）→ `taxonomy.platforms[sub.platform].url`；
   - 全部 URL 经 `S(url)`（`https?://`）校验，外链统一 `target="_blank" rel="noopener noreferrer"`。
3. **全站 UI 落位**
   - **DIY 端**：首页 & 院校要求库顶部「常用通用申请平台速达栏」；新手向导第 2/3/5 步、院校要求库 `#/library` & `#/library/:id`、我的院校 `#/apps`、单校工作台 `#/app/:id`（顶栏 Logo + 一键直达条 + 院校代码复制 + 预审 Tab 上传入口）、新建申请弹窗 `Ca()`、选校分享卡。
   - **内部端（员工 + 正式学生）**：正式学生首页 `.app-card`（Logo + 主网申/预审直达按钮）；顾问 `#/student/:id` 申请表 Logo +「申请平台与提交」卡片直达按钮（`sub-edit` 新增可选自定义 `portalUrl`）；`#/app/:id` 顶栏 Logo + 概览/要求/考试 Tab Portal 直达条。
   - **主管后台 `#/settings/schools`**：院校 Logo & Portal 完备度 KPI + 缺失状态标示 + 单校可视化编辑弹窗（Canvas 客户端缩放至 `160×160` WebP/PNG → `POST /api/reqdb/school/:id/logo`；Portal 列表可视化增删改 + 通用平台模板快填 + 链接测试 → `PATCH /api/reqdb/school/:id`）。

---

## 4. 文件认领矩阵（防冲突）

| 角色 | 分支 | 独占写入文件 |
|---|---|---|
| **Antigravity（文档）** | `docs/school-logo-portals-spec` | `docs/design/school-logo-and-portals.md` |
| **GPT（Phase 1A 后端）** | `gpt/issue-<N>-reqdb-logo-portals` | `src/server/parts/40-database-helpers.js`、`src/server/parts/44-reqdb-assets.js`（新增）、`src/server/parts/50-worker.js`、`src/server/parts/60-router.js`、`src/server/parts/75-bootstrap.js`、`src/server/parts/30-diy.js`、`src/server/parts/85-records.js`（如需 `submissions.portalUrl` 校验）、`src/server/reqdb-logo-portals.test.mjs`（新增） |
| **Antigravity（Phase 1B 前端）** | `antigravity/school-logo-and-portals-ui` | `src/client/app/parts/*.js`、`public/apply/app/app.css`、`public/apply/app/app.js`、`public/apply/app/index.html`、`tests/regression/school-logo-and-portals.test.mjs`（新增） |
| **Grok-Ops（Phase 1.5 红队）** | 只读 | 无（审查 PR + Preview 实测） |
| **Antigravity（Phase 2 补库）** | `antigravity/reqdb-logos-and-portals-data` | `public/apply/school-logos/*`、`src/server/parts/00-seed-data.js` 及导出给主人的新版纯净 `fantasme-reqdb` JSON |
