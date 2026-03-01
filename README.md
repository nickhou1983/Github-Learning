# GitHub Learning 资料库

汇总 GitHub Copilot、AI 代理技能与工作流安全等主题的演示文稿与示例资料，便于快速复用和更新。

## 仓库内容
- `project-overview-ppt`：项目概览演示，使用共享的 `copilot-cli-ppt/workspace/html2pptx.js` 将 HTML 模板转换为 PPTX。
- `agent-client-protocol-ppt`、`agent-skills-ppt`、`agent-skills-guide-ppt`、`agent-comparison-ppt`：AI 代理协议、技能体系与对比演示。
- `copilot-cli-ppt`、`copilot-memory-ppt`、`copilot-privacy-ppt`、`copilot-backend-scenarios-ppt`、`copilot-jan-2026-ppt`：Copilot CLI、记忆、隐私、后台场景和版本更新相关演示。
- `protected-branches-ppt`、`status-checks-ppt`、`github-copilot-QA-ppt`：GitHub 工作流安全、状态检查与 QA 资料。
- `model-comparison-ppt`、`coding-agent-comparison-ppt`、`claude-agent-comparison-ppt`、`claude-vs-codex-ppt`：模型与代理能力对比演示。
- `ai-coding-trend`、`skills-summary-ppt`：AI 编码趋势与技能盘点。
- `calendar-app`：简单前端示例应用。
- 根目录 `.md` 文档：文字版对比与更新记录（例如 `claude-code-vs-codex-agent-comparison.md`、`vscode-1.109-copilot-updates.md`）。

## 生成或更新演示文稿
1. 安装 Node.js（推荐 18+），进入目标目录，例如 `project-overview-ppt`。
2. 运行 `npm install`（如已存在 `node_modules` 可跳过）。
3. 执行 `npm run build`（若未定义则用 `node create-pptx.js`）生成 `.pptx` 文件；例如 `project-overview-ppt` 会输出 `github-learning-overview.pptx`。
4. 按需修改目录中的 HTML 模板或图片后重新运行构建；需要自定义转换逻辑时，可参考共享工具 `copilot-cli-ppt/workspace/html2pptx.js`。

## 相关文档
- `claude-code-vs-codex-agent-comparison.md`：Claude Code 与 OpenAI Codex 代理能力对比。
- `claude-code-vs-codex-comparison.md`：Claude 与 Codex 差异速览。
- `vscode-1.109-copilot-updates.md`：VS Code 1.109 中 Copilot 更新汇总。
