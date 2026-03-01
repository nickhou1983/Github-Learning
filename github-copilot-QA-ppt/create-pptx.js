const path = require('path');

// Load from skill directory
const skillDir = '/Users/qifenghou/.claude/skills/pptx';
const pptxgen = require(path.join(skillDir, 'node_modules/pptxgenjs'));
const html2pptx = require(path.join(skillDir, 'scripts/html2pptx.js'));

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Copilot';
    pptx.title = 'GitHub Copilot 许可管理常见问题';
    pptx.subject = 'License Management FAQ';

    const slideDir = '/Users/qifenghou/Codes/Github-Learning/github-copilot-QA-ppt';

    // Create all 7 slides
    for (let i = 1; i <= 7; i++) {
        console.log(`Processing slide ${i}...`);
        await html2pptx(path.join(slideDir, `slide${i}.html`), pptx);
    }

    // Save the presentation
    const outputPath = path.join(slideDir, 'GitHub-Copilot-License-FAQ.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log('✅ Presentation created: ' + outputPath);
}

createPresentation().catch(console.error);
