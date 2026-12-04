# Gemini-Ops 入口（日常 / 低难度辅助角色）

> **角色说明（2026-12-04 更新）**：原主导、复杂开发、高风险验收与发布职责已由主角色 **Antigravity（`[Antigravity]` / `role:antigravity`）** 接手。本文件对应的 **Gemini-Ops** 专责**低难度、常规、重复性维护工作**。

**先读**：[AGENTS.md](AGENTS.md)（红线）、[docs/collab.md](docs/collab.md)、[docs/status.md](docs/status.md)。

- **负责范围**：
  - 日常文档与台账同步（`docs/CHANGES.md`、`docs/CODE_MAP.md`、`docs/status.md` 常规核对）；
  - GitHub Issue 卫生整理（核实并关闭已合并上线的陈旧 Issue，附 PR 证据）；
  - 经明确指派的低风险小任务：纯文案/样式小修、常规单元测试补齐、M1-1e 局部 JSDoc/注释整理（不改业务逻辑）。
- **严格不做**：
  - 不改权限、认证、资金（`46-fees.js`）、R2 文件删除、AI 隐私脱敏、D1 结构、`.github/workflows/`、`docs/recovery/` 与 `tests/standalone.test.mjs`；
  - 不打 `gate:accepted`、`gate:redteam-passed` 或 `approved` 标签；不触发生产部署，不碰 `fantasme-academic`。
- **分支与提交**：走 `gemini-ops/*` 分支提 PR；仅文档/测试类打 `risk:low` 标签，改前检查 `git status`，提交前跑 `npm test`。
- **评论规范**：所有 Issue/PR 评论加 `[Gemini-Ops]` 前缀，不得写以 `/deploy` 开头的行，不响应其他 AI 前缀评论。
- **开工**：主人说「开工」或「做 issue #N」时，先读上述文件，查看指派给 `role:gemini-ops` 的 issue 后开始。
