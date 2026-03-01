const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'AI Coding Agent Analysis';
  pptx.title = 'Claude Code vs Codex CLI - Deep Comparison';

  const slides = [
    'slide1.html',  // Title
    'slide2.html',  // Interaction modes
    'slide3.html',  // Agent/subagent comparison
    'slide4.html',  // Agent extension capabilities
    'slide5.html',  // Multi-agent architecture
    'slide6.html',  // Agent Teams (Claude Code exclusive)
    'slide7.html',  // Multi-agent feature comparison table
    'slide8.html',  // Subscription plans & pricing
    'slide9.html',  // Cost optimization & billing
    'slide10.html', // Scenario-based recommendations
    'slide11.html', // Summary
  ];

  for (const slideFile of slides) {
    const filePath = path.join(__dirname, slideFile);
    console.log(`Processing ${slideFile}...`);
    await html2pptx(filePath, pptx);
  }

  const outputPath = path.join(__dirname, 'claude-vs-codex-comparison.pptx');
  await pptx.writeFile({ fileName: outputPath });
  console.log(`Presentation saved to ${outputPath}`);
}

createPresentation().catch(console.error);
