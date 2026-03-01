const { readFileSync, writeFileSync } = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');

// 添加 html2pptx 脚本路径
const html2pptxPath = path.join(process.env.HOME, '.claude/skills/pptx/scripts/html2pptx.js');
const html2pptx = require(html2pptxPath);

async function createPPT() {
  const slideDir = '/Users/qifenghou/Codes/Github-Learning/vscode-agent-skills-ppt';
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  pres.title = 'VS Code Agent Skills 介绍';
  pres.author = 'GitHub Copilot';
  pres.subject = 'Agent Skills 功能介绍';
  
  // 生成10张幻灯片
  for (let i = 1; i <= 10; i++) {
    const htmlPath = path.join(slideDir, `slide${i}.html`);
    await html2pptx(htmlPath, pres);
    console.log(`幻灯片 ${i} 已添加`);
  }

  const outputPath = path.join(slideDir, 'VS-Code-Agent-Skills.pptx');
  await pres.writeFile(outputPath);
  console.log('PPT 生成成功:', outputPath);
}

createPPT().catch(console.error);
