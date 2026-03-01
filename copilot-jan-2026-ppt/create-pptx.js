const path = require('path');

// Load from skill directory
const skillDir = '/Users/qifenghou/.claude/skills/pptx';
const pptxgen = require(path.join(skillDir, 'node_modules/pptxgenjs'));
const html2pptx = require(path.join(skillDir, 'scripts/html2pptx.js'));

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Copilot';
    pptx.title = 'GitHub Copilot January 2026 Updates';
    pptx.subject = '2026年1月 GitHub Copilot 功能更新汇总';

    const slideDir = '/Users/qifenghou/Codes/Github-Learning/copilot-jan-2026-ppt';

    // Create all 12 slides
    for (let i = 1; i <= 12; i++) {
        await html2pptx(path.join(slideDir, `slide${i}.html`), pptx);
    }

    // Save the presentation
    const outputPath = '/Users/qifenghou/Codes/Github-Learning/copilot-jan-2026-ppt/GitHub-Copilot-Jan-2026-Updates.pptx';
    await pptx.writeFile({ fileName: outputPath });
    console.log('✅ Presentation created: ' + outputPath);
}

createPresentation().catch(console.error);
