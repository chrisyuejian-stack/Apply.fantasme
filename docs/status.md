# 当前状态（单页速览，谁改了状态谁更新）

更新：2026-12-07（生产已更新至 `main@30372ca`，含 PR #110/#111/#113/#114/#115；DIY 2.0 商业化与内部同构工作台正式开工，技术契约见 `docs/design/diy-2.0.md`，由 GPT 与 Antigravity 按零重叠文件边界并行推进）

## 里程碑
- [x] v2.2.1 恢复基线、审计报告、协作文档、Preview 工作流
- [x] apply 剥离到独立生产项目 `fantasme-apply`（D1 迁移 14 表内容比对一致，域名切换完成）
- [x] **BUG-01～12 全部修复并上线**，性能阶段 A 上线（500 学生 `aiAuditAll` p50 331→168 ms）。终验：`npm test` 19/19、`src/server` + 回归 55/55、E2E 无问题（Antigravity，#26）
- [x] **M1 可维护性（搬迁部分）**：后端 14 个片段（#43/#46/#54）、前端 5 个片段（#47），产物逐字节不变；1e 命名待做
- [x] **M2 文书文件（R2）与 #59 后续全部上线**：上传/下载、R2 孤儿清理、彻底删学生同步删 R2、上传下载审计、每用户日限额与备份导入缺对象核验均已合入上线（PR #111，`30372ca`）
- [~] **M3 任务板与助理对接（契约 v1.2）**：后端 #64 + 前端 #72 **已于 11-27 合并入 `main`**，但 `BOARD_V12_ENABLED` 默认关闭、线上行为不变；待助理侧确认部署 v1.2 后由主人配置密钥、联调并开启开关。契约见 `docs/integrations/assistant.md`，界面规格见 `docs/design/m3-ui-spec.md`
- [x] **M4 学生付款及 Batch 1–3 体验与工作流减负已上线**（PR #113/#114/#115 → `main@30372ca`）：学生端进度准确性与移动端优化、费用单撤销确认/柔和驳回/灯箱、文书快速通道/5000词/通用主稿、任务跨源去重与推荐人 2D 矩阵已部署生产。
- [x] **AI 工具第一轮优化已上线**（评估 #84，记录 `docs/ai-review/round1.md`、`round2.md`）：#86–#91 及 #99、#101（PR #104）均已合并上线。
- [~] **DIY 2.0 商业化与同构工作台（进行中，#116）**：四档会员（免费 15 校自选 + ¥599/¥899/¥1299 365 天有效、到期只读不删数据）、高熵渠道兑换码 + 人工后台双轨开通、同构单校 4-Tab 工作台、完整版 AI 抽屉与内嵌文书助手（`/api/diy/ai/*` 隔离）、1:1 全案无损转正与 ¥1299 全额抵扣。契约见 `docs/design/diy-2.0.md`。

## 环境
| 环境 | 状态 |
|---|---|
| 生产 `fantasme-apply` | `apply.fantasmearts.com`，D1 `fantasme-apply-prod`，R2 `fantasme-apply-files`。当前部署 main `30372ca`（run `47333965089`，2026-12-04，已含 #110/#111/#113/#114/#115）。**历史回滚点**：`4196da3` / `0f01260b` |
| Preview `fantasme-apply-test` | `preview.fantasme-apply-test.pages.dev` |
| 旧 `fantasme-academic` | 永久不动（仅官网 `www`、自测 `selftest`）；旧库 `fq-apply` 保留 ≥30 天作回滚点 |

`migrate-d1` 已加锁（仓库变量 `PRODUCTION_CUTOVER_DONE=true`），**严禁再运行**。

## 进行中 / 待办
| 项 | 角色 | 内容 |
|---|---|---|
| **DIY 2.0 后端（#117）** | **GPT (`role:gpt`)** | 按 `docs/design/diy-2.0.md` Section 3 改造 `src/server/parts/30-diy.js` + `src/server/diy-2.test.mjs`（365 天权益引擎、到期只读写拦截、2 设备会话上限、15 校自选永久解锁与防爬单校接口、同构扩展表、高熵渠道兑换码与 1:1 全案无损转正） |
| **DIY 2.0 前端与 AI 适配** | **Antigravity (`role:antigravity`)** | 按 `docs/design/diy-2.0.md` Section 4 实现 `/api/diy/ai/*` 隔离网关、前端同构单校 4-Tab 工作台、AI 抽屉与内嵌文书助手桥接、15 校分享卡、主管发码/开通/无损转正后台与全量回归验收 |
| **#108（高优）** | **Grok-Ops** | 红队恢复后补审：暂停期合入的 PR（#104/#106/#107）及 DIY 2.0 上线前红队审查 |
| **#109** | **Gemini-Ops** | 日常同步：补齐 `docs/CHANGES.md` / `docs/CODE_MAP.md` 漏记项，核对并关闭已完成陈旧 Issue |
| 助理侧 / #62 #68 #69 | 助理侧 + 主人 + Grok | `APPLY_BASE_URL` 切生产、确认生产密钥 ≠ 预览、助理部署 v1.2 后联调并开启 `BOARD_V12_ENABLED=1` |
| #27 | Grok-Ops | 500 学生合成数据下 Workers 内存/CPU 平台限制实测（需专用空 preview D1 或授权库） |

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
| `src/server/parts/30-diy.js`、`src/server/diy-2.test.mjs` | **GPT (`role:gpt`)**（DIY 2.0 后端切片，按 `docs/design/diy-2.0.md` 实现） |
| `src/server/ai.js`、`src/server/entry.js`、`src/server/parts/*`（除 `30-diy.js`） | **Antigravity (`role:antigravity`)**（DIY 2.0 `/api/diy/ai/*` 隔离网关与其余服务端） |
| `src/client/app/parts/*`、`public/apply/app/*`（`app.js` 为生成文件） | **Antigravity (`role:antigravity`)**（DIY 2.0 同构前端工作台、AI 抽屉桥接、主管发码与转正后台） |
| `tests/regression/diy-2-ai-and-ui.test.mjs` 及其他 `tests/` | **Antigravity (`role:antigravity`)** |
| `docs/*`（除 `recovery/`） | Antigravity（规则/设计） / Gemini-Ops（`CHANGES.md`、`CODE_MAP.md` 与日常台账） |

Bug 证据与历史：`docs/testing/TEST_REPORT.md`；有意变更：[CHANGES.md](CHANGES.md)。
