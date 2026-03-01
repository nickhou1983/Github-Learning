const pptxgen = require('/opt/homebrew/lib/node_modules/pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'GitHub Copilot';
  pptx.title = 'Claude Code vs OpenAI Codex - Agent 能力对比';

  await html2pptx(path.join(__dirname, 'slide1.html'), pptx);

  const outputPath = path.join(__dirname, 'agent-comparison.pptx');
  await pptx.writeFile({ fileName: outputPath });
  console.log('Created:', outputPath);
}

createPresentation().catch(console.error);
