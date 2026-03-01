# VS Code 1.109 (2026年1月) - GitHub Copilot 更新汇总

> 发布日期：2026年2月4日

---

## 📊 Chat UX 聊天界面

### 1. Anthropic 模型显示思考过程 (Thinking Tokens)

**功能说明**：
Anthropic 的 Claude 模型现在支持显示思考 tokens，让你能够看到模型的推理过程。支持详细或紧凑的思考风格，思考过程与工具调用交替显示，失败的工具调用自动展开显示更多上下文，还有可滚动的思考内容和微光动画效果。

**如何开启**：
| 设置项 | 说明 |
|--------|------|
| `chat.thinking.style` | 选择详细或紧凑的思考风格 |
| `chat.agent.thinking.collapsedTools` | 控制工具折叠显示 |
| `chat.agent.thinking.terminalTools` | 终端工具思考显示 |
| `chat.tools.autoExpandFailures` | 失败时自动展开 |

---

### 2. Mermaid 图表渲染

**功能说明**：
聊天响应现在可以使用 `renderMermaidDiagram` 工具渲染交互式 Mermaid 图表，支持流程图、序列图等可视化。可以缩放和平移图表、在编辑器中全屏查看、右键复制图表源码。

**如何开启**：
- 默认启用，无需额外设置
- 使用方式：按住 Alt/Option + 鼠标滚轮缩放，按住 Alt/Option 拖动平移

---

### 3. Ask Questions 工具 (实验性)

**功能说明**：
代理现在可以使用 `askQuestions` 工具主动询问澄清问题，而不是做出假设。支持单选/多选选项、自由文本输入，推荐答案会高亮显示以便快速决策。

**如何开启**：
```json
{
  "chat.askQuestions.enabled": true
}
```

---

### 4. Plan 代理增强

**功能说明**：
内置的 Plan 代理改进为 4 阶段迭代工作流：
1. **Discovery** - 自主探索代码库，搜索相关文件
2. **Alignment** - 暂停询问澄清问题，及早发现歧义
3. **Design** - 起草详细实现计划，包含步骤、文件位置和代码片段
4. **Refinement** - 添加验证标准并记录决策

**如何开启**：
- 默认启用
- 在聊天中输入 `/plan` 后跟任务描述即可使用

---

### 5. 上下文窗口详情

**功能说明**：
聊天输入区域新增上下文窗口指示器，悬停可查看按类别分类的 token 使用情况细分。

**如何开启**：
- 默认启用，无需额外设置

---

### 6. 内联聊天 UX 改版 (预览)

**功能说明**：
内联聊天体验改版，选择文本时更容易触发内联聊天，采用更轻量和易用的上下文渲染方式。

**如何开启**：
```json
{
  "inlineChat.affordance": true,
  "inlineChat.renderMode": "新模式值"
}
```

---

### 7. 模型选择器显示模型描述

**功能说明**：
在模型选择器中悬停或键盘聚焦模型时，可以一览其详细信息。

**如何开启**：
- 默认启用，无需额外设置

---

### 8. 终端命令输出增强

**功能说明**：
- 内联 Python/Node/Ruby 代码语法高亮
- 显示命令工作目录
- 显示命令意图描述
- 命令耗时时输出自动流式展开
- 嵌入式终端完全交互，可直接输入
- 一键删除所有隐藏终端

**如何开启**：
- 默认启用，无需额外设置

---

## 🔄 Agent Session Management 代理会话管理

### 9. 代理类型切换和委托

**功能说明**：
新增会话类型选择器，可以选择本地、后台或云端代理，也可以将进行中的会话移交给不同类型的代理（例如本地规划后交给云端实现）。

**如何开启**：
- 默认启用
- 新命令：`workbench.action.chat.newLocalChat` 可绑定快捷键

---

### 10. Agent Sessions 视图改进

**功能说明**：
Agent Sessions 视图增强：可调整会话列表大小、支持多选批量操作、改进的堆叠视图和筛选功能。

**如何开启**：
- 默认启用，无需额外设置

---

### 11. 代理状态指示器

**功能说明**：
在 VS Code 命令中心显示代理状态指示器，显示进行中、未读、需要注意的会话。点击可快速打开和筛选会话列表。

**如何开启**：
```json
{
  "chat.agentsControl.enabled": true,
  "chat.agentsControl.clickBehavior": "cycle"
}
```

---

### 12. 子代理 (Subagents) 并行执行

**功能说明**：
子代理现在支持并行运行，可显著加速可拆分的独立任务。每个子代理有独立的上下文窗口，不占用主代理上下文。可展开查看子代理的详细执行过程、初始提示和返回结果。

**如何开启**：
```json
{
  "chat.customAgentInSubagent.enabled": true
}
```

---

### 13. 搜索子代理 (实验性)

**功能说明**：
专用搜索子代理在隔离的代理循环中运行，可以迭代优化搜索、尝试多种查询、探索工作区的不同部分，不占用主代理的上下文窗口。

**如何开启**：
```json
{
  "github.copilot.chat.searchSubagent.enabled": true
}
```

---

### 14. 云端代理配置增强

**功能说明**：
启动云端代理会话时有更多配置选项：选择不同模型、使用自定义代理、选择合作伙伴代理、多根工作区支持。Checkout 选项现在始终显示，会自动安装 GitHub PR 扩展。

**如何开启**：
- 默认启用，无需额外设置

---

### 15. 后台代理增强

**功能说明**：
后台代理新增功能：支持自定义代理、支持附加图片作为上下文、多根工作区支持、每轮结束后自动提交更改到 Git worktree。

**如何开启**：
- 默认启用，无需额外设置

---

### 16. Agent Sessions 欢迎页面 (实验性)

**功能说明**：
新的欢迎页面将代理会话放在最前面，适合同时运行多个代理时跟踪最近的会话。

**如何开启**：
```json
{
  "workbench.startupEditor": "agentSessionsWelcomePage"
}
```

---

## ⚙️ Agent Customization 代理自定义

### 17. `/init` 命令初始化 AI 工作区

**功能说明**：
使用 `/init` 斜杠命令自动生成或更新工作区指令。代理会发现现有 AI 约定（如 `copilot-instructions.md` 或 `AGENTS.md`）、分析项目结构和编码模式，生成适合项目的综合工作区指令。

**如何开启**：
- 默认启用
- 在聊天中输入 `/init` 即可使用

---

### 18. Agent Skills 正式发布 (GA)

**功能说明**：
Agent Skills 现已正式发布并默认启用。技能提供专业能力、领域知识和精细工作流。可通过 `Chat: Configure Skills` 命令查看所有可用技能，或 `Chat: New Skill File` 创建新技能。

**如何开启**：
```json
{
  "chat.useAgentSkills": true,
  "chat.agentSkillsLocations": {
    ".github/skills": true,
    ".claude/skills": true,
    "~/.copilot/skills": true
  }
}
```

扩展作者可在 `package.json` 中注册：
```json
{
  "contributes": {
    "chatSkills": [
      { "path": "./skills/my-skill" }
    ]
  }
}
```

---

### 19. 组织级自定义指令

**功能说明**：
VS Code 现在支持组织级别的 Copilot 自定义指令，如果你的 GitHub 组织配置了自定义指令，它们会自动应用于聊天会话，确保团队间的一致性。

**如何开启**：
```json
{
  "github.copilot.chat.organizationInstructions.enabled": true
}
```
> 默认启用，设为 `false` 可禁用

---

### 20. 自定义代理文件位置

**功能说明**：
可配置 VS Code 查找自定义代理定义 (`.agent.md`) 的位置，方便在项目间组织和共享代理。

**如何开启**：
```json
{
  "chat.agentFilesLocations": {
    "~/.vscode/agents": true,
    "shared/team-agents": true
  }
}
```

---

### 21. 控制自定义代理调用方式

**功能说明**：
自定义代理现在支持额外的 frontmatter 属性：
- `user-invokable`: 控制是否在聊天下拉菜单中显示
- `disable-model-invocation`: 防止被其他代理作为子代理调用
- `agents`: 限制当前代理可调用的子代理列表

**如何开启**：
```json
{
  "chat.customAgentInSubagent.enabled": true
}
```

在 `.agent.md` 文件中配置：
```markdown
---
name: my-internal-agent
user-invokable: false
---
```

或限制子代理：
```markdown
---
name: Foo
tools: ['agent']
agents: ['Modify', 'Search']
---
```

---

### 22. 自定义代理多模型支持

**功能说明**：
自定义代理可在 frontmatter 中指定多个模型，第一个可用模型将被使用，提供回退选项。

**如何开启**：
在 `.agent.md` 文件中配置：
```markdown
---
name: my-agent
model: ['Claude Sonnet 4.5 (copilot)', 'GPT-5 (copilot)']
---
```

---

### 23. 聊天自定义诊断

**功能说明**：
新增诊断视图，显示所有已加载的自定义代理、提示文件、指令文件和技能，包括加载状态和错误信息。

**如何开启**：
- 右键点击 Chat 视图，选择 **Diagnostics**

---

### 24. 语言模型编辑器增强

**功能说明**：
- 同一提供商可创建多个配置（如个人和工作 API key）
- Azure 模型配置支持
- 模型配置存储在 `chatLanguageModels.json` 文件中
- 支持键盘操作、上下文菜单、批量操作

**如何开启**：
- 运行命令打开语言模型编辑器
- 点击右上角文件图标打开配置文件

---

### 25. 语言模型配置选项

**功能说明**：
- 可为 Plan 代理的实现步骤配置默认模型
- 可为内联聊天配置默认模型
- Agent handoff 可指定模型参数

**如何开启**：
```json
{
  "github.copilot.chat.implementAgent.model": "GPT-5 (copilot)",
  "inlineChat.defaultModel": "Claude Sonnet 4.5 (copilot)"
}
```

---

### 26. Agent 自定义技能 (实验性)

**功能说明**：
新技能教代理如何帮助你自定义 AI 编码体验，当你询问如何创建自定义代理、指令、提示或技能时，代理会自动加载此技能提供准确指导。

**如何开启**：
```json
{
  "chat.agentCustomizationSkill.enabled": true
}
```

---

## 🔌 Agent Extensibility 代理扩展性

### 27. 代理编排 (Agent Orchestration)

**功能说明**：
支持多个专业代理协作完成复杂工作流：
- **上下文效率**：每个子代理独立上下文窗口
- **专业化**：不同代理可用不同模型
- **并行执行**：独立任务可并行运行

社区示例：
- [Copilot Orchestra](https://github.com/ShepAlderson/copilot-orchestra)
- [GitHub Copilot Atlas](https://github.com/bigguy345/Github-Copilot-Atlas)

**如何开启**：
- 使用自定义代理、子代理和控制属性搭建编排流程

---

### 28. Claude Agent 支持 (预览)

**功能说明**：
可使用 GitHub Copilot 订阅中的 Claude 模型将任务委托给 Claude Agent SDK。使用 Anthropic 官方的 Claude Agent harness，与其他 Claude Agent 实现共享相同的提示、工具和架构。

**如何开启**：
- 在会话类型选择器中选择 **Claude Agent**（与 Local、Background、Cloud 并列）

---

### 29. Anthropic 模型增强

**功能说明**：
- **Messages API 交叉思考**：Claude 可在工具调用之间进行推理
- **Tool Search Tool**：帮助 Claude 从大量工具中发现和选择最相关的工具
- **Context Editing (实验性)**：清理之前回合的工具结果和思考 tokens，更高效地管理长对话

**如何开启**：
```json
{
  "github.copilot.chat.anthropic.thinking.budgetTokens": 1024,
  "github.copilot.chat.anthropic.toolSearchTool.enabled": true,
  "github.copilot.chat.anthropic.contextEditing.enabled": true
}
```
> 将 `thinking.budgetTokens` 设为 `0` 可完全禁用扩展思考

---

### 30. MCP Apps 支持

**功能说明**：
VS Code 现在支持 MCP Apps，允许 MCP 服务器在客户端显示丰富的交互式 UI。Apps 在服务器返回时自动显示。

**如何开启**：
- 默认启用
- 参考资源：
  - [MCP Apps demo 仓库](https://github.com/digitarald/mcp-apps-playground)
  - [MCP Apps SDK 和示例](https://github.com/modelcontextprotocol/ext-apps/)
  - [VS Code MCP 文档](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)

---

### 31. 自定义注册表 URL 支持

**功能说明**：
MCP 服务器 manifest 文件现在支持 `registryBaseUrl` 属性，允许从私有或替代包注册表（如内部 Azure DevOps feeds 或自定义 PyPI 仓库）部署 MCP 服务器。

**如何开启**：
- 在 MCP 服务器 manifest 文件中添加 `registryBaseUrl` 属性

---

## 🚀 Agent Optimizations 代理优化

### 32. Copilot Memory (预览)

**功能说明**：
如果你发现自己反复向 AI 提供相同的上下文，现在可以使用 Copilot Memory 跨会话存储和召回重要信息。代理可以直接访问和更新 Copilot Memory，自动识别应保存的信息并在需要时检索相关记忆。

**如何开启**：
```json
{
  "github.copilot.chat.copilotMemory.enabled": true
}
```

管理记忆：访问 [GitHub Copilot 设置](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory)

---

### 33. 非 GitHub 工作区外部索引 (预览)

**功能说明**：
非 GitHub 托管的工作区现在也可以远程索引以支持快速代码搜索。使用 `#codebase` 时，VS Code 会构建代码库索引以实现快速语义搜索。首次请求可能需要几分钟，后续请求会使用缓存索引。

**如何开启**：
```json
{
  "github.copilot.chat.advanced.workspace.codeSearchExternalIngest.enabled": true
}
```

---

### 34. 读取工作区外文件

**功能说明**：
代理现在可以在获得你的许可后读取工作区外的文件和目录。VS Code 会提示你允许或拒绝请求，也可以允许整个会话的访问。

**如何开启**：
- 默认启用，会在需要时提示许可

---

### 35. 性能改进

**功能说明**：
- **长聊天**：长对话打开和滚动更流畅，持久化更可靠
- **并行依赖任务**：通过代理运行任务时，依赖任务并行处理而非顺序处理，显著提升构建速度

**如何开启**：
- 默认启用，无需额外设置

---

## 🔒 Agent Security and Trust 代理安全

### 36. 终端沙箱 (实验性)

**功能说明**：
限制代理执行的终端命令的文件系统和网络访问。启用后，命令默认只能读写当前工作目录，网络访问默认全部阻止，命令无需标准确认对话框即可运行。

**如何开启**：
```json
{
  "chat.tools.terminal.sandbox.enabled": true,
  "chat.tools.terminal.sandbox.linuxFileSystem": "配置值",
  "chat.tools.terminal.sandbox.macFileSystem": "配置值",
  "chat.tools.terminal.sandbox.network": "配置值"
}
```
> ⚠️ 目前仅支持 macOS 和 Linux

---

### 37. 终端工具生命周期改进

**功能说明**：
- 可手动将终端工具调用推到后台，让代理继续其他工作
- 新增必填 `timeout` 属性（0 表示无超时）
- 新增 `awaitTerminal` 工具等待后台终端完成
- 新增 `killTerminal` 工具终止后台终端

**如何开启**：
- 默认启用，无需额外设置

---

### 38. 终端自动审批

**功能说明**：
启用终端自动审批后，以下命令默认自动批准：
- `Set-Location`, `dir`, `od`, `xxd`
- `docker` 的所有安全子命令
- `npm`, `yarn`, `pnpm` 的所有安全子命令

**如何开启**：
```json
{
  "chat.tools.terminal.enableAutoApprove": true
}
```

---

## 🛠️ Engineering 工程

### 39. Copilot 扩展已弃用

**功能说明**：
GitHub Copilot 扩展已弃用，所有 AI 功能现在完全由 GitHub Copilot Chat 扩展提供。更新 VS Code 时，已弃用的 Copilot 扩展会自动卸载，Copilot Chat 扩展保留并提供完整体验。

**如何开启**：
- 无需操作，更新时自动处理

---

## ♿ Accessibility 可访问性

### 40. 可访问性改进

**功能说明**：
- 辅助视图现在实时动态流式传输聊天响应内容（包括思考内容）
- 内容更新时光标位置保持稳定
- 创建新聊天会话时播报 ARIA 提醒
- 工具调用在辅助视图中显示更完整的信息
- 新增 `Announce Cursor Position` 命令 (Ctrl/Cmd+Alt+Shift+G)

**如何开启**：
- 默认启用，无需额外设置

---

## 🏢 Enterprise 企业功能

### 41. 改进的 GitHub 组织策略执行

**功能说明**：
- 多账户登录时，策略根据首选 GitHub Copilot 账户正确应用
- 启动时网络暂时不可用也能正确执行组织策略

**如何开启**：
- 默认启用，无需额外设置

---

## 📚 相关资源

- [VS Code 更新页面](https://code.visualstudio.com/updates/v1_109)
- [Agent Sessions Day 直播 (2月19日)](https://youtube.com/live/tAezuMSJuFs)
- [Copilot 文档](https://code.visualstudio.com/docs/copilot)
- [自定义指令文档](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- [自定义代理文档](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [Agent Skills 文档](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [MCP 服务器文档](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)
