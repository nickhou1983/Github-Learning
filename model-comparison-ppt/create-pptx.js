const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/qifenghou/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'Artificial Analysis Data';
    pptx.title = 'GPT-5.2-Codex vs Claude Opus 4.5 对比分析';
    pptx.subject = 'AI 模型对比';

    const workDir = '/Users/qifenghou/Codes/Github-Learning/model-comparison-ppt';

    // Slide 1: Title
    console.log('Creating slide 1: Title...');
    await html2pptx(path.join(workDir, 'slide1.html'), pptx);

    // Slide 2: Basic Info
    console.log('Creating slide 2: Basic Info...');
    await html2pptx(path.join(workDir, 'slide2.html'), pptx);

    // Slide 3: Intelligence Index
    console.log('Creating slide 3: Intelligence Index...');
    const { slide: slide3, placeholders: ph3 } = await html2pptx(path.join(workDir, 'slide3.html'), pptx);
    
    // Add bar chart for intelligence comparison
    if (ph3.length > 0) {
        slide3.addChart(pptx.charts.BAR, [{
            name: "Intelligence Index",
            labels: ["GPT-5.2 Codex", "Claude Opus 4.5", "Gemini 3 Pro", "Gemini 3 Flash", "Claude 4.5 Sonnet", "DeepSeek V3.2", "Grok 4"],
            values: [49, 50, 48, 43, 42, 42, 41]
        }], {
            ...ph3[0],
            barDir: 'bar',
            showTitle: true,
            title: 'AI 模型智能指数排名',
            titleFontSize: 10,
            showLegend: false,
            showCatAxisTitle: false,
            showValAxisTitle: true,
            valAxisTitle: '分数',
            valAxisTitleFontSize: 8,
            valAxisMinVal: 35,
            valAxisMaxVal: 55,
            chartColors: ["5EA8A7", "FE4447", "4472C4", "4472C4", "4472C4", "4472C4", "4472C4"],
            dataLabelPosition: 'outEnd',
            showValue: true,
            dataLabelFontSize: 8,
            catAxisLabelFontSize: 8,
            valAxisLabelFontSize: 8
        });
    }

    // Slide 4: Evaluation Details
    console.log('Creating slide 4: Evaluation Details...');
    await html2pptx(path.join(workDir, 'slide4.html'), pptx);

    // Slide 5: Performance & Price
    console.log('Creating slide 5: Performance & Price...');
    const { slide: slide5, placeholders: ph5 } = await html2pptx(path.join(workDir, 'slide5.html'), pptx);
    
    // Add chart for speed vs price
    if (ph5.length > 0) {
        slide5.addChart(pptx.charts.BAR, [
            {
                name: "输出速度 (tokens/s)",
                labels: ["GPT-5.2 Codex", "Claude Opus 4.5"],
                values: [137, 84]
            }
        ], {
            x: ph5[0].x,
            y: ph5[0].y,
            w: ph5[0].w,
            h: ph5[0].h * 0.45,
            barDir: 'bar',
            showTitle: true,
            title: '输出速度对比',
            titleFontSize: 10,
            showLegend: false,
            showCatAxisTitle: false,
            showValAxisTitle: true,
            valAxisTitle: 'Tokens/秒',
            valAxisTitleFontSize: 8,
            valAxisMinVal: 0,
            valAxisMaxVal: 160,
            chartColors: ["5EA8A7", "FE4447"],
            showValue: true,
            dataLabelPosition: 'outEnd',
            dataLabelFontSize: 9,
            catAxisLabelFontSize: 9,
            valAxisLabelFontSize: 8
        });

        slide5.addChart(pptx.charts.BAR, [
            {
                name: "价格 ($/1M tokens)",
                labels: ["GPT-5.2 Codex", "Claude Opus 4.5"],
                values: [4.8, 10]
            }
        ], {
            x: ph5[0].x,
            y: ph5[0].y + ph5[0].h * 0.52,
            w: ph5[0].w,
            h: ph5[0].h * 0.45,
            barDir: 'bar',
            showTitle: true,
            title: '价格对比 (混合价格)',
            titleFontSize: 10,
            showLegend: false,
            showCatAxisTitle: false,
            showValAxisTitle: true,
            valAxisTitle: 'USD / 1M Tokens',
            valAxisTitleFontSize: 8,
            valAxisMinVal: 0,
            valAxisMaxVal: 12,
            chartColors: ["5EA8A7", "FE4447"],
            showValue: true,
            dataLabelPosition: 'outEnd',
            dataLabelFontSize: 9,
            catAxisLabelFontSize: 9,
            valAxisLabelFontSize: 8
        });
    }

    // Slide 6: Context Window & Cost
    console.log('Creating slide 6: Context & Cost...');
    await html2pptx(path.join(workDir, 'slide6.html'), pptx);

    // Slide 7: Summary
    console.log('Creating slide 7: Summary...');
    await html2pptx(path.join(workDir, 'slide7.html'), pptx);

    // Save
    const outputPath = path.join(workDir, 'GPT-5.2-Codex-vs-Claude-Opus-4.5.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\n✅ Presentation created successfully: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Error creating presentation:', err);
    process.exit(1);
});
