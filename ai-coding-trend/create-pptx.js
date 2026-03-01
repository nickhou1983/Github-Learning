const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'AI Coding Trend';
    pptx.title = 'AI Coding 发展的三个阶段';
    pptx.subject = 'AI Coding 演进趋势';

    const workDir = '/Users/qifenghou/Codes/Github-Learning/ai-coding-trend';

    // Slide 1: AI Coding 三个阶段
    console.log('Creating slide 1: AI Coding 发展的三个阶段...');
    await html2pptx(path.join(workDir, 'slide1.html'), pptx);

    // Save the presentation
    const outputPath = path.join(workDir, 'ai-coding-trend.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\nPresentation saved to: ${outputPath}`);
}

createPresentation().catch(console.error);
// 这是个脚本用于生成关于 AI Coding 发展趋势的 PPT 演示文稿，
// 包含1张幻灯片，内容涵盖AI Coding发展的三个阶段。
// 
/
