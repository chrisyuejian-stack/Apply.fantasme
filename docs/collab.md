# 协作规范（四方）

红线见 [AGENTS.md](../AGENTS.md)。本页只管分工、交接和分支。

## 分工矩阵（2026-12-04 起：Antigravity 接手主导与主力实现；原 Gemini 转 Gemini-Ops 日常维护；Grok 红队恢复；节省 Grok/GPT 用量；Claude 仍暂休）

| 角色 | 主责 | 可写区域 | 不做 |
|---|---|---|---|
| **Antigravity（主接手/临时主导）** | **临时主导**、需求拆解/设计、**主力前后端实现**（含 `src/server/`、`src/client/`，可启用多 Agent 内部研究与预审以节省 GPT/Grok 用量）、全量回归/E2E/性能、Preview 部署、对他人 PR 的独立审阅与验收（`gate:accepted`） | `src/`、`public/`（经构建）、`tests/`、`scripts/`、`docs/`、`.github/`（经主人合并） | 生产直改、不经批准合并高风险、**自审或自打 `gate:accepted`** |
| **Gemini-Ops（日常/低难度辅助）** | **低难度日常维护**：文档与台账同步（`CHANGES.md`、`CODE_MAP.md`、`status.md` 常规核对）、已完工陈旧 Issue 整理、低风险文案/CSS 小修、常规单测补全、M1-1e 局部 JSDoc/注释 | `docs/`（非 `recovery/`）、指派的常规单测与低风险 UI/样式 | 权限/认证/资金/R2 删除/AI 脱敏/D1 结构、工作流、打 `gate:*`/`approved`、部署 |
| **Grok-Ops（Cursor，已恢复）** | **只读红队与巡检**（高风险 PR 安全审查、`gate:redteam-passed`、Preview 实测与平台限制压测） | 无（全程只读） | 写仓库、写 D1、触碰生产、输出真实学生数据 |
| **GPT/Codex（按需/省流）** | 按需承接指定后端复杂项，及对 Antigravity 自写高风险 PR 的轻量独立代码审阅 | 已认领的 `src/server/`、对应 `tests/` | 改 workflows、生产 D1、自审/自打 `gate:accepted` |
| **Claude** | **暂休**（用量耗尽）；恢复后再按实际角色回切 | — | — |

**红队恢复与独立性规则（2026-12-04 起生效）**：
- **「红队暂停临时规则」已结束**：Grok-Ops 恢复运行，高风险 PR（隐私/权限/资金/R2 删除/额度/D1 结构/生产）恢复**必须通过 Grok 红队（`gate:redteam-passed`）+ 主人 `approved`** 方可合并；暂停期合入的 PR #104/#106/#107 已建 Issue #108 安排红队补审。
- **独立性规则（常设）**：任何角色自己写的 PR，均不得由其自己打 `gate:accepted`。当 Antigravity 为实现者时：先通过多 Agent 内部预审 + 全量 `npm test`/E2E/Preview 探针把问题消灭在提审前，提交草稿 PR 且**不自打 `gate:accepted`**；高风险项由 Grok-Ops 红队审阅（`gate:redteam-passed`）+ 主人（或按需由 GPT 做轻量独立复核）批准合并。
- **节省 Grok 与 GPT 用量**：
  - 常规开发、测试、文档与多 Agent 内部预审由 Antigravity（用量更充裕）承担，低难度日常整理交 Gemini-Ops。
  - 指派给 Grok-Ops 的红队任务必须附**精确文件列表、变更摘要与聚焦攻击面清单**，避免通读全仓；低风险 PR 不调用 Grok。
  - GPT 仅在明确指派或需要外部独立复核时介入。

## 防重复（原有，保留）

1. 文件认领见 `status.md`；动别人名下的文件先登记并获同意。
2. GPT 若参与后端修复，只跑 `npm test` + 自己新增的测试；全量回归/E2E/性能由 Antigravity 跑并写入 status。
3. 低风险变更：Antigravity / Gemini-Ops（按难度分工）。高风险项走：
   `设计稿（Antigravity/Claude）→ 实现与多 Agent 内部预审 + 全量回归/E2E（Antigravity 或 GPT）→ Grok 聚焦红队 + preview 实测 → 独立验收/主人确认`
4. 多视角交叉审阅**仅**用于：架构/ADR、D1 或权限/资金变更、上线前门禁。

## 合并授权（主人 2026-11-26 授权，常设）

- **低风险 PR，CI 通过后可直接合并**（文档、状态、`CHANGES.md`、测试与测试脚本、不涉及权限/数据/部署的小修复，以及已验收的低风险修复；纯文档/测试打 `risk:low` 由自动化合并）。
- **不在此授权内（必须等主人明确要求）**：高风险后端/权限/资金/AI 隐私项（需 Grok 红队 `gate:redteam-passed` + 主人 `approved`）；任何改 `.github/workflows/` 中生产工作流、Secrets、D1 数据或表结构、域名/DNS 的变更；触发生产部署或审批。
- 合并前核对：CI 绿、无冲突、改动范围与 PR 描述一致；合并后在 main 上复跑 `npm test`。

## 自动化（减少人工传话与合并）

由 `.github/workflows/pr-*.yml` 与 `preview-on-pr.yml` 驱动，规则代码在 `scripts/pr-policy.cjs`（有测试）：
- **状态评论**：每个 PR 一条置顶评论，写明风险、CI、红队/验收/批准是否齐全、**下一步该谁做什么**。看这条即可，不必追问进度。
- **标签**：`risk:low`（低风险，可自动合并）、`risk:high`（强制高风险）、`approved`（主人批准）、`gate:redteam-passed`（Grok 红队通过）、`gate:accepted`（独立验收通过）、`deploy:preview`（自动部署 preview）。
- **自动合并**：CI 通过后，**仅文档/测试/模板**且打了 `risk:low` 才自动合并；**代码类及 `AGENTS.md`** 需 `approved`；**工作流、`docs/recovery/`、`tests/standalone.test.mjs`、高风险**一律不自动合并（需主人）；草稿不合并；任何不确定都不合并。
- **自动预览**：给 PR 打 `deploy:preview` 标签，自动部署 preview 并跑只读探针，结果评论到 PR；后续每次推送自动更新。
- 各角色完成红队/验收后，给 PR 加对应 `gate:*` 标签（并照常评论证据）。生产部署仍需主人审批。

## 额度保护

- **节省 Grok 与 GPT 用量**：优先由 Antigravity（可启多 Agent）完成调研、实现、内部预审、全量回归与 E2E；日常文档/台账/旧 Issue 清理交 Gemini-Ops；给 Grok/GPT 的任务单必须附精确文件与聚焦清单。
- **Claude 额度保护（恢复后适用）**：不做低风险修复，不整文件通读 `app.js`/`application.js`，只保留稀缺架构判断与设计稿。
- 独立审阅（Grok 红队）与实现者分离，避免自审盲点。

## 评论与防环

- 前缀：`[Antigravity]` `[Gemini-Ops]` `[Grok-Ops]` `[GPT]` `[Claude]`。
- 只响应人工评论或明确 `@角色`；不响应带其他前缀的评论；任何工具都不得在评论中写以 `/deploy` 开头的行（该指令仅 OWNER 本人使用）。

## 开工必读

| 角色 | 只读这些 |
|---|---|
| Antigravity | AGENTS.md、collab.md、status.md、acceptance.md、deploy.md（按需 CODE_MAP.md） |
| Gemini-Ops | AGENTS.md、GEMINI.md、collab.md、status.md |
| Grok-Ops | AGENTS.md、deploy.md、status.md、acceptance.md（加任务单指定文件） |
| GPT | AGENTS.md、collab.md、status.md、CODE_MAP.md |
| Claude | AGENTS.md、collab.md、status.md |

## 任务入口（少切换）

- **唯一任务入口是 GitHub Issues**：一个任务一个 issue，用标签 `role:antigravity` / `role:gemini-ops` / `role:grok` / `role:gpt` / `role:claude` 指派（模板见 `.github/ISSUE_TEMPLATE/task.md`）。交接、阻塞、结论都写在 issue/PR 里，主人只看这一处。
- **各工具自动读入口文件**（`AGENTS.md`、`GEMINI.md`、`.cursor/rules/grok-ops.mdc`、`CLAUDE.md`），主人只需说「开工」或「做 issue #N」，不再复制 prompt。
- 生产审批可用 GitHub 手机端的 Review deployments。
- 不自动化：域名解绑、DNS 切换、生产部署审批（低频高风险，保留主人手动）。

## 开工 Prompt（≤150 字，入口文件缺失时备用）

- **Antigravity**：你是 Antigravity（主导/全栈实现/验收）。先读 AGENTS.md、docs/collab.md、docs/status.md、docs/acceptance.md、docs/deploy.md。承接主力开发、多 Agent 预审与全量回归/E2E，部署仅限 preview；自写 PR 不自打 gate:accepted。评论加 [Antigravity] 前缀。
- **Gemini-Ops**：你是 Gemini-Ops（日常低风险辅助）。只读 AGENTS.md、GEMINI.md、docs/collab.md、docs/status.md。仅做文档同步、陈旧 Issue 整理与指派的低风险小修，走 gemini-ops/* 分支，不碰权限/资金/D1/工作流/验收门禁。评论加 [Gemini-Ops] 前缀。
- **Grok-Ops**：你是 Grok-Ops（只读巡检/红队）。只读 AGENTS.md、docs/deploy.md、docs/status.md、docs/acceptance.md 及任务单指定文件。仅针对 preview/代码做聚焦红队与实测，绝不写仓库、D1 或生产，不输出学生数据。评论加 [Grok-Ops] 前缀并附证据。
- **GPT**：你是 GPT（后端按需支持/独立复核）。只读 AGENTS.md、docs/collab.md、docs/status.md、docs/CODE_MAP.md。只改已认领的 src/server/ 文件，走 gpt/* 分支，仅跑 npm test 与本次新增测试。评论加 [GPT] 前缀。
- **Claude**：你是 Claude（架构/前端/文档，暂休）。恢复后只读 AGENTS.md、docs/collab.md、docs/status.md。评论加 [Claude] 前缀。

## 分支命名

`antigravity/*`、`gemini-ops/*`、`gpt/*`、`claude/*`、`docs/*`、`test/*`、`ops/*`（历史 `gemini/*` 分支不再新增，统一改用 `antigravity/*` 与 `gemini-ops/*` 区分）。同一分支同一时间只有一个工具写入。

## 交接模板

```
目标：
涉及文件：
行为变化：
已跑验证（命令+结果）：
未验证/风险：
待办与下一角色：
```
