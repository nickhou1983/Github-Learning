const pptxgen = require('/Users/qifenghou/.claude/skills/pptx/node_modules/pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx.js');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Copilot CLI';
    pptx.title = 'GitHub Copilot 隐私安全机制';
    pptx.subject = 'Code Completion, Ask Mode, Agent Mode Privacy';

    const baseDir = '/Users/qifenghou/Codes/Github-Learning/copilot-privacy-ppt';

    // Slide 1: Code Completion Mode
    await html2pptx(path.join(baseDir, 'slide1.html'), pptx);
    console.log('Slide 1 created: Code Completion Mode');

    // Slide 2: Ask Mode
    await html2pptx(path.join(baseDir, 'slide2.html'), pptx);
    console.log('Slide 2 created: Ask Mode');

    // Slide 3: Agent Mode
    await html2pptx(path.join(baseDir, 'slide3.html'), pptx);
    console.log('Slide 3 created: Agent Mode');

    // Save
    const outputPath = path.join(baseDir, 'GitHub_Copilot_Privacy_Security.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log('Presentation saved:', outputPath);
}

createPresentation().catch(console.error);
