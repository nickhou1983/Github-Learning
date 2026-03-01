const { readFileSync, writeFileSync } = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');

// 添加 html2pptx 脚本路径
const html2pptxPath = path.join(process.env.HOME, '.claude/skills/pptx/scripts/html2pptx.js');
const html2pptx = require(html2pptxPath);

async function createPPT() {
  const slideDir = '/Users/qifenghou/Codes/Github-Learning/copilot-backend-scenarios-ppt';
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  pres.title = 'GitHub Copilot 后端开发应用场景';
  pres.author = 'GitHub Copilot';
  pres.subject = '后端开发 AI 解决方案';

  
  
  // 共13张幻灯片
  for (let i = 1; i <= 13; i++) {
    const htmlPath = path.join(slideDir, `slide${i}.html`);
    await html2pptx(htmlPath, pres);
    console.log(`幻灯片 ${i} 已添加`);
  }

  const outputPath = path.join(slideDir, 'Copilot-Backend-Scenarios.pptx');
  await pres.writeFile(outputPath);
  console.log('PPT 生成成功:', outputPath);
}

createPPT().catch(console.error);

// 这个脚本用于生成 GitHub Copilot 后端开发应用场景的 PPT 演示文稿，
// 包含13张幻灯片，内容涵盖后端开发中的各种 AI 应用场景。
