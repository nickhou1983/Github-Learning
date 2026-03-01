const pptxgen = require('pptxgenjs');
const path = require('path');

// Import html2pptx from copilot-cli-ppt workspace
const html2pptx = require('../copilot-cli-ppt/workspace/html2pptx');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Learning';
    pptx.title = 'GitHub Learning 项目概览';
    pptx.subject = 'GitHub Copilot 与 AI 开发工具系列演示文稿集合';

    const slides = [
        'slide1.html',   // 封面 - 项目概览
        'slide2.html',   // 项目分类概览
        'slide3.html',   // GitHub 工作流管理
        'slide4.html',   // Copilot Memory 核心功能
        'slide5.html',   // Agent Skills 技能体系
        'slide6.html',   // AI 编码模型对比
        'slide7.html',   // 保护分支与状态检查
        'slide8.html',   // Copilot 隐私与安全机制
        'slide9.html',   // 项目技术栈
        'slide10.html'   // 结束页
    ];

    for (const slideFile of slides) {
        console.log(`Processing ${slideFile}...`);
        await html2pptx(path.join(__dirname, slideFile), pptx);
    }

    const outputPath = path.join(__dirname, 'github-learning-overview.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\n✅ Presentation created: ${outputPath}`);
}

createPresentation().catch(console.error);
