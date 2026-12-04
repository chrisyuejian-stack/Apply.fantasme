# 当前状态（单页速览，谁改了状态谁更新）

更新：2026-12-04（Antigravity 接手主导与主力实现，原 Gemini 转 `Gemini-Ops` 承担低难度日常维护；Grok-Ops 红队恢复，已开 #108 补审暂停期合入的 PR #104/#106/#107；生产已上线至 `4196da3`；Antigravity 接手 #59）

## 里程碑
- [x] v2.2.1 恢复基线、审计报告、协作文档、Preview 工作流
- [x] apply 剥离到独立生产项目 `fantasme-apply`（D1 迁移 14 表内容比对一致，域名切换完成）
- [x] **BUG-01～12 全部修复并上线**，性能阶段 A 上线（500 学生 `aiAuditAll` p50 331→168 ms）。终验：`npm test` 19/19、`src/server` + 回归 55/55、E2E 无问题（Antigravity，#26）
- [x] **M1 可维护性（搬迁部分）**：后端 14 个片段（#43/#46/#54）、前端 5 个片段（#47），产物逐字节不变；1e 命名待做
- [x] **M2 文书文件（R2）已上线**：上传/下载经主人在生产实测通过；后续清理、审计、限额由 Antigravity 推进（#59）
- [~] **M3 任务板与助理对接（契约 v1.2）**：后端 #64 + 前端 #72 **已于 11-27 合并入 `main`**，但 `BOARD_V12_ENABLED` 默认关闭、线上行为不变；待助理侧确认部署 v1.2 后由主人配置密钥、联调并开启开关。契约见 `docs/integrations/assistant.md`，界面规格见 `docs/design/m3-ui-spec.md`
- [x] **M4 学生付款**（#81/#82）：费用单状态机、收款码、多图上传、财务确认/代缴；已上线。补充修复 **#106**（已取消费用单不再对学生可见）与 **#107**（主管在待付款页可直接标记已付款）已于 12-02 合并并推生产（暂停期特批合入，已列为 #108 红队补审项）。
- [x] **AI 工具第一轮优化已上线**（评估 #84，记录 `docs/ai-review/round1.md`、`round2.md`）：#86 对话联网脱敏/上下文最小化/日志与缓存保留期/原子额度与全局上限（#92–#94，Grok 红队通过）；#89 开工队列（#95）；#90 入口合并「检查这位学生」「起草」（#97）；#91 建议存活报表 + 忽略原因（#98，`fq_ai_feedback` 加 4 列，主人已确认）。
- [x] #99 文书「写作要求」长行溢出修复（`6521f2f`）、**#101 文书退回闭环（PR #104，`4b8ef53`）**均已合并并部署生产（#104 已列入 #108 红队补审）。

## 环境
| 环境 | 状态 |
|---|---|
| 生产 `fantasme-apply` | `apply.fantasmearts.com`，D1 `fantasme-apply-prod`，R2 `fantasme-apply-files`。当前部署 main `4196da3`（run `46886220836`，2026-12-02，已含 #99/#104/#106/#107）。**历史回滚点**：`0f01260b`（`04018ee`） |
| Preview `fantasme-apply-test` | 最近部署 run `46884597816`（`gemini/supervisor-mark-fee-paid`，与 `4196da3` 一致），`preview.fantasme-apply-test.pages.dev` |
| 旧 `fantasme-academic` | 永久不动（仅官网 `www`、自测 `selftest`）；旧库 `fq-apply` 保留 ≥30 天作回滚点 |

`migrate-d1` 已加锁（仓库变量 `PRODUCTION_CUTOVER_DONE=true`），**严禁再运行**。

## 进行中 / 待办
| 项 | 角色 | 内容 |
|---|---|---|
| **#108（高优）** | **Grok-Ops** | 红队恢复后首批补审：暂停期合入的 3 个 `risk:high` PR（#104 文书退回闭环、#106 已取消费用单隔离、#107 主管直转已付款） |
| **#59（进行中）** | **Antigravity** | M2 后续：R2 孤儿清理、彻底删学生同步删对象、上传下载审计、每用户日上传限额、导入缺对象提示（Antigravity 主力实现与内部多 Agent 预审，高风险边界交 Grok-Ops 红队） |
| **#109** | **Gemini-Ops** | 日常同步：补齐 `docs/CHANGES.md` / `docs/CODE_MAP.md` 漏记项，核对并关闭 9 个已完成陈旧 Issue |
| AI 第二批下一项 | Antigravity | 粘贴/邮件转任务「待人工项」可点击定位预填（`docs/ai-review/round2.md` 提案 E），排在 #59 之后 |
| 助理侧 / #62 #68 #69 | 助理侧 + 主人 + Grok | `APPLY_BASE_URL` 切生产、确认生产密钥 ≠ 预览、助理部署 v1.2 后联调并开启 `BOARD_V12_ENABLED=1` |
| #27 | Grok-Ops | 500 学生合成数据下 Workers 内存/CPU 平台限制实测（需专用空 preview D1 或授权库） |
| R2 备份方案 | 主人确认 → Antigravity | `docs/deploy.md` 中 `fantasme-apply-files-backup` 单向同步方案待主人确认后实施 |
| — | 主人 | Cloudflare 生产 Token 去掉 R2 Edit；更改曾贴出过的助理临时密码；员工与真实 AI 人工确认 |

## 自动化（已启用，规则见 docs/collab.md「自动化」）
- 每个 PR 有一条置顶「PR 状态」评论，写明风险、CI、红队/验收/批准是否齐全和**下一步该谁做什么**。
- 纯文档/测试 PR 打 `risk:low` 标签，CI 通过后自动合并；代码类及 `AGENTS.md` 需 `approved`；工作流、`docs/recovery/`、`tests/standalone.test.mjs`、高风险一律不自动合并。
- 给 PR 打 `deploy:preview` 标签自动部署 preview 并做只读探针。
- 唤醒测试（#77）：Cursor（Grok-Ops）可被 `@cursor` 评论唤醒；Codex 连接器已装但仓库环境未配通。

## 主人待办（M3 上线顺序，见契约与 docs/deploy.md）
1. （已完成）#64、#72 已合并入 `main`。
2. 在两个环境分别生成 `ASSISTANT_BRIDGE_SECRET`（≥32 字符，**生产与预览不同**），填入 Pages 与助理 Worker；如已填过，核对两边一致。
3. **助理侧确认已部署 v1.2 之后**，先预览后生产设置 `BOARD_V12_ENABLED=1`；联调用 `tests/smoke/assistant-bridge-smoke.mjs`。

## 主人待办（安全收尾）
1. `production` 环境的 Cloudflare Token：R2 桶已建好，可收回 R2 Edit，收缩为仅 Pages Edit。
2. 更改曾贴在对话中的助理系统临时密码。
3. 未经脚本验证的部分需人工确认：员工实际登录与日常操作、真实 DeepSeek AI、管理员人工交互。

## 文件认领（同一文件同一时间一个写入者）
| 文件 | 写入者 |
|---|---|
| `src/server/parts/*`、`src/server/ai.js` | Antigravity 主力实现（GPT 按需协助/独立复核） |
| `src/client/app/parts/*`、`public/apply/app/*`（`app.js` 为生成文件） | Antigravity 主力实现（Gemini-Ops 仅做指派的纯文案/CSS 小修） |
| `tests/`、`scripts/perf-bench.mjs`、`.github/workflows/` | Antigravity（Gemini-Ops 仅补指派的常规单测） |
| `docs/*`（除 `recovery/`） | Antigravity（规则/设计） / Gemini-Ops（`CHANGES.md`、`CODE_MAP.md` 与日常台账） |

Bug 证据与历史：`docs/testing/TEST_REPORT.md`；有意变更：[CHANGES.md](CHANGES.md)。
