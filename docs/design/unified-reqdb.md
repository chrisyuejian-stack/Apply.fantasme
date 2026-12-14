# 枫琴统一院校要求库（Unified ReqDB Studio）技术设计契约与三方分工

> **状态**：已由主人于 2026-12-13 定版确认。
> **目标**：将原「枫琴工具站 v6.2」的院校要求库（`req/index.html`）完整迁入并融合到 `Apply.fantasme` 申请系统中，全站四类角色（主管 / 顾问·文书 / 正式学生 / DIY 学员）共用同一份 D1 `fantasme-reqdb` 数据源（零新增 D1 DDL）；在左侧菜单独立占 1 项（`#/library`），整体 UI 原汁原味搬迁并增加每个院校的 Logo（校徽）与一键直达网申 Portal。

---

## 1. 定版产品规则（硬红线）

1. **四类角色权限矩阵**：
   | 能力 | 主管 `supervisor` | 顾问 `advisor` / 文书 `writer` | 正式学生 `student` | DIY 学员 `diy` |
   |---|---|---|---|---|
   | 左侧菜单独立入口 `#/library` | 有（全库） | 有（全库） | 有（**仅已申请院校**） | 有（已解锁完整 + 未解锁毛玻璃锁态） |
   | 多维筛选 + 3 大视图（列表 / 横向对比 / 雅思·截止汇总） | 全库可用 | 全库可用 | 仅已申请院校可用 | 仅已解锁院校范围内可用 |
   | 校徽 `logo` 与一键直达 `portals` | 全库展示 | 全库展示 | 仅已申请院校展示 | 已解锁展示 Logo+Portal；未解锁**仅展示 Logo，严禁下发 Portal URL/代码与真实要求数据** |
   | 内部顾问备注 `record.note` / `advisorNote` / `updatedBy` | 可见 | 可见 | **后端强制剥离，不可见** | **后端强制剥离，不可见** |
   | 页面内可视化编辑（新增/编辑/删除院校与要求、维护国家分类、合并/替换导入 JSON） | **仅主管可写** | 禁止（403） | 禁止（403） | 禁止（403） |
   | 导出学生方案包（Excel / PDF / PNG） | 可用 | 顾问可用（文书只读） | **严禁开放（前端隐藏 + 后端不向学生暴露内部备注）** | **严禁开放（仅在线看）** |

2. **UI 保真度要求**：
   - 左侧导航栏占 1 个独立菜单项「院校要求库」（路由 `#/library` 及 `#/library/:schoolId`）；
   - 整体 UI 完整保留 `fq-tools v6.2` `req/index.html` 的原版双栏视觉与交互（左侧多维筛选栏 + 右侧统计/中英切换/列表/横向对比矩阵/雅思·截止汇总 + 卡片排版、类目色条、考试环节色块、顾问备注黄条、编辑弹窗、学生导出预览弹窗），仅通过 `.fqreq-root` 作用域隔离避免污染主站样式；
   - **唯一主动视觉增强**：每所院校（列表卡片头、对比矩阵行、汇总表、DIY 未解锁毛玻璃卡片、编辑弹窗）展示统一校徽 `fqSchoolLogo(school)` 与（已授权院校的）一键直达网申 `fqPortalStripHtml`；
   - DIY 未解锁院校保持毛玻璃模糊遮罩（`.diy-cover` + `.diy-blur`），**前端不请求、后端不下发任何实际要求/截止日/Portal URL 与院校代码**。

3. **零 D1 DDL 与线上数据无损策略**：
   - 严格沿用现有 D1 `meta` 表双键结构：`reqdb:head` + `reqdb:school:<id>`；零建表、零改列；
   - 内置底库 `00-seed-data.js` 升级至融合版 `docs/design/reqdb-v62-merged-seed.json`（**15 校 / 240 条 / taxonomy v3 19 专业 + 4 大类 + 10 平台 / `deadlines[].k`**）；
   - 冷启动 `Hn(env)` **绝不覆盖线上 D1 已有院校与要求记录**，仅补齐缺失的内置院校、`taxonomy.groups/majors/platforms` 缺项，以及 `Object.hasOwn(seed, key) && !Object.hasOwn(school, key)` 时的 `logo`/`logoBg`/`portals`；
   - 后台新增 `POST /api/reqdb/import` 支持 `mode: "merge" | "replace"`：`merge` 模式按 ID 合并新专业与新条目，**同时无损保留线上已有院校的 `logo`、`logoBg`、`portals`**。

---

## 2. 数据结构契约（Taxonomy v3 + `fantasme-reqdb` v2）

标准基准文件已生成并校验于：`docs/design/reqdb-v62-merged-seed.json`（零学生 PII、零密钥、15 校 240 条、全部 URL 通过 `https?://` 校验）。

### 2.1 `taxonomy` 新增字段
- `version`: `3`
- `groups`: 4 个大类（`classical`、`pop`、`jazz`、`other`）
- `majors`: 19 个专业（原有 12 个 + 新增 `composition`、`jazzvoice`、`jazzinst`、`filmscoring`、`musicaltheatre`、`musiced`、`musicbiz`）
- `platforms`: 保留既有 10 大通用平台字典（见 `docs/design/school-logo-and-portals.md`）
- `countries`、`levels`、`cats`、`stages`: 保留兼容

### 2.2 `schools[]` 扩展字段
- 既有核心字段：`id, order, country, abbr, zh, en, city_zh, city_en, web, system, china, verified, cycle, offers, related, notOffered, deadlines, logo, logoBg, portals, recordCount`
- v6.2 编辑兼容字段：`pending`（`{ UG: [], PG: [] }`）、`none`（`{ UG: [], PG: [] }`）、`updated`（`YYYY-MM-DD`）、`updatedBy`（内部审计字段，**面向学生/DIY 剥离**）
- `deadlines[]` 每项扩展可选 `k` 字段（截止类型：`app` | `pre` | `rec` | `doc` | `other` 或数组如 `["app", "pre"]`）

### 2.3 `records[]` 字段与学生脱敏函数
- 全部字段：`id, school, country, level, majors, cat, order, prog, zh, en, enType, src, verified, updated, note, advisorNote, updatedBy, stages, ielts`
- **`fqSanitizeStudentRecord(rec)`（服务端强制）**：
  - 返回浅拷贝并**删除** `note`、`advisorNote`、`updatedBy`；
  - 所有面向**正式学生（`role === 'student'`）**和**DIY 学员（`diy`）**的接口（包括 `/api/reqdb/school/:id`、`/api/reqdb/query`、`/api/diy/reqdb/school/:id`、`/api/diy/reqdb/query`、`/api/diy/reqdb/unlock`）必须统一经过该函数！

---

## 3. 后端接口契约（GPT 负责范围：`src/server/`）

> 所有写接口均须校验：`X-FQ: 1`、同源 `fqApplicationSameOrigin`、已登录且 `!user.mustChange`、`user.role === 'supervisor'`、CAS `_assetRevision`（冲突返回 `409`）、原子写 `audit`。

### 3.1 读取与批量查询接口

| 接口 | 方法 | 权限 | 契约说明 |
|---|---|---|---|
| `/api/reqdb/query` | `GET` | 内部全角色（员工 + 正式学生，`!mustChange`） | 可选查询参数 `?country=UK`（或空表示全部）。<br>• **员工**：返回 `{ ok: true, head, records }`（`head` 为过滤后或全量 `reqdb:head`，`records` 为匹配国家全部院校的完整记录，含 `note`）。<br>• **正式学生**：按学生自己的 `applications.schoolId` 集合严格过滤 `head.schools` 与 `records`（若某学生无申请则返回空数组）；`head.schools` 仅保留安全公开字段（见下表），`records` 全部经 `fqSanitizeStudentRecord` 剥离 `note`/`advisorNote`/`updatedBy`。 |
| `/api/reqdb/school/:id` | `GET` | 员工 + **已申请该校的正式学生**（`!mustChange`） | • **员工**：保持既有行为（完整 `records`）。<br>• **正式学生**：校验 `id` 在该学生 `applications.schoolId` 集合中，不在则返回 **`403`**；返回 `{ records }` 全部经 `fqSanitizeStudentRecord` 剥离内部字段。 |
| `/api/bootstrap` | `GET` | 正式学生（`!ve(e)`） | `75-bootstrap.js` 对已申院校白名单扩展为：`{ id, order, country, abbr, zh, en, city_zh, city_en, web, system, china, verified, cycle, offers, related, notOffered, deadlines, recordCount, logo, logoBg, portals }`，并保留 `taxonomy`（含 `platforms`、`groups`、`majors`、`countries`、`cats`、`stages`、`levels`）。绝不返回未申院校、绝不返回 `pending`/`none`/`updatedBy`/`_assetRevision`。 |
| `/api/diy/reqdb/query` | `GET` | DIY 学员（`!mustChange`） | 可选 `?country=UK`。仅读取该 DIY 学员**已解锁院校**（`allSchools` 或 `unlockedSchoolIds`）的 `reqdb:school:<id>`，每条记录先经 `fqSanitizeStudentRecord` 剥离 `note`/`advisorNote`/`updatedBy`，再经 `fqDiyWatermark` 注入零宽水印，返回 `{ ok: true, records, watermarks }`（`watermarks` 为 `{ [schoolId]: wmCode }`）。**未解锁院校绝不读取、绝不下发！** |
| `/api/diy/reqdb/school/:id` & `/api/diy/reqdb/unlock` | `GET` / `POST` | DIY 学员 | 修补 `fqDiyWatermark`：在加水印前强制调用 `fqSanitizeStudentRecord` 剥离 `note`/`advisorNote`/`updatedBy`；未解锁访问 `/school/:id` 继续返回 `403`。 |
| `/app/vendor/*` | `GET` / `HEAD` | 仅员工（`o && ve(o)`） | `60-router.js` 纵深防护：正式学生与 DIY 请求 `/app/vendor/*`（Excel/PDF/PNG 导出库）直接返回 `403`。 |

### 3.2 主管细粒度写接口（仅 `supervisor` 且 `!mustChange`）

| 接口 | 方法 | 契约说明 |
|---|---|---|
| `/api/reqdb/schools` | `POST` | 新增院校。校验 `id`（`^[a-z0-9_-]{2,64}$`，重复返回 `409`）、`abbr`/`zh`/`en`/`country`（必填）、`web`（`fqReqdbUrl`）、`logo`（仅允许 `""` 或静态 `/school-logos/...`）、`logoBg`、`portals`、`deadlines`、`offers`/`related`/`pending`/`none`/`notOffered`。设置 `updated = today`、`updatedBy = user.name \|\| user.username`、`recordCount = 0`。CAS 写 `reqdb:head` + `reqdb:school:<id>`（`[]`）+ `audit`（`reqdb-school-create`）。返回 `{ ok: true, school, head }`。 |
| `/api/reqdb/school/:id` | `PATCH` | 在现有 7 字段（`logo`/`logoBg`/`portals`/`web`/`system`/`china`/`verified`）基础上，扩展允许：`abbr`, `zh`, `en`, `country`, `city_zh`, `city_en`, `cycle`, `order`, `offers`, `related`, `pending`, `none`, `notOffered`, `deadlines`（严格字段类型与 URL 校验；`logo` 仍严禁伪造 R2 键）。自动更新 `updated` / `updatedBy`。CAS + `audit`（`reqdb-school-update`）。返回 `{ ok: true, school, head }`。 |
| `/api/reqdb/school/:id` | `DELETE` | 删除院校：从 `reqdb:head.schools` 移除，删除 `meta` 的 `reqdb:school:<id>`，清理不再被引用的 R2 `logos/` 对象，CAS + `audit`（`reqdb-school-delete`）。返回 `{ ok: true, head }`。 |
| `/api/reqdb/school/:schoolId/records` | `POST` | 新增要求条目。校验院校存在（404）；校验 `id`（选填，缺省自动生成 `<schoolId>-<cat>-<rand>`，匹配 `^[A-Za-z0-9_-]{2,80}$`，重复 409）、`cat`（必须合法类目）、`level`（`UG\|PG\|ALL`）、`majors`（字符串数组）、`prog`（≤200 字）、`zh`/`en`（≤20000 字）、`enType`（`original\|summary\|""`）、`src`（`https?://` 数组，每项 ≤500 字）、`stages`、`ielts`、`note`（≤4000 字）、`verified`（≤40 字）、`order`。自动写入 `country = school.country`、`school = schoolId`、`updated = today`、`updatedBy`。更新 `reqdb:school:<schoolId>` 及 `reqdb:head` 中对应院校 `recordCount`，CAS + `audit`（`reqdb-record-create`）。返回 `{ ok: true, record, records, head }`。 |
| `/api/reqdb/school/:schoolId/records/:recordId` | `PUT` | 更新已有要求条目（校验同上，条目不存在 404），保持 `id` 一致，更新 `updated` / `updatedBy`。CAS + `audit`（`reqdb-record-update`）。返回 `{ ok: true, record, records, head }`。 |
| `/api/reqdb/school/:schoolId/records/:recordId` | `DELETE` | 删除要求条目（不存在 404），同步递减 `reqdb:head` 中 `recordCount`。CAS + `audit`（`reqdb-record-delete`）。返回 `{ ok: true, records, head }`。 |
| `/api/reqdb/taxonomy` | `PUT` | 更新 `taxonomy`（支持新增/更新 `countries`、`groups`、`majors`、`platforms`，均严格校验 ID 正则与 URL；禁止删除仍被 `schools` 引用的国家）。CAS + `audit`（`reqdb-taxonomy-update`）。返回 `{ ok: true, taxonomy, head }`。 |
| `/api/reqdb/import` | `POST` | 请求体 `{ mode: "merge" \| "replace", data: <reqdb>, pruneMissingExcept?: string[], replaceSchoolRecords?: boolean }`（上限 **16 MB**；单校/单条/分类等常规写接口上限 1 MB）。<br>• `replace`：完整校验 `fqNormalizeReqdb(data)` 并全量替换（同 `PUT /api/reqdb`），写 `audit`（`reqdb-import`）。<br>• `merge`：校验 `data` 合法性；`deadlines` 先按 `(k, lv, d, p, pen)` 无损合并 `mj` 数组再校验单校 ≤100 条；合并 `taxonomy`（按 `id` 追加/更新，保留既有 `platforms`）；按 `id` 合并 `schools`（**若线上已有院校已配 `logo`/`logoBg`/`portals` 且导入对象该字段为空或未传，则保留线上原值**）；仅对发生变更/新增/删除的院校写库，未改动院校跳过重写；可选 `replaceSchoolRecords: true` + 末批 `pruneMissingExcept` 支持前端 `fqReqdbRunChunkedImport` 自动分片（每批 ≤10 校且 ≤1.2 MB）完成两段式安全替换并清理孤儿 R2 Logo。<br>• **D1 2 MB 防护**：`fqReqdbCommit` 使用轻量级 CAS 守卫 + `head._schoolRevs` 摘要（不将 `oldValue` 全文塞入 SQL 绑定参数），写入前强制校验 `reqdb:head` 与任意 `reqdb:school:<id>` ≤ **1.85 MB**（超限返回 `413`）。返回 `{ ok: true, head, counts: { schools, records }, metrics: { headBytes, headLimitBytes: 2097152, maxSchoolBytes } }`。 |

### 3.3 `src/server/ai.js` 同步小修
- 在 `groupNames`（`src/server/ai.js:258`）补齐 `jazz: '爵士'`、`other: '作曲与跨学科'`，使 AI 助手完整识别 taxonomy v3 的 19 个专业分组。

---

## 4. 前端界面契约（Antigravity 负责范围：`src/client/`、`public/`）

1. **独立菜单与路由（`#/library` 与 `#/library/:schoolId`）**：
   - 内部员工（主管/顾问/文书）侧边栏 `Fs()` 新增 1 项：`["library", "book", "院校要求库"]`；
   - 正式学生侧边栏 `Fs()` 新增 1 项：`["library", "book", "院校要求库"]`；正式学生首页 `#/home` 每张 `.app-card` 增加「查看院校要求 →」按钮直达 `#/library/<schoolId>`；
   - DIY 学员保留侧边栏 1 项 `["library", "search", "名校要求库", ...]`，原页整体升级为统一 ReqDB Studio 界面。
2. **原汁原味 UI + 校徽 Logo + Portal**：
   - 新增 `public/apply/app/reqdb.css`（全部样式包裹在 `.fqreq-root` 下，完整复用 `fq-tools v6.2` `req/index.html` 的色板、左侧筛选栏 `.rail`、右侧 `.main`、卡片 `.sc`/`.rec`、对比矩阵 `.mx`、雅思/截止汇总 `.sum`、双栏中英排版、环节色块、顾问备注黄条、编辑弹窗、导出预览弹窗），并在 `public/apply/app/index.html` 引入；
   - 新增 `src/client/app/parts/38-reqdb-studio.js`，提供统一入口 `fqReqdbStudioPage({ mode, account, schoolId })`（`mode ∈ {'staff', 'student', 'diy'}`）；
   - **校徽与 Portal 融合**：每所院校头部（列表/对比矩阵/雅思与截止汇总/DIY 未解锁毛玻璃卡片）均渲染 `fqSchoolLogo(school, size)`；已授权/已解锁院校在卡片头展示 `fqPortalStripHtml(school, level)` 与院校代码一键复制；
   - **DIY 未解锁院校**：在筛选栏和列表/对比视图中展示校徽与元信息，正文区域使用毛玻璃模糊占位遮罩（`.diy-cover` + `.diy-blur`）+ 解锁名额/升级按钮，**绝不加载未解锁院校数据**；
   - **主管编辑模式**：仅 `supervisor` 可见「编辑模式」「+ 新增院校」「数据管理（合并/替换导入 & 全库导出）」「编辑院校（含开设矩阵、结构化截止日、校徽上传/删除、多平台 Portal）」「+ 要求 / 编辑要求（含 stages、ielts、来源、内部备注）」「+ 新增国家」；
   - **顾问与主管导出方案包**：仅 `supervisor` 与 `advisor` 可见「导出给学生」按钮；本地托管 `public/apply/app/vendor/{exceljs,jspdf.umd,html2canvas}.min.js` 按需动态加载（严格同源 `'self'`，零外链 CDN）；**正式学生与 DIY 学员完全不渲染导出按钮且不加载 vendor**。
3. **单校申请页 `#/app/:id/requirements` 联动升级**：
   - 内部员工单校「院校要求」Tab 补齐英文原文折叠与内部顾问备注 `note` 展示，并新增「在完整要求库中打开 →」跳转按钮。

---

## 5. 文件认领与协作顺序（严防冲突）

| 角色 | 认领文件（独占写入） | 交付物 |
|---|---|---|
| **Antigravity（契约）** | `docs/design/unified-reqdb.md`、`docs/design/reqdb-v62-merged-seed.json` | 低风险设计 PR（自动合并至 `main`）+ GPT Issue |
| **GPT（后端 Phase A）** | `src/server/parts/00-seed-data.js`、`30-diy.js`、`40-database-helpers.js`、`44-reqdb-assets.js`、`60-router.js`、`75-bootstrap.js`、`src/server/ai.js`、`src/server/unified-reqdb.test.mjs` | 后端草稿 PR（含全套权限/脱敏/CAS/合并导入单测） |
| **Antigravity（前端 Phase B）** | `src/client/app/parts/38-reqdb-studio.js`（新增）、`10-api-render.js`、`20-actions.js`、`30-nav-pages.js`、`40-diy-boot.js`、`public/apply/app/reqdb.css`（新增）、`public/apply/app/vendor/*.min.js`（新增）、`public/apply/app/index.html`、`public/apply/app/app.js`、`tests/regression/unified-reqdb-ui.test.mjs` | 前端 PR（零修改 `src/server/`） |
| **Grok-Ops（红队 Phase C）** | 只读审查 + Preview（`fantasme-apply-test`）实测 | 红队验收报告（重点攻防：越权查校、DIY 未解锁泄露、`note` 泄露、写越权、CAS、XSS、CSP） |
