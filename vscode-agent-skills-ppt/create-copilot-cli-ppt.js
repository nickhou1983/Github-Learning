const path = require('path');
const pptxgen = require('pptxgenjs');

const html2pptxPath = path.join(process.env.HOME, '.claude/skills/pptx/scripts/html2pptx.js');
const html2pptx = require(html2pptxPath);

async function createCopilotCliPPT() {
  const slideDir = '/Users/qifenghou/Codes/Github-Learning/vscode-agent-skills-ppt';
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  pres.title = 'GitHub Copilot CLI 功能介绍';
  pres.author = 'GitHub Copilot';
  
  const htmlPath = path.join(slideDir, 'slide11-copilot-cli.html');
  await html2pptx(htmlPath, pres);
  console.log('Copilot CLI 幻灯片已添加');

  const outputPath = path.join(slideDir, 'Copilot-CLI-Overview.pptx');
  await pres.writeFile(outputPath);
  console.log('PPT 生成成功:', outputPath);
}

createCopilotCliPPT().catch(console.error);
