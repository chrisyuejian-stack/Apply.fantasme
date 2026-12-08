# 对恢复基线的有意变更

`docs/recovery/manifest.json` 与 `docs/recovery/original/` 保持原样，**不得改写**。以下变更在基线之后有意引入，因此 `npm run verify:baseline` 对被修改文件报不一致属预期；未列入本表的文件必须仍与基线一致。

| 日期 | 文件 | 变更 | 来源 |
|---|---|---|---|
| 2026-11-26 | `src/server/application.js` | BUG-01 通用学生删除复用级联清理；BUG-04 采集表推荐人归属与引用保护；BUG-06 文书版本校验与服务端乐观锁；BUG-07 按 D1 实例隔离建表标志；BUG-09 定稿文书可经原子审核接口退回 | PR #9/#11/#14/#15/#17 |
| 2026-11-26 | `src/server/ai.js` | BUG-07 院校缓存按库隔离；BUG-08 权限校验先于配额扣减 | PR #15/#16 |
| 2026-11-26 | `src/server/bug-*.test.mjs` | 新增回归断言（不改 `tests/standalone.test.mjs`） | 同上 |

后续每个有意修改基线文件的 PR，需在此追加一行：日期、文件、变更、PR。
| 2026-11-26 | `public/apply/app/app.js` | BUG-11 `S()` 对非 http(s) 链接返回空串，渲染点不再输出 `href="#"`；BUG-12 进入 DIY 页面时过期（>15s）缓存重新拉取；BUG-09 前端 `doc-reopen` 改走原子 `/documents/:id/review` 接口 | PR #29/#33/#34 |
| 2026-11-26 | `public/apply/app/app.css` | BUG-10 窄屏网格统一 `minmax(0,1fr)`、`.stack` 补 `min-width:0`，移动端保留全局搜索 | PR #36 |
| 2026-11-26 | `tests/bug-*.test.mjs`、`tests/e2e/mobile_overflow.cjs` | 新增前端回归（源码级守卫 + 375px 浏览器检测，后者不在 `npm test` 内） | PR #29/#33/#34/#36 |
| 2026-11-26 | `src/server/application.js` → `src/server/parts/90-application.js`；`scripts/build.mjs` | M1-1a：业务后端改为按 `parts/` 片段拼接，内容未改；`dist/_worker.js` sha256 搬迁前后均为 `2ea4d186…303e`。新增 `npm run bundle:hash` | 本 PR |
| 2026-11-26 | `src/server/application.js`（现 `parts/90-application.js`） | BUG-02 导入先校验、唯一前缀暂存、租约串行、单 batch 原子切换；BUG-03 写接口同源校验（`Origin`/`Sec-Fetch-Site`）；BUG-05 DIY `mustChange` 后端拦截；性能 A：`bootstrap` 可见性下推到 SQL（`json_each`） | PR #31/#32/#38/#40 |
| 2026-11-26 | `src/server/ai.js` | 性能 A：`fqaiAuditAll` 按学生分组，消除 O(S·R) | PR #40 |
| 2026-11-26 | `tests/regression/`、`tests/e2e/`、`scripts/perf-bench.mjs` | 合法更新夹具补 `_base`（保留缺省 `_base` 必须 409 的探针）；`browser_audit.py` 改用 `localhost` 以符合同源校验 | PR #35/#41 |
| 2026-11-26 | `src/server/parts/` | M1-1b：种子数据 `Ye` 拆到 `00-seed-data.js`、演示数据 `Ze` 拆到 `01-demo-data.js`，内容未改；`dist/_worker.js` sha256 前后均为 `2ea4d186…303e` | 本 PR |
| 2026-11-26 | `src/client/app/parts/`、`public/apply/app/app.js` | M1-1d：前端拆为 5 个片段，`public/apply/app/app.js` 改为生成文件（`npm run build:client`），内容未变：`dist/apply/app/app.js` sha256 前后均为 `3547b153…a73a` | 本 PR |
| 2026-11-26 | `src/server/ai.js`、`src/server/parts/` | #44 跟进：AI `studentRows` 等非精确表名读查询排除 `__imp:*` 暂存行；`/api/admin/import` 原始字节 20 MiB 上限（413，不写库） | PR #53 |
| 2026-11-26 | `src/server/parts/` | M1-1c：`90-application.js` 按功能切为 12 个片段（见 CODE_MAP），内容未改；`dist/_worker.js` sha256 切分前后均为 `f2a95fff…4160` | PR #54 |
| 2026-11-26 | `src/server/parts/42-files.js`（新增） | M2 后端：R2 文书文件上传/私有下载，`kind:"upload"`（历史 `kind:"file"` 外部链接不变） | PR #55 |
| 2026-11-26 | `src/server/parts/42-files.js` | `fqFileInfo` 读取 R2 `customMetadata` 时键名大小写不敏感（Grok-Ops #55 残留 5） | 本 PR |
| 2026-11-27 | `src/server/ai.js`、`public/apply/app/ai.js` | AI #86：对话联网检索词脱敏（NFKC/解码/拆字姓名/去 `ori_question`）、`open_page` URL 含个人信息拒开、上下文按动作裁剪、日志只存摘要、`fq_ai_*` 保留期清理、额度原子扣减/全局日上限/单次轮数与字符上限、上游失败退额度 | PR #92/#93/#94 |
| 2026-11-28 | `src/server/ai.js`、`public/apply/app/ai.js` | AI #89 开工队列（`GET /api/ai/queue`，程序计分、先排序后截断、零模型）；#90 入口合并（`check`/`draft`，旧 action 保留别名） | PR #95/#97 |
| 2026-11-29 | `src/server/ai.js`、`public/apply/app/ai.js` | AI #91：`fq_ai_feedback` 新增 `action`/`reason`/`risk`/`target_id` 4 列 + `fq_ai_feedback_at` 索引（加性、幂等，主人已确认）；`GET /api/ai/survival`（仅主管）；反馈保留期 365/180 天 | PR #98 |
| 2026-11-30 | `src/client/app/parts/20-actions.js`、`public/apply/app/app.js` | 文书「写作要求」长行 `overflow-wrap:anywhere`，修溢出 | PR #99 |
| 2026-12-08 | `src/server/parts/30-diy.js`、`src/server/entry.js`、`src/server/ai.js`、`src/client/app/parts/30-nav-pages.js`、`src/client/app/parts/40-diy-boot.js`、`public/apply/app/app.js`、`public/apply/app/ai.js` | DIY 2.0 商业化与内部同构工作台（零 D1 DDL）：四档 365 天会员与到期只读、2 会话上限、15 校单向解锁与金丝雀水印、SHA-256 高熵渠道兑换码与防爆破幂等、护航版体检券与 ¥1299 抵扣防回滚防双花、1:1 全案无损原子转正、独立 `/api/diy/ai/*` 隔离网关、单校 4-Tab 同构工作台与主管发码/转正后台 | PR #119（合流 #120） |
| 2026-12-08 | `src/server/parts/30-diy.js`、`public/apply/login.html`、`public/apply/login.js`、`public/apply/app/index.html`、`src/client/app/parts/30-nav-pages.js`、`src/client/app/parts/40-diy-boot.js`、`public/apply/app/app.js` | DIY 2.1 新手首校 5 步实操向导与全链路营销转化升级（零 D1 DDL）：注册 `autoLogin` 原子签发会话直达 `#/onboarding`、`profile.onboarding` CAS 持久化、双栏营销登录着陆页（兼容 `/embed-login`）、锁态毛玻璃橱窗、场景化双通道付费/输码弹窗、主管可选配置 `shopUrl`/`shopLabel` 自助拍码链接、全站梅紫/黑金渐变叠加枫琴官方 Logo 水印 | 本 PR |
