const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    
    // Set presentation properties
    pptx.layout = 'LAYOUT_16x9';
    pptx.title = 'Claude Agent vs Claude Code 功能对比';
    pptx.author = 'GitHub Copilot';
    pptx.subject = 'AI 编码代理对比分析';
    
    const slideFiles = [
        'slide1.html',  // 封面
        'slide2.html',  // Claude Agent 概述
        'slide3.html',  // Claude Agent 斜杠命令
        'slide4.html',  // Claude Agent 权限模式
        'slide5.html',  // Claude Code 概述
        'slide6.html',  // 核心功能对比
        'slide7.html',  // 应用场景对比
        'slide8.html',  // 总结
    ];
    
    // Process each slide
    for (let i = 0; i < slideFiles.length; i++) {
        const slideFile = slideFiles[i];
        console.log(`Processing ${slideFile}...`);
        
        try {
            const htmlPath = path.join(__dirname, slideFile);
            await html2pptx(htmlPath, pptx);
            console.log(`  ✓ ${slideFile} converted successfully`);
        } catch (error) {
            console.error(`  ✗ Error processing ${slideFile}:`, error.message);
            throw error;
        }
    }
    
    // Save the presentation
    const outputFile = 'claude-agent-vs-code-comparison.pptx';
    await pptx.writeFile({ fileName: path.join(__dirname, outputFile) });
    console.log(`\n✓ Presentation saved as: ${outputFile}`);
    console.log(`  Total slides: ${slideFiles.length}`);
}

createPresentation().catch(error => {
    console.error('Failed to create presentation:', error);
    process.exit(1);
});
