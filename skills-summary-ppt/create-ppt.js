const pptxgen = require('pptxgenjs');
const path = require('path');

const html2pptxPath = path.join(process.env.HOME, '.claude/skills/pptx/scripts/html2pptx.js');
const html2pptx = require(html2pptxPath);

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Copilot';
    pptx.title = 'Agent Skills Portfolio';
    pptx.subject = 'Summary of skill collections and scenarios';

    const slideDir = '/Users/qifenghou/Codes/Github-Learning/skills-summary-ppt';

    const slideFiles = [
        'slide1.html',
        'slide2.html',
        'slide3.html',
        'slide4.html',
        'slide5.html',
        'slide6.html'
    ];

    for (const file of slideFiles) {
        console.log(`Processing ${file}...`);
        await html2pptx(path.join(slideDir, file), pptx);
    }

    const outputPath = path.join(slideDir, 'Agent-Skills-Summary.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`Presentation saved to: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Error creating presentation:', err);
    process.exit(1);
});
