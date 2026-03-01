const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'AI Assistant';
    pptx.title = 'AI Coding Agent 集成方案对比';
    pptx.subject = 'Claude Code vs Codex CLI 与 Azure 服务集成分析';

    const slideFiles = [
        'slide1.html',  // 封面
        'slide2.html',  // 方案概述
        'slide3.html',  // 方案一：Claude Code + Databricks
        'slide4.html',  // 方案二：Codex CLI + Azure OpenAI
        'slide5.html',  // 对比总结
        'slide6.html',  // 场景推荐
        'slide7.html',  // 总结与建议
    ];

    const baseDir = __dirname;

    for (const slideFile of slideFiles) {
        const htmlPath = path.join(baseDir, slideFile);
        console.log(`Processing ${slideFile}...`);
        await html2pptx(htmlPath, pptx);
    }

    const outputFile = path.join(baseDir, 'AI-Coding-Agent-Comparison.pptx');
    await pptx.writeFile({ fileName: outputFile });
    console.log(`\nPresentation created: ${outputFile}`);
}

createPresentation().catch(console.error);
