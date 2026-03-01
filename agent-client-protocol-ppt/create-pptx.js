const PptxGenJS = require('pptxgenjs');

function createPPTX() {
    console.log('🚀 开始生成 Agent Client Protocol PPT...\n');
    
    const pptx = new PptxGenJS();
    
    // 设置 PPT 属性
    pptx.author = 'GitHub Copilot';
    pptx.title = 'Agent Client Protocol (ACP) 介绍';
    pptx.subject = '代码编辑器与 AI 编程智能体的标准化通信协议';
    
    // 设置幻灯片尺寸 (16:9)
    pptx.defineLayout({ name: 'CUSTOM', width: 10, height: 5.625 });
    pptx.layout = 'CUSTOM';
    
    // 定义主题颜色
    const colors = {
        bgDark: '1a1a2e',
        bgMid: '16213e',
        primary: '00d4ff',
        secondary: '7c3aed',
        accent: 'ffa500',
        success: '22c55e',
        danger: 'ff6b6b',
        textLight: 'ffffff',
        textMuted: 'b0b0b0'
    };

    // ===== Slide 1: 封面 =====
    console.log('📸 正在处理: 封面 - Agent Client Protocol');
    let slide1 = pptx.addSlide();
    slide1.background = { color: colors.bgDark };
    
    slide1.addText('🔗', { x: 4.2, y: 1.2, w: 1.6, h: 0.8, fontSize: 48, align: 'center' });
    slide1.addText('Agent Client Protocol', {
        x: 0.5, y: 1.8, w: 9, h: 0.8,
        fontSize: 44, bold: true, color: colors.primary, align: 'center'
    });
    slide1.addText('代码编辑器与 AI 编程智能体的标准化通信协议', {
        x: 0.5, y: 2.6, w: 9, h: 0.5,
        fontSize: 20, color: colors.textLight, align: 'center'
    });
    slide1.addText('ACP 是一种开放标准协议，用于规范代码编辑器/IDE 与 AI 编程智能体之间的通信，\n类似于语言服务器协议 (LSP) 对语言服务器集成的标准化作用', {
        x: 1, y: 3.3, w: 8, h: 0.8,
        fontSize: 14, color: colors.textMuted, align: 'center', valign: 'middle'
    });
    
    // 标签
    const badges = ['🌐 JSON-RPC 2.0', '🔄 双向通信', '🛠️ MCP 兼容', '📦 开放标准'];
    badges.forEach((badge, i) => {
        slide1.addText(badge, {
            x: 1.2 + i * 2, y: 4.5, w: 1.8, h: 0.35,
            fontSize: 11, color: colors.textLight, align: 'center',
            fill: { color: '2a2a4e' }, line: { color: '404080', width: 0.5 }
        });
    });

    // ===== Slide 2: 为什么需要 ACP =====
    console.log('📸 正在处理: 为什么需要 ACP？');
    let slide2 = pptx.addSlide();
    slide2.background = { color: colors.bgDark };
    
    slide2.addText('🤔 为什么需要 ACP？', {
        x: 0.5, y: 0.3, w: 9, h: 0.6,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // 问题区域
    slide2.addShape(pptx.ShapeType.roundRect, {
        x: 0.3, y: 1, w: 4.5, h: 3.8,
        fill: { color: '3d1f1f' }, line: { color: colors.danger, width: 1 }
    });
    slide2.addText('❌ 当前问题', { x: 0.5, y: 1.1, w: 4, h: 0.4, fontSize: 18, bold: true, color: colors.danger });
    
    const problems = [
        ['🔧', '集成开销巨大', '每个新的智能体-编辑器组合都需要定制开发'],
        ['🚫', '兼容性有限', '智能体只能与部分可用的编辑器配合工作'],
        ['🔒', '开发者被锁定', '选择智能体往往意味着只能使用特定的界面']
    ];
    problems.forEach((p, i) => {
        slide2.addText(`${p[0]} ${p[1]}`, { x: 0.5, y: 1.6 + i * 0.85, w: 4, h: 0.3, fontSize: 13, bold: true, color: colors.textLight });
        slide2.addText(p[2], { x: 0.5, y: 1.9 + i * 0.85, w: 4, h: 0.3, fontSize: 11, color: colors.textMuted });
    });
    
    // 解决方案区域
    slide2.addShape(pptx.ShapeType.roundRect, {
        x: 5.2, y: 1, w: 4.5, h: 3.8,
        fill: { color: '1f3d3d' }, line: { color: colors.primary, width: 1 }
    });
    slide2.addText('✅ ACP 解决方案', { x: 5.4, y: 1.1, w: 4, h: 0.4, fontSize: 18, bold: true, color: colors.primary });
    
    const solutions = [
        ['🌐', '统一标准协议', '类似 LSP 对语言服务器的标准化作用'],
        ['🔄', '互操作性', '实现 ACP 的智能体可与任何兼容编辑器配合'],
        ['🚀', '独立创新', '双方可以独立创新，开发者自由选择最佳工具']
    ];
    solutions.forEach((s, i) => {
        slide2.addText(`${s[0]} ${s[1]}`, { x: 5.4, y: 1.6 + i * 0.85, w: 4, h: 0.3, fontSize: 13, bold: true, color: colors.textLight });
        slide2.addText(s[2], { x: 5.4, y: 1.9 + i * 0.85, w: 4, h: 0.3, fontSize: 11, color: colors.textMuted });
    });
    
    slide2.addText('💡 ACP 让代码编辑器和 AI 智能体实现解耦，推动整个生态系统的发展', {
        x: 0.5, y: 5, w: 9, h: 0.4,
        fontSize: 13, color: colors.textLight, align: 'center',
        fill: { color: '2a2a4e' }
    });

    // ===== Slide 3: 核心架构 =====
    console.log('📸 正在处理: ACP 核心架构');
    let slide3 = pptx.addSlide();
    slide3.background = { color: colors.bgDark };
    
    slide3.addText('🏗️ ACP 核心架构', {
        x: 0.5, y: 0.3, w: 9, h: 0.6,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // Client 框
    slide3.addShape(pptx.ShapeType.roundRect, {
        x: 0.3, y: 1.2, w: 2.5, h: 2.8,
        fill: { color: '1a3a4a' }, line: { color: colors.primary, width: 1 }
    });
    slide3.addText('💻\nClient 客户端', { x: 0.4, y: 1.3, w: 2.3, h: 0.8, fontSize: 14, bold: true, color: colors.primary, align: 'center' });
    slide3.addText('• 代码编辑器 / IDE\n• 提供文件系统访问\n• 提供终端执行能力\n• 用户界面交互\n• 权限控制与确认', {
        x: 0.4, y: 2.1, w: 2.3, h: 1.8, fontSize: 10, color: colors.textMuted
    });
    
    // ACP 连接
    slide3.addText('⟷  ACP (JSON-RPC)  ⟷', { x: 2.9, y: 2.3, w: 1.5, h: 0.4, fontSize: 10, color: colors.primary, align: 'center' });
    slide3.addText('stdio / HTTP', { x: 2.9, y: 2.6, w: 1.5, h: 0.3, fontSize: 9, color: colors.textMuted, align: 'center' });
    
    // Agent 框
    slide3.addShape(pptx.ShapeType.roundRect, {
        x: 4.5, y: 1.2, w: 2.5, h: 2.8,
        fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 }
    });
    slide3.addText('🤖\nAgent 智能体', { x: 4.6, y: 1.3, w: 2.3, h: 0.8, fontSize: 14, bold: true, color: 'a78bfa', align: 'center' });
    slide3.addText('• AI 编程智能体\n• 调用语言模型 (LLM)\n• 自主代码修改\n• 工具调用执行\n• 会话状态管理', {
        x: 4.6, y: 2.1, w: 2.3, h: 1.8, fontSize: 10, color: colors.textMuted
    });
    
    // MCP 连接
    slide3.addText('⟷  MCP Protocol  ⟷', { x: 7.1, y: 2.3, w: 1.3, h: 0.4, fontSize: 10, color: colors.accent, align: 'center' });
    slide3.addText('stdio / HTTP', { x: 7.1, y: 2.6, w: 1.3, h: 0.3, fontSize: 9, color: colors.textMuted, align: 'center' });
    
    // MCP 框
    slide3.addShape(pptx.ShapeType.roundRect, {
        x: 8.5, y: 1.2, w: 1.3, h: 2.8,
        fill: { color: '3d3020' }, line: { color: colors.accent, width: 1 }
    });
    slide3.addText('🔌\nMCP\nServers', { x: 8.55, y: 1.6, w: 1.2, h: 1, fontSize: 12, bold: true, color: colors.accent, align: 'center' });
    slide3.addText('• 外部工具\n• 数据库\n• API 集成', {
        x: 8.55, y: 2.6, w: 1.2, h: 1.2, fontSize: 9, color: colors.textMuted, align: 'center'
    });
    
    // 设计原则
    const principles = ['🔧 MCP 友好 - 复用 MCP 类型', '🎨 UX 优先 - 专注用户体验', '🔐 可信赖 - 权限控制机制'];
    principles.forEach((p, i) => {
        slide3.addText(p, {
            x: 0.5 + i * 3.2, y: 4.3, w: 3, h: 0.35,
            fontSize: 11, color: colors.textLight, align: 'center',
            fill: { color: '2a2a4e' }
        });
    });

    // ===== Slide 4: 通信流程 =====
    console.log('📸 正在处理: ACP 通信流程');
    let slide4 = pptx.addSlide();
    slide4.background = { color: colors.bgDark };
    
    slide4.addText('🔄 ACP 通信流程', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // Phase 1
    slide4.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 3, h: 4.3, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide4.addText('① 初始化阶段', { x: 0.4, y: 0.95, w: 2.8, h: 0.35, fontSize: 15, bold: true, color: colors.textLight });
    
    const phase1 = [
        { method: 'initialize', desc: 'Client 发送协议版本和支持的能力', icon: '💻' },
        { method: 'initialize response', desc: 'Agent 返回支持的能力和认证方式', icon: '🤖' },
        { method: 'authenticate', desc: '可选：进行身份认证', icon: '🔐' },
        { method: 'session/new', desc: '创建新会话，配置工作目录', icon: '📂' }
    ];
    phase1.forEach((p, i) => {
        slide4.addText(`${p.icon} ${p.method}`, { x: 0.4, y: 1.4 + i * 0.75, w: 2.8, h: 0.25, fontSize: 10, bold: true, color: colors.primary });
        slide4.addText(p.desc, { x: 0.4, y: 1.65 + i * 0.75, w: 2.8, h: 0.35, fontSize: 9, color: colors.textMuted });
    });
    
    // Phase 2
    slide4.addShape(pptx.ShapeType.roundRect, { x: 3.5, y: 0.9, w: 3, h: 4.3, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide4.addText('② Prompt 轮次', { x: 3.6, y: 0.95, w: 2.8, h: 0.35, fontSize: 15, bold: true, color: colors.textLight });
    
    const phase2 = [
        { method: 'session/prompt', desc: '用户发送消息（文本、图片等）', icon: '💬' },
        { method: 'session/update', desc: 'Agent 返回计划、消息、工具调用', icon: '🧠' },
        { method: 'request_permission', desc: 'Agent 请求工具执行权限', icon: '⚡' },
        { method: 'tool_call_update', desc: '执行工具并报告状态和结果', icon: '✅' }
    ];
    phase2.forEach((p, i) => {
        slide4.addText(`${p.icon} ${p.method}`, { x: 3.6, y: 1.4 + i * 0.75, w: 2.8, h: 0.25, fontSize: 10, bold: true, color: colors.secondary });
        slide4.addText(p.desc, { x: 3.6, y: 1.65 + i * 0.75, w: 2.8, h: 0.35, fontSize: 9, color: colors.textMuted });
    });
    
    // Phase 3
    slide4.addShape(pptx.ShapeType.roundRect, { x: 6.7, y: 0.9, w: 3, h: 4.3, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide4.addText('③ Client 能力', { x: 6.8, y: 0.95, w: 2.8, h: 0.35, fontSize: 15, bold: true, color: colors.textLight });
    
    const phase3 = [
        { method: 'fs/read_text_file', desc: 'Agent 读取客户端文件内容', icon: '📄' },
        { method: 'fs/write_text_file', desc: 'Agent 写入文件到客户端', icon: '✏️' },
        { method: 'terminal/*', desc: 'Agent 执行终端命令', icon: '🖥️' },
        { method: 'session/cancel', desc: '用户可随时取消当前操作', icon: '🛑' }
    ];
    phase3.forEach((p, i) => {
        slide4.addText(`${p.icon} ${p.method}`, { x: 6.8, y: 1.4 + i * 0.75, w: 2.8, h: 0.25, fontSize: 10, bold: true, color: colors.accent });
        slide4.addText(p.desc, { x: 6.8, y: 1.65 + i * 0.75, w: 2.8, h: 0.35, fontSize: 9, color: colors.textMuted });
    });

    // ===== Slide 5: 能力协商 =====
    console.log('📸 正在处理: 能力协商机制');
    let slide5 = pptx.addSlide();
    slide5.background = { color: colors.bgDark };
    
    slide5.addText('⚙️ 能力协商机制', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // Client Capabilities
    slide5.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 4.5, h: 4.3, fill: { color: '1a3a4a' }, line: { color: colors.primary, width: 1 } });
    slide5.addText('💻 Client Capabilities', { x: 0.5, y: 1, w: 4, h: 0.4, fontSize: 18, bold: true, color: colors.primary });
    
    slide5.addText('📁 文件系统', { x: 0.5, y: 1.5, w: 4, h: 0.3, fontSize: 12, bold: true, color: colors.textMuted });
    slide5.addText('✅ readTextFile - 读取文本文件\n✅ writeTextFile - 写入文本文件', { x: 0.5, y: 1.8, w: 4, h: 0.6, fontSize: 11, color: colors.textLight });
    
    slide5.addText('🖥️ 终端', { x: 0.5, y: 2.5, w: 4, h: 0.3, fontSize: 12, bold: true, color: colors.textMuted });
    slide5.addText('✅ terminal - 执行 Shell 命令', { x: 0.5, y: 2.8, w: 4, h: 0.3, fontSize: 11, color: colors.textLight });
    
    slide5.addText('"clientCapabilities": {\n  "fs": {\n    "readTextFile": true,\n    "writeTextFile": true\n  },\n  "terminal": true\n}', {
        x: 0.5, y: 3.3, w: 4, h: 1.6, fontSize: 10, fontFace: 'Courier New', color: colors.primary,
        fill: { color: '0a0a1a' }
    });
    
    // Agent Capabilities
    slide5.addShape(pptx.ShapeType.roundRect, { x: 5.2, y: 0.9, w: 4.5, h: 4.3, fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 } });
    slide5.addText('🤖 Agent Capabilities', { x: 5.4, y: 1, w: 4, h: 0.4, fontSize: 18, bold: true, color: 'a78bfa' });
    
    slide5.addText('💬 Prompt 能力', { x: 5.4, y: 1.5, w: 4, h: 0.3, fontSize: 12, bold: true, color: colors.textMuted });
    slide5.addText('🖼️ image - 支持图片输入\n🔊 audio - 支持音频输入\n📎 embeddedContext - 支持嵌入式上下文', { x: 5.4, y: 1.8, w: 4, h: 0.8, fontSize: 11, color: colors.textLight });
    
    slide5.addText('🔌 MCP 能力', { x: 5.4, y: 2.7, w: 4, h: 0.3, fontSize: 12, bold: true, color: colors.textMuted });
    slide5.addText('🌐 http - HTTP 传输\n📡 sse - Server-Sent Events', { x: 5.4, y: 3, w: 4, h: 0.5, fontSize: 11, color: colors.textLight });
    
    slide5.addText('"agentCapabilities": {\n  "loadSession": true,\n  "promptCapabilities": {\n    "image": true\n  }\n}', {
        x: 5.4, y: 3.6, w: 4, h: 1.4, fontSize: 10, fontFace: 'Courier New', color: 'a78bfa',
        fill: { color: '0a0a1a' }
    });

    // ===== Slide 6: 工具调用与权限 =====
    console.log('📸 正在处理: 工具调用与权限控制');
    let slide6 = pptx.addSlide();
    slide6.background = { color: colors.bgDark };
    
    slide6.addText('🛠️ 工具调用与权限控制', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // 工具调用流程
    slide6.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 5.5, h: 4.3, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide6.addText('📋 工具调用流程', { x: 0.5, y: 1, w: 5, h: 0.4, fontSize: 16, bold: true, color: colors.primary });
    
    const toolFlow = [
        { num: '1', label: 'Agent 报告工具调用', desc: 'LLM 请求执行工具，Agent 通知 Client', method: 'tool_call' },
        { num: '2', label: '请求执行权限 (可选)', desc: 'Agent 向用户请求执行敏感操作的权限', method: 'request_permission' },
        { num: '3', label: '用户授权响应', desc: '用户决定是否允许执行该操作', method: 'granted/denied' },
        { num: '4', label: '执行并报告进度', desc: 'Agent 执行工具并实时报告状态', method: 'tool_call_update' },
        { num: '5', label: '返回结果', desc: '工具执行完成，结果发送回 LLM', method: 'succeeded/failed' }
    ];
    toolFlow.forEach((t, i) => {
        slide6.addText(t.num, { x: 0.5, y: 1.5 + i * 0.6, w: 0.3, h: 0.3, fontSize: 11, bold: true, color: colors.bgDark, fill: { color: colors.primary }, align: 'center' });
        slide6.addText(t.label, { x: 0.9, y: 1.5 + i * 0.6, w: 2.5, h: 0.25, fontSize: 11, bold: true, color: colors.textLight });
        slide6.addText(t.desc, { x: 0.9, y: 1.75 + i * 0.6, w: 4.5, h: 0.25, fontSize: 9, color: colors.textMuted });
    });
    
    // 右侧信息
    slide6.addText('🏷️ 工具类型 (kind)', { x: 6, y: 1, w: 3.5, h: 0.35, fontSize: 14, bold: true, color: 'a78bfa' });
    const kinds = ['📖 read', '✏️ edit', '🗑️ delete', '🔍 search', '▶️ execute', '🧠 think', '🌐 fetch', '📦 other'];
    kinds.forEach((k, i) => {
        slide6.addText(k, { x: 6 + (i % 2) * 1.8, y: 1.4 + Math.floor(i / 2) * 0.35, w: 1.6, h: 0.3, fontSize: 10, color: colors.textLight, fill: { color: '2a2a4e' } });
    });
    
    slide6.addText('📊 执行状态', { x: 6, y: 2.9, w: 3.5, h: 0.35, fontSize: 14, bold: true, color: 'a78bfa' });
    const statuses = [
        { status: 'pending', color: 'ffc107', label: '等待执行' },
        { status: 'in_progress', color: '00d4ff', label: '正在执行' },
        { status: 'succeeded', color: '22c55e', label: '执行成功' },
        { status: 'failed', color: 'ef4444', label: '执行失败' }
    ];
    statuses.forEach((s, i) => {
        slide6.addText(`${s.status} - ${s.label}`, { x: 6, y: 3.3 + i * 0.35, w: 3.5, h: 0.3, fontSize: 10, color: s.color });
    });
    
    slide6.addText('🔐 权限响应: ✅ granted  ❌ denied  ⏹️ cancelled', {
        x: 6, y: 4.8, w: 3.5, h: 0.35, fontSize: 10, color: colors.accent,
        fill: { color: '3d3020' }
    });

    // ===== Slide 7: ACP 与 MCP =====
    console.log('📸 正在处理: ACP 与 MCP 的关系');
    let slide7 = pptx.addSlide();
    slide7.background = { color: colors.bgDark };
    
    slide7.addText('🔄 ACP 与 MCP 的关系', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // ACP 卡片
    slide7.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 4, h: 3.3, fill: { color: '1a3a4a' }, line: { color: colors.primary, width: 1 } });
    slide7.addText('🔗 ACP\nAgent Client Protocol', { x: 0.5, y: 1, w: 3.6, h: 0.7, fontSize: 14, bold: true, color: colors.primary, align: 'center' });
    
    const acpFeatures = [
        '🎯 专注于编辑器与 AI Agent 的通信',
        '💬 提供丰富的 UX 元素（计划、diff）',
        '📁 Client 提供文件系统和终端能力',
        '🔐 内置权限控制和用户确认机制',
        '📊 会话管理和实时状态更新'
    ];
    acpFeatures.forEach((f, i) => {
        slide7.addText(f, { x: 0.5, y: 1.75 + i * 0.4, w: 3.6, h: 0.35, fontSize: 10, color: colors.textLight });
    });
    
    // + 号
    slide7.addText('+', { x: 4.5, y: 2.2, w: 0.6, h: 0.5, fontSize: 28, bold: true, color: colors.success, align: 'center' });
    slide7.addText('协作', { x: 4.4, y: 2.7, w: 0.8, h: 0.3, fontSize: 12, color: colors.textMuted, align: 'center' });
    
    // MCP 卡片
    slide7.addShape(pptx.ShapeType.roundRect, { x: 5.5, y: 0.9, w: 4, h: 3.3, fill: { color: '3d3020' }, line: { color: colors.accent, width: 1 } });
    slide7.addText('🔌 MCP\nModel Context Protocol', { x: 5.7, y: 1, w: 3.6, h: 0.7, fontSize: 14, bold: true, color: colors.accent, align: 'center' });
    
    const mcpFeatures = [
        '🛠️ 专注于 LLM 与外部工具的连接',
        '🔧 提供通用的工具调用接口',
        '📦 Resources、Tools、Prompts 抽象',
        '🌐 支持多种传输方式 (stdio/HTTP)',
        '🧩 丰富的第三方工具生态系统'
    ];
    mcpFeatures.forEach((f, i) => {
        slide7.addText(f, { x: 5.7, y: 1.75 + i * 0.4, w: 3.6, h: 0.35, fontSize: 10, color: colors.textLight });
    });
    
    // 关系说明
    slide7.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 4.4, w: 9.4, h: 0.9, fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 } });
    slide7.addText('🤝 互补关系：ACP 复用 MCP 类型，Agent 可连接 MCP 服务器', { x: 0.5, y: 4.5, w: 9, h: 0.35, fontSize: 13, bold: true, color: 'a78bfa' });
    slide7.addText('ACP 尽可能复用 MCP 的 JSON 表示。Client 可以将用户配置的 MCP 服务器信息传递给 Agent，让 Agent 直接连接并使用扩展工具。', {
        x: 0.5, y: 4.85, w: 9, h: 0.4, fontSize: 10, color: colors.textMuted
    });

    // ===== Slide 8: 生态系统 =====
    console.log('📸 正在处理: ACP 生态系统');
    let slide8 = pptx.addSlide();
    slide8.background = { color: colors.bgDark };
    
    slide8.addText('🌍 ACP 生态系统', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // Agents
    slide8.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 4.5, h: 4.3, fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 } });
    slide8.addText('🤖 Agents (智能体)', { x: 0.5, y: 1, w: 4, h: 0.4, fontSize: 16, bold: true, color: 'a78bfa' });
    
    const agents = [
        '🐙 GitHub Copilot (Preview)', '🧠 Claude Code', '💎 Gemini CLI',
        '🦆 Goose', '🐳 Docker cagent', '🌙 Kimi CLI',
        '🌪️ Mistral Vibe', '🔮 Qwen Code', '📦 Codex CLI',
        '🖐️ OpenHands', '⚡ fast-agent', '📱 Augment Code'
    ];
    agents.forEach((a, i) => {
        slide8.addText(a, { x: 0.5 + (i % 2) * 2.2, y: 1.5 + Math.floor(i / 2) * 0.4, w: 2.1, h: 0.35, fontSize: 10, color: colors.textLight, fill: { color: '1a1a3a' } });
    });
    slide8.addText('以及更多: OpenCode, Stakpak, Blackbox AI, JetBrains Junie...', { x: 0.5, y: 4.9, w: 4, h: 0.25, fontSize: 9, color: colors.textMuted });
    
    // Clients
    slide8.addShape(pptx.ShapeType.roundRect, { x: 5.2, y: 0.9, w: 4.5, h: 4.3, fill: { color: '1a3a4a' }, line: { color: colors.primary, width: 1 } });
    slide8.addText('💻 Clients (客户端)', { x: 5.4, y: 1, w: 4, h: 0.4, fontSize: 16, bold: true, color: colors.primary });
    
    const clients = [
        '⚡ Zed Editor (首发)', '🔷 VS Code (规划中)',
        '🧠 JetBrains IDEs', '🖥️ Terminal Apps',
        '🌐 Web IDEs', '📝 Neovim'
    ];
    clients.forEach((c, i) => {
        slide8.addText(c, { x: 5.4 + (i % 2) * 2.2, y: 1.5 + Math.floor(i / 2) * 0.45, w: 2.1, h: 0.4, fontSize: 11, color: colors.textLight, fill: { color: '1a1a3a' } });
    });
    
    slide8.addText('🚀 支持的传输方式', { x: 5.4, y: 3.2, w: 4, h: 0.35, fontSize: 12, bold: true, color: colors.primary });
    slide8.addText('📟 stdio (本地进程)\n🌐 HTTP (远程服务)\n🔌 WebSocket (实时)', { x: 5.4, y: 3.6, w: 4, h: 1, fontSize: 11, color: colors.textLight });

    // ===== Slide 9: 如何使用 =====
    console.log('📸 正在处理: 如何使用 ACP');
    let slide9 = pptx.addSlide();
    slide9.background = { color: colors.bgDark };
    
    slide9.addText('📘 如何使用 ACP', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 32, bold: true, color: colors.primary
    });
    
    // 用户使用
    slide9.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 4.5, h: 2.6, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide9.addText('👤 作为用户使用', { x: 0.5, y: 1, w: 4, h: 0.35, fontSize: 16, bold: true, color: colors.primary });
    
    const userSteps = [
        '1. 选择支持 ACP 的代码编辑器（如 Zed）',
        '2. 安装或配置支持 ACP 的 Agent',
        '3. 在编辑器中启动 Agent 会话',
        '4. 通过自然语言与 Agent 交互',
        '5. 审核 Agent 的操作请求，授予权限'
    ];
    userSteps.forEach((s, i) => {
        slide9.addText(s, { x: 0.5, y: 1.45 + i * 0.35, w: 4, h: 0.3, fontSize: 10, color: colors.textLight });
    });
    
    // 开发者使用
    slide9.addShape(pptx.ShapeType.roundRect, { x: 5.2, y: 0.9, w: 4.5, h: 2.6, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
    slide9.addText('🛠️ 作为开发者集成', { x: 5.4, y: 1, w: 4, h: 0.35, fontSize: 16, bold: true, color: colors.primary });
    
    const devSteps = [
        '1. 阅读 ACP 规范文档',
        '2. 选择 SDK：Rust / TypeScript / Python',
        '3. 实现 Client 或 Agent 端协议'
    ];
    devSteps.forEach((s, i) => {
        slide9.addText(s, { x: 5.4, y: 1.45 + i * 0.35, w: 4, h: 0.3, fontSize: 10, color: colors.textLight });
    });
    
    slide9.addText('// TypeScript SDK 示例\nimport { AcpAgent } from \'@acp/sdk\';\nconst agent = new AcpAgent({\n  name: "my-agent",\n  version: "1.0.0"\n});', {
        x: 5.4, y: 2.5, w: 4, h: 0.9, fontSize: 8, fontFace: 'Courier New', color: colors.primary, fill: { color: '0a0a1a' }
    });
    
    // 资源链接
    slide9.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 3.7, w: 9.4, h: 1.5, fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 } });
    slide9.addText('📚 开发资源', { x: 0.5, y: 3.8, w: 9, h: 0.35, fontSize: 14, bold: true, color: 'a78bfa' });
    
    slide9.addText('📖 文档\n🌐 agentclientprotocol.com\n📋 Protocol Schema', { x: 0.5, y: 4.2, w: 3, h: 0.9, fontSize: 10, color: colors.textLight });
    slide9.addText('💻 代码仓库\n🐙 github.com/agentclientprotocol\n⚡ zed-industries/agent-client-protocol', { x: 3.5, y: 4.2, w: 3.2, h: 0.9, fontSize: 10, color: colors.textLight });
    slide9.addText('🧪 示例项目\n📦 SDK Examples\n🔧 Reference Implementations', { x: 6.8, y: 4.2, w: 2.8, h: 0.9, fontSize: 10, color: colors.textLight });

    // ===== Slide 10: 总结 =====
    console.log('📸 正在处理: 总结');
    let slide10 = pptx.addSlide();
    slide10.background = { color: colors.bgDark };
    
    slide10.addText('✨ 总结', {
        x: 0.5, y: 0.3, w: 9, h: 0.5,
        fontSize: 36, bold: true, color: colors.primary, align: 'center'
    });
    
    // 关键点
    const keyPoints = [
        { icon: '🔗', title: '标准化协议', desc: 'ACP 为代码编辑器和 AI 编程智能体提供统一的通信标准' },
        { icon: '🔄', title: '互操作性', desc: '任何支持 ACP 的 Agent 可与任何兼容的编辑器配合工作' },
        { icon: '🤝', title: 'MCP 协作', desc: '复用 MCP 类型定义，支持连接 MCP 服务器扩展工具生态' }
    ];
    keyPoints.forEach((p, i) => {
        slide10.addShape(pptx.ShapeType.roundRect, { x: 0.5 + i * 3.2, y: 0.9, w: 3, h: 1.6, fill: { color: '1a2535' }, line: { color: '404060', width: 0.5 } });
        slide10.addText(p.icon, { x: 0.5 + i * 3.2, y: 1, w: 3, h: 0.5, fontSize: 32, align: 'center' });
        slide10.addText(p.title, { x: 0.5 + i * 3.2, y: 1.5, w: 3, h: 0.35, fontSize: 14, bold: true, color: colors.primary, align: 'center' });
        slide10.addText(p.desc, { x: 0.6 + i * 3.2, y: 1.85, w: 2.8, h: 0.6, fontSize: 10, color: colors.textMuted, align: 'center' });
    });
    
    // 流程图
    slide10.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 2.7, w: 9, h: 0.8, fill: { color: '2a2050' }, line: { color: colors.secondary, width: 1 } });
    slide10.addText('📝 编辑器 (文件+终端)  ⟷  🔗 ACP (JSON-RPC)  ⟷  🤖 Agent (AI编码)  ⟷  🔌 MCP (扩展工具)', {
        x: 0.7, y: 2.9, w: 8.6, h: 0.4, fontSize: 12, color: colors.textLight, align: 'center'
    });
    
    // CTA
    slide10.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 3.7, w: 9, h: 1.4, fill: { color: '1a3a4a' }, line: { color: colors.primary, width: 1 } });
    slide10.addText('🚀 开始探索 Agent Client Protocol', { x: 0.7, y: 3.85, w: 8.6, h: 0.4, fontSize: 18, bold: true, color: colors.primary, align: 'center' });
    
    const ctaLinks = ['🌐 agentclientprotocol.com', '📖 Protocol Documentation', '🐙 GitHub Repository', '💬 Discord Community'];
    ctaLinks.forEach((l, i) => {
        slide10.addText(l, { x: 0.8 + i * 2.2, y: 4.4, w: 2.1, h: 0.4, fontSize: 11, color: colors.textLight, align: 'center', fill: { color: '2a2a4e' } });
    });

    // 保存文件
    const outputFile = 'Agent-Client-Protocol-ACP.pptx';
    pptx.writeFile({ fileName: outputFile })
        .then(() => {
            console.log(`\n✅ PPT 生成成功: ${outputFile}`);
            console.log('🎉 完成！');
        })
        .catch(err => console.error('Error:', err));
}

createPPTX();
