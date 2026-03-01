const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'GitHub';
    pptx.title = 'GitHub Copilot CLI Introduction';
    pptx.subject = 'AI-Powered Terminal Assistant';

    const slides = ['slide1.html', 'slide2.html', 'slide3.html', 'slide4.html', 'slide5.html', 'slide6.html'];

    for (const slideFile of slides) {
        console.log(`Processing ${slideFile}...`);
        await html2pptx(path.join(__dirname, slideFile), pptx);
    }

    const outputPath = path.join(__dirname, '..', 'github-copilot-cli.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`Presentation created: ${outputPath}`);
}

createPresentation().catch(console.error);
