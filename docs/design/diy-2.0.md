# DIY 2.0 商业化与内部同构工作台技术契约

关联议题：#116（产品与红队定稿）。本设计稿锁定 **GPT（`role:gpt`，后端 `30-diy.js`）** 与 **Antigravity（`role:antigravity`，前端同构工作台 + `/api/diy/ai/*` 适配 + 验收）** 的并行边界与字段契约，**一期零 D1 DDL**。

---

## 1. 并行分工与零冲突文件边界

| 角色 | 分支 | 唯一可改文件（互不重叠） | 验证范围 |
|---|---|---|---|
| **GPT (`role:gpt`)** | `gpt/issue-117-diy2-backend` | `src/server/parts/30-diy.js`、`src/server/diy-2.test.mjs` | `npm test` + `src/server/diy-2.test.mjs` |
| **Antigravity (`role:antigravity`)** | `antigravity/diy-2.0-workbench-and-ai` | `src/server/ai.js`、`src/server/entry.js`、`public/apply/app/ai.js`、`src/client/app/parts/30-nav-pages.js`、`src/client/app/parts/40-diy-boot.js`、`public/apply/app/app.css`、`public/apply/app/app.js`（构建产物）、`tests/regression/diy-2-ai-and-ui.test.mjs` | 全量 `npm test` + E2E + 多 Agent 预审 |

> **历史回归硬约束（严禁破坏）**：
> 1. `tests/standalone.test.mjs` 不得修改且必须全绿。
> 2. `tests/regression/security.test.mjs` 六角色矩阵不得弱化：内部 `/api/ai/*` 对 `__Host-fq_diy` 仍返回 `401`；DIY 专用 AI 统一走 `/api/diy/ai/*`。
> 3. `tests/regression/functional.test.mjs` 7a/7b/7c 必须全绿：新注册免费账号初始仅 `config.freeSchools`（默认 3 所示范校）为 `open: true`，其余院校初始 `open: false`（未调 `POST /api/diy/reqdb/unlock` 解锁前直接 `PUT /api/diy/t/apps/:id` 绑定未解锁 `schoolId` 仍返回 `403`）；旧接口 `PUT /api/diy-admin/accounts/:id/grants` 与 `POST /api/diy-admin/accounts/:id/converted` 保持兼容；`mustChange = 1` 拦截全部业务写接口（`403`）。

---

## 2. 会员档位、365 天有效期与 `grants` / `meta` 零 DDL 存储契约

### 2.1 四档权益参数表

| 权益项 | `free` (¥0) | `starter_599` (¥599/365天) | `pro_899` (¥899/365天) | `escort_1299` (¥1299/365天) | `expired` (到期只读态) |
|---|---|---|---|---|---|
| `appLimit`（申请院校上限） | `3` | `30` | `30` | `30` | 只读（不可新增/修改） |
| `schoolQuota`（院校库详查上限） | `15`（含 `freeSchools` + 自选永久解锁，只增不减） | `9999` (`allSchools: true`) | `9999` (`allSchools: true`) | `9999` (`allSchools: true`) | 仅可详查到期前已解锁院校 |
| `allTemplates`（12 套任务模板） | `false`（仅 `freeTemplates`） | `true` | `true` | `true` | `false` |
| `multiSubmission`（一校多提交项） | `false`（每校最多 1 个 part） | `true` | `true` | `true` | 只读保留已有 |
| `hasRepertoire`（考试轮次与曲目） | `false` | `false` | `true` | `true` | 只读保留已有 |
| `hasRecommenders`（推荐人 2D 矩阵） | `false` | `false` | `true` | `true` | 只读保留已有 |
| `hasEssayVersions`（文书版本与母版派生） | `false` | `false` | `true` | `true` | 只读保留已有 |
| 在线文书字数上限 + 外链 | `<= 5000` 词 + `http/https` 外链（全档无 R2） | 同左 | 同左 | 同左 | 只读保留已有 |
| `cleanPdf`（高清无水印家长报告） | `false` | `true` | `true` | `true` | `false`（可导 JSON/带水印预览） |
| `hasVoucher`（1 张人工专家体检券） | `false` | `false` | `false` | `true` | `false` |
| 全案全额抵扣权（¥1299 / 18个月） | 无 | 无 | 无 | 绑定开通单号 `orderId` | 按 `deduction_credit.expiresAt` 独立判定 |
| `aiFlashLimit` / `aiProLimit`（365天周期） | `2` / `0` | `15` / `0` | `80` / `20` | `200` / `60` | `0` / `0` |

### 2.2 `diy_accounts.grants` JSON 结构（向后兼容扩展）
```json
{
  "schools": [],
  "templates": [],
  "report": false,
  "all": false,
  "plan": "free",
  "expires_at": null,
  "cycle_key": "free",
  "unlocked_school_ids": ["rcm", "ram"],
  "addon_ai_flash": 0,
  "addon_ai_pro": 0,
  "voucher_state": null,
  "deduction_credit": null,
  "redeem_audit": []
}
```
- **向后兼容规则**：若历史账号 `grants.all === true` 且未设 `grants.plan`（或 `grants.plan === "free"` 且无 `expires_at`），视为永久高阶兼容授权（`allSchools: true, allTemplates: true, multiSubmission: true, hasRepertoire: true, hasRecommenders: true, hasEssayVersions: true, cleanPdf: true, appLimit: 30, aiFlashLimit: 80, aiProLimit: 20, readOnly: false`）。
- **到期只读判定**：当 `grants.plan` 为付费档位且 `grants.expires_at` 存在且 `Date.parse(grants.expires_at) <= nowMs` 时，`expired = true, readOnly = true, planEffective = "expired"`。
- **30 天续航窗判定**：`daysLeft = Math.max(0, Math.ceil((expMs - nowMs) / 86400000))`，当 `daysLeft > 0 && daysLeft <= 30` 时 `renewingWindow = true`。

### 2.3 共享词法作用域导出函数（`30-diy.js` 定义，供 `ai.js` 直接调用）
`src/server/parts/30-diy.js` 必须在顶层作用域提供纯函数 `fqDiyEntitlements(cfg, acct, nowMs = Date.now())`，返回：
```js
{
  plan, planEffective, expiresAt, daysLeft, renewingWindow, expired, readOnly,
  cycleKey, appLimit, schoolQuota, allSchools, allTemplates, multiSubmission,
  hasRepertoire, hasRecommenders, hasEssayVersions, cleanPdf, hasVoucher,
  aiFlashLimit, aiProLimit, unlockedSchoolIds, voucherState, deductionCredit
}
```
并在 `it(row)`（或 `/api/diy/bootstrap`、`/api/diy-admin/state` 返回的账户对象）上附带 `entitlements`（在 `cfg` 可用处计算并挂到 `me.entitlements` 及管理端 `account.entitlements`）。

### 2.4 `meta` 表零 DDL 键空间约定
- `diy:config`：原有全局配置（保留 `qr`、`freeSchools`、`freeTemplates`、`openRegister`、`serviceTitle`、`serviceText`，可增 `freeSchoolQuota: 15`）。
- `diy:code:<sha256Hex>`：兑换码记录（**严禁存明文码**）：
  ```json
  {
    "hash": "<sha256Hex>",
    "maskedCode": "XHS-PRO899-****-9Q2W",
    "channel": "XHS",
    "plan": "pro_899",
    "days": 365,
    "env": "prod",
    "status": "unused",
    "note": "",
    "createdBy": "u-sup",
    "createdAt": "2026-12-07T00:00:00.000Z",
    "orderId": "dord-...",
    "redeemedBy": null,
    "redeemedPhone": null,
    "redeemedAt": null,
    "idempotencyKey": null
  }
  ```
- `diy:audit:<tsMs>:<rand6>`：不可篡改商业操作审计记录（仅 `INSERT`，不提供删除/覆盖接口），记录发码、作废码、兑换核销、人工开通/延期、体检券预约与核销、全案转正与抵扣核销、数据导出。

---

## 3. Slice A（`role:gpt`）后端接口与安全细则（`src/server/parts/30-diy.js`）

### 3.1 登录并发会话上限（防拼单共享）
- `POST /api/diy/login` 登录成功写入新 `diy_sessions` 时，查询该 `acct` 未过期会话，按 `created_at DESC` **最多保留 2 条**（含本次新会话），超出的旧会话在同一批次或紧随语句中删除。

### 3.2 到期只读硬边界（服务端 `expires_at` 拦截）
- 当 `entitlements.readOnly === true` 时：
  - **拒绝（HTTP `403`，消息含“只读”且附 `{ expired: true }`）**：`PUT /api/diy/t/:tbl/:id`、`DELETE /api/diy/t/:tbl/:id`、`POST /api/diy/profile`、`POST /api/diy/reqdb/unlock`、`POST /api/diy/voucher/book`。
  - **允许**：`GET /api/diy/bootstrap`、`GET /api/diy/reqdb/school/:id`（仅限 `entitlements.unlockedSchoolIds` 中到期前已解锁院校）、`GET /api/diy/export`、`POST /api/diy/redeem`（允许续费复活！）、`POST /api/diy/request`、`POST /api/diy/password`、`POST /api/diy/logout`、`POST /api/diy/delete-self`（保留用户主动注销删除权）。

### 3.3 免费 15 所自选永久解锁 + 按单校拉取防爬
1. **`GET /api/diy/bootstrap` 收紧防扒库**：
   - `reqdb.schools`：对每所学校，若 `entitlements.allSchools || entitlements.unlockedSchoolIds.includes(school.id)` 则 `open: true`（保留学校级元数据 `id, abbr, en, zh, country, order, system, china, web, verified, cycle, deadlines, open: true`），否则 `open: false`（仅返回目录索引 `id, abbr, en, zh, country, order, recordCount, open: false`）。
   - `reqdb.records`：**不再一次性下发全库记录**（防止付费号或免费号单请求扒走整库），固定返回 `[]`（或仅客户端按需通过 `GET /api/diy/reqdb/school/:id` 拉取）。
   - `data`：返回所有扩展表的记录分组 `{ apps, tasks, docs, mats, submissions, rounds, repertoire, recommenders, refRequests, versions, activity }`。
   - `me`：包含 `entitlements`。
2. **`POST /api/diy/reqdb/unlock`**：
   - 请求体：`{ schoolId }`。校验登录、`!mustChange`、`!entitlements.readOnly`、`schoolId` 存在于 `reqdbHead.schools`。
   - 速率限制：复用 `login_attempts` 表键 `diyunlock|<acctId>`，1 小时内超过 20 次返回 `429`。
   - 幂等：若 `entitlements.allSchools || entitlements.unlockedSchoolIds.includes(schoolId)`，直接返回 `200 { ok: true, unlockedSchoolIds: entitlements.unlockedSchoolIds, records }`（不重复计数）。
   - 额度检查：免费用户已解锁总数 `entitlements.unlockedSchoolIds.length >= (cfg.freeSchoolQuota || 15)` 时返回 `403`（`免费版最多解锁 15 所院校要求详查，升级启航版 ¥599 即可解锁整座院校库`）。
   - 只增不减：将 `schoolId` 追加进 `grants.unlocked_school_ids` 持久化（不提供任何退回/反解锁接口），写 `audit`，并返回带金丝雀水印的该校 `records`。
3. **`GET /api/diy/reqdb/school/:id`**：
   - 校验登录；校验该校对该账号处于已解锁范围（`entitlements.allSchools || entitlements.unlockedSchoolIds.includes(id)`；注意 `expired` 态下 `allSchools` 为 `false`，只能读 `unlockedSchoolIds`！未解锁返回 `403`）。
   - 速率限制：`login_attempts` 键 `diyreq|<acctId>`，1 小时内超过 80 次返回 `429`。
   - 金丝雀指纹：按 `acct.id + ':' + id` 计算确定性零宽字符序列（由 `\u200b` / `\u200c` 编码 16-bit 指纹）插入每条返回记录 `zh` 首个换行或末尾，不改变视觉渲染但可溯源泄露账号；返回 `{ ok: true, schoolId: id, watermark: maskedPhone, records }`。

### 3.4 同构 `diy_records` 扩展白名单与字段校验（`PUT / DELETE /api/diy/t/:tbl/:id`）
允许表 `Gt = ["apps", "tasks", "docs", "mats", "submissions", "rounds", "repertoire", "recommenders", "refRequests", "versions", "activity"]`，每表每账号上限 `On = 300`。所有 URL 字段统一校验：若非空且不匹配 `/^https?:\/\//i`（如 `javascript:`、`data:`、`file:`），**直接抛 `400 "链接仅支持 http:// 或 https://"`**。

- **`apps`**：
  - 新增（`!T`）时检查当前账号 `apps` 数量 `< entitlements.appLimit`（免费 `3`，付费 `30`），超限返回 `403`。
  - 若 `schoolId` 非空，必须已对该账号开放（`entitlements.allSchools || entitlements.unlockedSchoolIds.includes(schoolId)`），否则返回 `403`（兼容 `functional.test.mjs` 7a）。
  - 兼容并保存字段：`id, acct, schoolId, name, schoolName, program, majorId, level, system, deadline, stage (0..5), note, customReqUrl (http/https), customReqNote (<=4000), parts (数组；!entitlements.multiSubmission 时 length > 1 抛 403), reqConfirmed (对象或 null), outcome (对象), decision (对象)`。`DELETE` 时级联清理该 `acct` 下 `appId === id` 或 `applicationId === id` 的 `tasks` 与 `rounds`。
- **`submissions`**：
  - 若 `!entitlements.multiSubmission` 且新增后该账号 `submissions` 数超过 `Math.max(3, appCount)` 或单校多提交项，按 `apps.parts` 限制控制；字段：`id, acct, platform, name, status, submittedAt, receivedAt, ref, note`。
- **`rounds`**（需 `entitlements.hasRepertoire`，否则 `403`）：
  - 字段：`id, acct, applicationId, kind, platform, deadline, date, location, status, note`。
- **`repertoire`**（需 `entitlements.hasRepertoire`，否则 `403`）：
  - 字段：`id, acct, composer (必填<=120), title (必填<=200), duration (<=40), applicationIds (string[]), round (<=80), status, link (http/https), note (<=500)`。
- **`recommenders` & `refRequests`**（需 `entitlements.hasRecommenders`，否则 `403`）：
  - `recommenders`：`id, acct, name (必填<=80), title, phone, email, relation, course, duration, bio, note`。
  - `refRequests`：`id, acct, recommenderId, target, status ("not_invited"|"invited"|"submitted"), invitedAt, dueAt, note`。
- **`docs` & `versions`**：
  - `docs`：全档允许在线 `text` **最多 5000 词**（`xn(text) > 5000` 抛 `400 "正文超过 5000 词"`，字符上限 `100000`）；`link` 必须为空或 `http/https`；若 `parentDocumentId` 非空则需 `entitlements.hasEssayVersions`（否则 `403`）。保存字段：`id, acct, title (必填<=120), type, link, text, wordLimit, brief, dueDate, submissionId, applicationIds, parentDocumentId, currentVersionId`。
  - `versions`：需 `entitlements.hasEssayVersions`（否则 `403`）；禁止 `kind === "upload"`（抛 `400`）；`kind` 仅限 `"text" | "file"`；`text` 上限 `5000` 词；`link` 仅限 `http/https`；字段：`id, acct, documentId, no, kind, text, words, link, fileName, note`。
- **`mats`**：
  - 保存字段：`id, acct, title (必填<=120), kind, status ("todo"|"doing"|"done"|"collecting"|"approved"), link (http/https), note (<=500), applicationIds, roundIds, versions (每项 link 校验 http/https)`。
- **`tasks`**：
  - 兼容旧字段与同构字段：`id, acct, appId, applicationId, submissionId, roundId, documentId, title (必填<=200), due, dueDate, category, status ("todo"|"doing"|"done"|"na"), src, note (<=500), dependsOn (string[]), semanticKey, ai`。
- **`activity`**：
  - 字段：`id, acct, applicationId, text (<=300), at`。

### 3.5 高熵渠道兑换码、体检券、导出与 1:1 全案无损转正
1. **`POST /api/diy/redeem`**（学生核销兑换码）：
   - 请求体：`{ code, idempotencyKey? }`。校验 `!mustChange`（允许 `expired` 账号调用以续费恢复！）。
   - 双维度限速（`login_attempts`）：`diyredeem_ip|<ip>` 与 `diyredeem_acct|<acctId>`，连续失败 5 次锁定 15 分钟返回 `429`。
   - 规范化 `code = String(body.code || '').trim().toUpperCase()`，计算 SHA-256 十六进制查 `meta` 键 `diy:code:<sha256>`，校验 `env === String(env.DIY_CODE_ENV || 'prod')`。
   - **幂等**：若记录 `status === 'redeemed'` 且 `redeemedBy === acct.id` 且（`idempotencyKey` 相同或距 `redeemedAt` <= 30 秒），不报错、不二次加天数，直接返回 `200 { ok: true, idempotent: true, me }`。
   - 若记录不存在、`env` 不符、`status !== 'unused'`：递增失败计数并统一返回 **`400 "兑换码无效或不可用"`**（严禁区分不存在/已用/已作废）。
   - **档位叠加规则**：档位序 `free(0) < starter_599(1) < pro_899(2) < escort_1299(3)`。若当前账号未到期（`!entitlements.expired`）且当前档位高于兑换码档位，返回 `400 "当前已享有更高档位会员，无需降级兑换"`（不核销该码）；若当前未到期且同档位，则新 `expires_at = new Date(Date.parse(grants.expires_at) + days * 86400000).toISOString()`（顺延 `+365 天`）；若跨档升级或已到期/免费，则新 `expires_at = new Date(nowMs + days * 86400000).toISOString()`，并刷新 `grants.cycle_key = codeRow.orderId`。
   - **原子防双花**：使用 `UPDATE meta SET value = ? WHERE key = ? AND json_extract(value, '$.status') = 'unused'`，若 `changes !== 1` 返回 `400 "兑换码无效或不可用"`。
   - 若 `plan === 'escort_1299'`：首次进入护航版时签发 `grants.voucher_state = { orderId, status: 'available', issuedAt: nowIso }` 与 `grants.deduction_credit = { orderId, accountId, amount: 1299, issuedAt: nowIso, expiresAt: new Date(nowMs + 548 * 86400000).toISOString(), status: 'available', appliedStudentId: null }`。**同档续期/再开通防回滚硬规则**：已 `booked` / `used` 的体检券与已 `applied`（或未过期的 `available`）抵扣凭证在常规顺延/兑换时**原样保留、严禁回滚为新 `available`**；仅当主管在后台显式指定 `reissueVoucher: true` 时，才将旧 `used` 券归档入 `grants.voucher_history[]`，以全新 `orderId` 签发新券并写入 `diy:audit:*` 溯源链。
   - 清零该账号 redeem 失败计数，写入 `diy:audit:*` 与 `audit` 表，返回 `{ ok: true, plan, expiresAt, me }`。
2. **`POST /api/diy/voucher/book`**：
   - 仅未到期 `escort_1299` 且 `voucher_state?.status === 'available'` 可调用；请求 `{ choice: "repertoire_schools" | "essay", note }`；更新为 `status: 'booked', choice, note, bookedAt: nowIso`，同时追加一条 `requests`（`kind: "voucher"`）提醒主管跟进，写 `diy:audit:*`。重复调用返回 `409 "该订单的专家体检券已预约或已核销"`。
3. **`GET /api/diy/export`**：
   - 允许任何已登录 DIY 账号（含 `expired` 只读态）导出本人全部数据 JSON：`{ format: "fq-diy-backup-v2", exportedAt, account: { id, phone: masked, name, level, majorId, season, currentSchool, countries, lang, entitlements }, data }`；限频 `diyexport|<acctId>` 10 次/小时；写 `diy:audit:*` 与 `audit` 表（`diy-export`）。
4. **主管端 `/api/diy-admin/*` 新增接口**（均需 `supervisor` 且 `!mustChange`）：
   - `GET /api/diy-admin/state`：在原有响应上补充 `codesSummary`（各状态数量）以及扩展表统计，且 `accounts` 每项带 `entitlements`。
   - `POST /api/diy-admin/codes/generate`：`{ plan ("starter_599"|"pro_899"|"escort_1299"), channel ("XHS"|"WD"|"WX"|"GIFT"|"OTHER"), count (1..100), days (1..730, 默认 365), note }` -> 用 `crypto.getRandomValues` 生成 `<CHANNEL>-<STAR599|PRO899|VIP1299>-<6位>-<6位>`（字符集 `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`），仅落盘 `diy:code:<sha256>` + `diy:audit:*`，一次性返回明文数组 `codes`。
   - `GET /api/diy-admin/codes`：返回最近 200 条兑换码脱敏台账（不含明文）。
   - `POST /api/diy-admin/codes/revoke`：`{ hash }` -> 仅 `unused` 可作废为 `revoked` + `diy:audit:*`。
   - `POST /api/diy-admin/accounts/:id/activate`：`{ plan, days (默认 365), mode ("extend"|"reset"), paymentRef, reason }` -> 人工后台开通/顺延，生成唯一 `orderId`，若 `escort_1299` 同步发放绑定该 `orderId` 的 `voucher_state` 与 `deduction_credit`，将待处理 `requests` 标为 `done`（若传 `clearReq: true`），写 `diy:audit:*` 与 `audit`。
   - `POST /api/diy-admin/accounts/:id/voucher`：`{ action: "consume", note }` -> 将 `voucher_state` 置为 `status: "used", usedAt: nowIso` + 写 `diy:audit:*`（若已 `used` 返回 `409` 防重复核销）。
   - `GET /api/diy-admin/accounts/:id/preview-convert`：返回该账号可迁移记录统计 `{ counts: { apps, submissions, rounds, repertoire, recommenders, refRequests, docs, versions, mats, tasks }, deductionCredit, alreadyConvertedTo }`。
   - `POST /api/diy-admin/accounts/:id/convert-full`：`{ advisorId (必填，须为有效 advisor/supervisor), writerIds (可选 active writer 数组), applyDeduction (boolean) }`：
     - 幂等与防串档：若 `acct.converted_to` 已非空，返回 `409 "该 DIY 账号已转正，请勿重复操作"`。
     - 若 `applyDeduction === true`：校验 `grants.deduction_credit?.status === 'available'` 且未过 18 个月有效期（否则返回 `400 "无可用全额抵扣权益或已过期"`），并在同一 `DB.batch` 中将 `deduction_credit` 原子标记为 `status: 'applied', appliedStudentId: newStudentId, appliedAt: nowIso`。
     - 1:1 无损映射并在单个 `DB.batch` 原子写入 `records` 表：`students`（带 `diySourceAcctId`、`deductionCredit` 备注、个人资料与语言成绩）、`applications`（保留 `parts`/`reqConfirmed`/`schoolId`/`schoolName`/`program`；旧单字段 `deadline`/`system` 自动补齐 1 条 `submissions` + `parts[0]`）、`submissions`、`rounds`、`repertoire`、`recommenders`（`fromIntake: true`）、`refRequests`、`documents` + `versions`（`docs` 正文生成 V1 `kind:"text"`，若同时有 `link` 则保留于 `brief` 或生成前序 `kind:"file"` 版本，确保零丢失）、`materials`、`tasks`、`activity`（记录转正与抵扣单号）；同时将 `diy_accounts` 置 `active = 0, converted_to = newStudentId`，清理 `diy_sessions`，写入 `diy:audit:*` 与 `audit` 表！

---

## 4. Slice B（`role:antigravity`）AI 适配与同构前端工作台契约

1. **`/api/diy/ai/*` 独立隔离网关（`src/server/ai.js` + `src/server/entry.js`）**：
   - `entry.js` 将 `/api/diy/ai/*` 路由至 `fqaiRoute`；内部 `/api/ai/*` 保持仅接受 `__Host-fq_session`。
   - `/api/diy/ai/*` 仅认证 `__Host-fq_diy`（调用 `Ne({ DB: db }, req)` + `fqDiyEntitlements`）：
     - 拦截 `mustChange`（`403`）；在 `readOnly` 到期态拦截全部模型调用（`403`）。
     - 强制 `web = false`，禁用 `/verify`、`/survival`、`dbscan`、`auditAll`、`brief`、`essay:review`。
     - 365 天周期配额桶复用 `fq_ai_usage`（`day = "diy365:" + ent.cycleKey`，`user_id = "diy:" + acct.id`，`kind = "flash" | "pro"`）+ 每日全局熔断 `AI_DIY_DAILY_GLOBAL`（默认 `500`），模型异常自动退回额度。
     - `loadIdx()` 按 `ent.allSchools ? 全库 : ent.unlockedSchoolIds` 过滤 `records` / `recById`（公开院校目录保留用于梯队概览，未解锁院校的具体条款记录绝不进入模型或 `/record/:id`）。
     - `chat` 限制最多 4 轮工具调用，注入防越狱与学术诚信系统守则（只诊断/核对/起草沟通邮件，严禁代写整篇文书或推荐信，剥离手机号等隐私）。
2. **前端同构工作台与 AI 抽屉桥接（`30-nav-pages.js`、`40-diy-boot.js`、`public/apply/app/ai.js`）**：
   - `#/app/:id` 升级为内部同构 4-Tab（`概览` 多提交项与已/待核实日期、`院校要求` 条款勾选/原文/语言档位/库外手填兜底/预览勾选生成任务、`考试与曲目`、`文书与材料`）。
   - 新增 `#/recommenders`（2D 投递矩阵）、`#/membership`（四档权益、高熵渠道兑换码核销、扫码人工开通、体检券预约、无损转正字段预览）、`#/library` 单校按需加载 + 15 校小红书分享卡（不含要求正文）、30 天续航窗与到期只读横幅 + 一键备份导出。
   - `public/apply/app/ai.js` 支持 `IS_DIY` 模式切换至 `/api/diy/ai/*`，完整保留建议卡片逐条「采纳/撤销」与文书内嵌 `grammar / polish / structure / facts / length / note` 体验。
   - 主管后台升级：批量生成/导出/作废渠道兑换码、人工一键开通/顺延 365 天、核销体检券、预览并执行 1:1 全案无损转正。

---

## 5. DIY 2.1 新手首校 5 步实操向导与全链路营销转化契约（零 D1 DDL）

1. **原子注册即自动登录（`POST /api/diy/register`）**：
   - 当请求体显式传入 `autoLogin: true` 时，在同一 `DB.batch` 中原子写入 `diy_accounts`（初始化 `profile.onboarding`）、更新 `last_login`、签发首条 `diy_sessions` 并返回 `__Host-fq_diy` Cookie（`HttpOnly; Secure; SameSite=Strict; Path=/`），前端直接进入 `/#/onboarding`；未传 `autoLogin` 时完全保留原有无会话返回契约。
2. **分步新手向导状态持久化（`POST /api/diy/profile` + `profile.onboarding`）**：
   - 存放于 `diy_accounts.profile.onboarding` JSON：`{ step (1..5), appId, skipped, dismissed, tasksDone, aiDone, completedAt }`，带 3 次 CAS `_revision` 自动重试；前端 `diySaveOnboarding` 串行挂载至 `sa` 写入队列防并发竞态。
   - 存量已有目标校或已付费账号缺省视为已完成向导（不强制劫持首页），仍可随时主动访问 `#/onboarding`；到期 `readOnly` 账号禁止进入向导写表单。
   - 全屏 5 步动线：`① 补全申请画像与语言` → `② 免费解锁并创建第 1 所梦校` → `③ 语言自动算差 + 官方条款拆解 + 一键倒推排期` → `④ 首校专属 3 大隐形坑排雷 + 唤起 AI 助手体验` → `⑤ 《首校建档通关诊断书》自然衔接 ¥599 / ¥899 / ¥1,299 三档付费方案`；中途跳过在 `#/home` 顶部保留可恢复闯关进度条。
3. **全链路营销转化与品牌视觉强化**：
   - `/login` 升级为左海报右表单双栏营销着陆页（保留字面量 `<body>` 确保 `/embed-login` 嵌入单卡模式与 `#setup` 初始化模式兼容）。
   - 锁态高保真毛玻璃橱窗（`考试与曲目 🔒` 跨校曲目时期矩阵、`推荐人矩阵 🔒` 教授×平台二维催交表）+ 场景化双通道付费/兑换弹窗 `diyOpenPaywall`（左侧场景权益与三档切换，右侧当场输码秒开 + 顾问微信二维码 + 主管可选配置的 `shopUrl` / `shopLabel` 小红书/微店 `http(s)` 自助拍码入口）。
   - 全部梅紫渐变（`.fq-grad-plum` / `.diy-promo` / `.hero-poster`）与尊享黑金渐变（`.fq-grad-gold` / `.diy-tier-card.vip`）统一叠加枫琴官方纯白半透明 Logo 水印（`/logo.png`，`pointer-events: none`）。

