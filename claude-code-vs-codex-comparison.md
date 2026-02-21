# Claude Code vs OpenAI Codex 核心功能对比

> 基于 2026 年 2 月最新官方技术文档整理
>
> - Claude Code 文档：https://code.claude.com/docs
> - OpenAI Codex 文档：https://developers.openai.com/codex

---

## 一、运行平台与入口

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **终端 CLI** | ✅ | ✅ (Rust 编写，开源) |
| **VS Code 扩展** | ✅ | ✅ |
| **JetBrains 插件** | ✅ (IntelliJ, PyCharm, WebStorm 等) | ❌ |
| **桌面应用** | ✅ (Desktop App) | ✅ (`codex app` macOS) |
| **Web 浏览器** | ✅ | ✅ (ChatGPT 内置 Codex) |
| **云端异步任务** | ❌ | ✅ (Codex Cloud) |
| **Slack 集成** | ❌ | ✅ |
| **开源** | ❌ (闭源) | ✅ (CLI 开源) |

---

## 二、模型支持

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **多模型切换** | ✅ (`/model` 命令切换) | ✅ (`/model` 或 `--model` 切换) |
| **模型别名** | ✅ `sonnet` / `opus` / `haiku` / `opusplan` | ✅ `gpt-5-codex` / `gpt-5-codex-mini` / `gpt-5.3-codex-spark` |
| **扩展上下文窗口** | ✅ `[1m]` 后缀，支持 100 万 token | ❌ (通过 `model_context_window` 配置) |
| **混合模型模式** | ✅ `opusplan` (Opus 规划 + Sonnet 执行) | ❌ |
| **本地/开源模型** | ❌ | ✅ (`--oss` 支持 Ollama / LM Studio) |
| **自定义模型 Provider** | ✅ (Vertex AI / AWS Bedrock) | ✅ (自定义 `model_providers` TOML 配置) |
| **图片输入** | ✅ | ✅ (`--image` 参数) |

---

## 三、内建工具

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **Shell 命令执行** | ✅ (Bash 工具) | ✅ (Shell 执行) |
| **文件读取** | ✅ (Read 工具) | ✅ |
| **文件编写/编辑** | ✅ (Write / Edit 工具) | ✅ |
| **文件搜索 (Glob)** | ✅ (Glob 工具) | ✅ |
| **文本搜索 (Grep)** | ✅ (Grep 工具) | ✅ |
| **Web 搜索** | ✅ (WebSearch 工具) | ✅ (`--search` 启用实时搜索) |
| **网页抓取** | ✅ (WebFetch 工具) | ❌ (仅搜索摘要) |
| **Git 内建操作** | ✅ (通过 Bash) | ✅ (内建 Git 工具：diff/stage/revert/commit) |
| **模糊文件搜索** | ❌ | ✅ (Fuzzy File Search) |
| **Plan 工具** | ❌ (通过 `opusplan` 模式) | ✅ (`include-plan-tool` 参数) |

---

## 四、安全与沙箱

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **OS 级沙箱** | ✅ (macOS seatbelt / Linux) | ✅ (macOS seatbelt / Linux Landlock + Bubblewrap) |
| **文件系统隔离** | ✅ (仅当前目录及子目录可写) | ✅ (`read-only` / `workspace-write` / `danger-full-access`) |
| **网络隔离** | ✅ | ✅ (`network_access` 可配置) |
| **审批策略** | ✅ (权限提示 / allowlist) | ✅ (`untrusted` / `on-request` / `never`) |
| **权限 deny list** | ✅ (server-managed settings JSON) | ❌ |
| **绕过模式** | ✅ (`--dangerously-skip-permissions`) | ✅ (`--yolo`) |
| **WSL 支持** | ❌ | ✅ (Windows 通过 WSL 运行) |

---

## 五、记忆与持久化

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **自动记忆** | ✅ (Auto Memory，自动保存模式/偏好) | ❌ |
| **项目指令文件** | ✅ (`CLAUDE.md` + `.claude/rules/`) | ✅ (`AGENTS.md`，分层覆盖) |
| **全局指令文件** | ✅ (`~/.claude/CLAUDE.md`) | ✅ (`~/.codex/AGENTS.md`) |
| **子代理记忆** | ✅ (`memory: user\|project\|local`) | ❌ |
| **会话恢复** | ✅ (`/resume`) | ✅ (`codex resume` / `thread/resume`) |
| **会话分支** | ❌ | ✅ (`thread/fork`) |
| **会话回滚** | ❌ | ✅ (`thread/rollback`) |
| **配置文件** | ✅ (`settings.json`) | ✅ (`config.toml` + Profiles) |
| **上下文自动压缩** | ✅ (自动 compaction) | ✅ (`model_auto_compact_token_limit`) |

---

## 六、Agent 扩展能力

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **Skills** | ✅ (Markdown 文件 + frontmatter) | ✅ (`SKILL.md` + `agents/openai.yaml`) |
| **Skill 自动匹配** | ✅ (根据 description 自动选择) | ✅ (根据 description 自动选择) |
| **Skill 显式调用** | ✅ | ✅ (`$skill-name`) |
| **MCP 协议支持** | ✅ (原生支持) | ✅ (stdio + HTTP + OAuth) |
| **MCP 服务器管理 CLI** | ❌ (通过配置文件) | ✅ (`codex mcp add`) |
| **作为 MCP Server** | ❌ | ✅ (`codex mcp-server`) |
| **Hooks (工具级拦截)** | ✅ (PreToolUse / PostToolUse，支持 allow/deny/ask) | ❌ |
| **Hooks (事件通知)** | ✅ | ✅ (`notify` + 事件流) |
| **Hooks (Prompt 类型)** | ✅ (LLM 评估条件) | ❌ |
| **Subagent** | ✅ (Markdown 声明式定义) | ✅ (通过 Agents SDK 编程定义) |
| **Subagent 工具限制** | ✅ (`tools` / `disallowedTools`) | ✅ (Agents SDK `tools` 参数) |
| **Subagent 模型选择** | ✅ (`model: sonnet\|opus\|haiku`) | ✅ (Agents SDK `model` 参数) |
| **Subagent maxTurns** | ✅ | ❌ (通过 `Runner.run(max_turns=)`) |
| **Agent Team** | ✅ (原生内建，P2P 通信) | ⚠️ (实验性，需 `/experimental` 启用) |
| **Plugin 系统** | ✅ (`plugin.json` manifest) | ❌ |
| **Plugin 市场** | ✅ (Official Anthropic marketplace) | ❌ |
| **LSP 集成** | ✅ (通过 Plugin 配置 LSP Server) | ❌ |
| **Output Styles** | ✅ (可自定义输出样式) | ❌ |

---

## 七、多 Agent 协作

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **Subagent 委派** | ✅ (自动根据 description 委派) | ✅ (通过 handoff 机制) |
| **Agent Team (共享任务列表)** | ✅ | ❌ |
| **Agent Team (P2P 通信)** | ✅ (Mailbox 消息系统) | ❌ |
| **Agent Team (任务依赖管理)** | ✅ (自动解锁依赖任务) | ❌ (需代码中手动 gating) |
| **Multi-agent 并行** | ✅ (Subagent + Team) | ✅ (实验性 Multi-agents) |
| **用户直接与成员对话** | ✅ (`Shift+Up/Down`) | ❌ |
| **Handoff (代理间移交)** | ❌ (通过 Team 通信) | ✅ (Agents SDK `handoffs`) |
| **Agents SDK 编程框架** | ❌ | ✅ (Python SDK) |
| **自然语言创建团队** | ✅ | ✅ (实验性) |

---

## 八、CI/CD 与自动化

| 功能 | Claude Code | OpenAI Codex |
|------|:-----------:|:------------:|
| **Headless/非交互模式** | ✅ (`claude -p`) | ✅ (`codex exec`) |
| **GitHub Actions** | ✅ (`anthropics/claude-code-action@v1`) | ✅ (`openai/codex-action@v1`) |
| **PR 自动 Review** | ✅ | ✅ (`@codex review`) |
| **JSON 结构化输出** | ✅ (`--output-format json`) | ✅ (`--json` JSON Lines) |
| **CI 失败自动修复** | ✅ | ✅ |
| **GitHub Action SDK** | ❌ | ✅ (Codex SDK) |
| **配置 Profiles** | ❌ | ✅ (`[profiles.xxx]` in config.toml) |
| **Personality 个性化** | ❌ | ✅ (`none` / `friendly` / `pragmatic`) |

---

## 九、总结

| 维度 | Claude Code 优势 | OpenAI Codex 优势 |
|------|-----------------|-------------------|
| **IDE 覆盖** | JetBrains 全家桶支持 | Slack 集成 + 云端异步任务 |
| **Agent 扩展** | Plugin 生态 + 市场 + LSP + Hooks 深度拦截 | 作为 MCP Server 被调用 + Agents SDK 编程框架 |
| **多Agent 协作** | Agent Team 原生 P2P + 共享任务 + 任务依赖 | Agents SDK 灵活编程编排 + Handoff 机制 |
| **模型灵活性** | 100万 token 扩展上下文 + opusplan 混合模式 | 开源模型支持 (Ollama) + 更多模型选择 |
| **记忆** | Auto Memory 自动学习 + 子代理记忆 | 会话分支/回滚 |
| **开放性** | Plugin marketplace 生态 | CLI 开源 + Agents SDK |
