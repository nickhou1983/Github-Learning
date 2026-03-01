# Claude Code vs OpenAI Codex — Agent 能力精简对比

> 基于 2026 年 2 月最新官方技术文档

---

## Agent 核心能力对比

| 能力 | Claude Code | OpenAI Codex | 说明 |
|------|:-----------:|:------------:|------|
| **Skills（技能扩展）** | ✅ | ✅ | 均通过 Markdown 文件 + 描述自动匹配 |
| **MCP 协议** | ✅ | ✅ | Codex 额外支持 HTTP/OAuth；可作为 MCP Server |
| **Hooks（工具级拦截）** | ✅ | ❌ | Claude 支持 PreToolUse/PostToolUse，可 allow/deny/ask |
| **Hooks（事件通知）** | ✅ | ✅ | Codex 通过 `notify` + 事件流 |
| **Plugin 系统 & 市场** | ✅ | ❌ | Claude 有 plugin.json + 官方 marketplace |
| **LSP 集成** | ✅ | ❌ | Claude 可通过 Plugin 配置 LSP Server |
| **Subagent** | ✅ 声明式 | ✅ 编程式 | Claude 用 Markdown 定义；Codex 用 Agents SDK 代码定义 |
| **Agent Team（P2P 协作）** | ✅ 原生 | ⚠️ 实验性 | Claude 内建 Mailbox 通信 + 共享任务列表 + 依赖管理 |
| **Handoff（代理间移交）** | ❌ | ✅ | Codex Agents SDK 的 handoffs 机制 |
| **Agents SDK 编程框架** | ❌ | ✅ | Codex 提供 Python SDK 可编程编排多代理 |

---

## 记忆与上下文

| 能力 | Claude Code | OpenAI Codex | 说明 |
|------|:-----------:|:------------:|------|
| **Auto Memory** | ✅ | ❌ | Claude 自动保存偏好和模式 |
| **项目指令文件** | ✅ `CLAUDE.md` | ✅ `AGENTS.md` | 均支持分层覆盖 |
| **子代理记忆** | ✅ | ❌ | Claude 支持 user/project/local 三级 |
| **会话分支 / 回滚** | ❌ | ✅ | Codex 支持 fork + rollback |
| **上下文自动压缩** | ✅ | ✅ | 均支持 |

---

## CI/CD 自动化

| 能力 | Claude Code | OpenAI Codex | 说明 |
|------|:-----------:|:------------:|------|
| **Headless 模式** | ✅ `claude -p` | ✅ `codex exec` | 均可用于脚本 |
| **GitHub Actions** | ✅ | ✅ | 均有官方 Action |
| **PR 自动 Review** | ✅ | ✅ | Codex 通过 `@codex review` |
| **JSON 结构化输出** | ✅ | ✅ | Codex 输出 JSON Lines |

---

## 一句话总结

| 维度 | Claude Code | OpenAI Codex |
|------|------------|-------------|
| **Agent 扩展** | Plugin 生态 + Hooks 深度拦截 + LSP | Agents SDK 编程框架 + 可作 MCP Server |
| **多 Agent 协作** | 原生 Team P2P + 共享任务 + 依赖管理 | SDK 编程编排 + Handoff 移交 |
| **记忆** | Auto Memory + 子代理记忆 | 会话分支 / 回滚 |
| **设计哲学** | **声明式配置驱动** | **编程式 SDK 驱动** |
