const pptxgen = require('pptxgenjs');
const path = require('path');

// Get the html2pptx library path
const html2pptxPath = path.join(process.env.HOME, '.claude/skills/pptx/scripts/html2pptx.js');
const html2pptx = require(html2pptxPath);

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub Copilot';
    pptx.title = 'GitHub 保护分支规则';
    pptx.subject = 'Protected Branches - 保护重要分支的最佳实践';

    const slideDir = '/Users/qifenghou/Codes/Github-Learning/protected-branches-ppt';

    // Process all slides
    const slideFiles = [
        'slide1.html',
        'slide2.html', 
        'slide3.html',
        'slide4.html',
        'slide5.html',
        'slide6.html',
        'slide7.html',
        'slide8.html',
        'slide9.html',
        'slide10.html'
    ];

    for (const file of slideFiles) {
        console.log(`Processing ${file}...`);
        await html2pptx(path.join(slideDir, file), pptx);
    }

    // Save presentation
    const outputPath = path.join(slideDir, 'GitHub-Protected-Branches.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`Presentation saved to: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Error creating presentation:', err);
    process.exit(1);
});
