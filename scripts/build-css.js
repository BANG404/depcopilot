const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');

async function buildCSS() {
  const inputPath = path.join(__dirname, '../src/app/globals.css');
  const outputPath = path.join(__dirname, '../src/app/tailwind-output.css');

  try {
    // 读取输入的 CSS 文件
    const css = fs.readFileSync(inputPath, 'utf8');

    // 使用 PostCSS 和 Tailwind CSS 处理
    const result = await postcss([
      tailwindcss,
      require('autoprefixer'),
      require('cssnano')({ preset: 'default' })
    ]).process(css, {
      from: inputPath,
      to: outputPath
    });

    // 写入输出文件
    fs.writeFileSync(outputPath, result.css);
    
    if (result.map) {
      fs.writeFileSync(outputPath + '.map', result.map.toString());
    }

    console.log('✅ Tailwind CSS compiled successfully!');
  } catch (error) {
    console.error('❌ Error compiling Tailwind CSS:', error);
    process.exit(1);
  }
}

buildCSS();
