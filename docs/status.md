# 当前状态（单页速览，谁改了状态谁更新）

更新：2026-12-01（Claude 用量耗尽暂休 → Antigravity 接手临时主导与独立审阅；GPT 承担后端，Grok 红队仍暂停；PR #104 已验收并部署 Preview，待主人批复合并）

## 里程碑
- [x] v2.2.1 恢复基线、审计报告、协作文档、Preview 工作流
- [x] apply 剥离到独立生产项目 `fantasme-apply`（D1 迁移 14 表内容比对一致，域名切换完成）
- [x] **BUG-01～12 全部修复并上线**，性能阶段 A 上线（500 学生 `aiAuditAll` p50 331→168 ms）。终验：`npm test` 19/19、`src/server` + 回归 55/55、E2E 无问题（Antigravity，#26）
- [x] **M1 可维护性（搬迁部分）**：后端 14 个片段（#43/#46/#54）、前端 5 个片段（#47），产物逐字节不变；1e 命名待做
- [x] **M2 文书文件（R2）已上线**：上传/下载经主人在生产实测通过；后续清理、审计、限额见 #59
- [~] **M3 任务板与助理对接（契约 v1.2）**：后端 #64 + 前端 #72 已通过 Grok 复审（有残留通过）与 Antigravity 验收（`npm test` 98/98、双开关浏览器、并发认领、perf 0 错误、M3 preview 曾部署 `45933936058` `dc6c3a0`）；**待主人决定合并（先 #64 再 #72）**；`BOARD_V12_ENABLED` 默认关闭，**线上行为不变**；助理侧在其仓库实现中。契约见 `docs/integrations/assistant.md`，界面规格见 `docs/design/m3-ui-spec.md`
- [x] **M4 学生付款**（#81/#82）：费用单状态机、收款码、多图上传、财务确认/代缴；已上线。主人待办：设置→收款码上传微信/支付宝码，用测试学生走一遍。
- [x] **AI 工具第一轮优化已上线**（评估 #84，记录 `docs/ai-review/round1.md`、`round2.md`）：#86 对话联网脱敏/上下文最小化/日志与缓存保留期/原子额度与全局上限（#92–#94，Grok 红队通过）；#89 开工队列（#95）；#90 入口合并「检查这位学生」「起草」（#97）；#91 建议存活报表 + 忽略原因（#98，`fq_ai_feedback` 加 4 列，主人已确认）。观察项：中文名拼音外发（主人确认不做）、存活报表在反馈 >5 万行时改 SQL 聚合、`open_page` 官网白名单暂不启用。
- [x] #99 文书「写作要求」长行溢出修复（已合并 main `6521f2f`，Preview 已含，**尚未部署生产**）
- [~] **#101 文书退回闭环（PR #104，高风险草稿）**：GPT 已实现（`0d02f77`）；Antigravity 已完成独立安全审查、全量 `npm test` 140/140 及 Chrome E2E 复测并加 `gate:accepted`，已部署 Preview（run `46680491770`）；按红队暂停临时规则，**待主人转为正式 PR 并明确批复「红队暂停，批准合并」**。

## 环境
| 环境 | 状态 |
|---|---|
| 生产 `fantasme-apply` | `apply.fantasmearts.com`，D1 `fantasme-apply-prod`，R2 `fantasme-apply-files`。当前部署 main `b1592e6`（run `46269720162`，含 #86/#89/#90/#91；#99 尚未部署生产，需主人在 `production` 环境审批 `deploy-production.yml`）。**回滚点**：`0f01260b`（`04018ee`） |
| Preview `fantasme-apply-test` | 最近部署 run `46680491770`（`gpt/issue-101-review-checklist` `0d02f77`，含 #99 与 #101/`#104`），`preview.fantasme-apply-test.pages.dev`（`/apply/` 200、`/apply/app/app.js` 200、`/api/ai/status` 401）；上一次 M3 预览曾部署 run `45933936058`（`dc6c3a0`） |
| 旧 `fantasme-academic` | 永久不动（仅官网 `www`、自测 `selftest`）；旧库 `fq-apply` 保留 ≥30 天作回滚点 |

`migrate-d1` 已加锁（仓库变量 `PRODUCTION_CUTOVER_DONE=true`），**严禁再运行**。

## 进行中 / 待办
| 项 | 角色 | 内容 |
|---|---|---|
| PR #104（#101） | 主人 / Antigravity | 已通过 Antigravity 独立安全审查与 `gate:accepted` 验收、Preview `46680491770` 已就绪；待主人批复「红队暂停，批准合并」及是否触发生产发布 |
| AI 第二批 | Antigravity / GPT | #101 已提交 PR #104；粘贴转任务「待人工项」可点击定位（见 `docs/ai-review/round2.md` 排期），待主人确认后推进 |
| 助理侧 | 助理侧 Claude | `APPLY_BASE_URL` 切到生产、确认生产密钥 ≠ 预览、跑「【测试】」真实链路（prompt 已给主人） |
| #59 | GPT / Antigravity | M2 后续：孤儿清理、学生清除删对象、审计、限额（GPT 实现、Antigravity 审阅与验收） |
| — | Antigravity | 临时接手协调、独立审阅与文档同步（Claude 暂休期间）；R2 备份方案待主人确认后实施 |
| — | 主人 / Claude（恢复后） | Cloudflare token 收权（生产 token 去掉 R2 Edit）；Codex @mention 环境问题（低优先） |

## 自动化（已启用，规则见 docs/collab.md「自动化」）
- 每个 PR 有一条置顶「PR 状态」评论，写明风险、CI、红队/验收/批准是否齐全和**下一步该谁做什么**。
- 纯文档/测试 PR 打 `risk:low` 标签，CI 通过后自动合并；代码类需 `approved`；工作流、`docs/recovery/`、高风险一律不自动合并。
- 给 PR 打 `deploy:preview` 标签自动部署 preview 并做只读探针。
- 唤醒测试（#77）：Cursor（Grok-Ops）可被 `@cursor` 评论唤醒；Codex 连接器已装但仓库环境未配通（回复「create an environment」）。

## 主人待办（M3 上线顺序，见契约与 docs/deploy.md）
1. 决定合并 #64、#72（先后端后前端）。
2. 在两个环境分别生成 `ASSISTANT_BRIDGE_SECRET`（≥32 字符，**生产与预览不同**），填入 Pages 与助理 Worker；你已填过 bridge 密钥的话，核对两边一致。
3. **助理侧确认已部署 v1.2 之后**，先预览后生产设置 `BOARD_V12_ENABLED=1`（前后端都已部署的前提下）；联调用 `tests/smoke/assistant-bridge-smoke.mjs`。

## 主人待办（安全收尾）
1. `production` 环境的 Cloudflare Token：R2 桶已建好，可收回 R2 Edit，收缩为仅 Pages Edit。
2. 更改曾贴在对话中的助理系统临时密码。
3. 未经脚本验证的部分需人工确认：员工实际登录与日常操作、真实 DeepSeek AI、管理员人工交互。

## 文件认领（同一文件同一时间一个写入者）
| 文件 | 写入者 |
|---|---|
| `src/server/parts/*`（片段见 CODE_MAP）、`src/server/ai.js` | GPT（Antigravity 接手审阅） |
| `src/client/app/parts/*`、`public/apply/app/*`（app.js 为生成文件） | Antigravity 临时协调 / GPT 按设计稿配对（Claude 暂休） |
| `tests/`、`scripts/perf-bench.mjs`、`.github/workflows/` | Antigravity |
| `docs/*`（除 testing/、recovery/） | Antigravity 临时接管（Claude 暂休期间） |

Bug 证据与历史：`docs/testing/TEST_REPORT.md`；有意变更：[CHANGES.md](CHANGES.md)。
