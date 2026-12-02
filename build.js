/**
 * LangRings 构建脚本
 * 把 languages/ 下的独立档案文件合并成 languages/bundle.js
 * 用法：node build.js
 *
 * 设计：源码保持"每语言一个文件"，发布/运行时加载合并后的 bundle，
 * 这样 HTML 干净、可直接用 file:// 打开，且新增语言只需加文件后重新构建。
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'languages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'index.js' && f !== 'bundle.js').sort();

let out = '/* LangRings bundle —— 由 build.js 自动生成，请勿手动编辑 */\n';
out += '/* 源码见 languages/ 下各独立档案文件 */\n\n';

// 1) 基础注册表 + 外部节点
out += fs.readFileSync(path.join(dir, 'index.js'), 'utf8');
out += '\n\n/* ===== 各语言档案 ===== */\n';

// 2) 所有档案
files.forEach(f => {
  out += '\n/* --- ' + f + ' --- */\n';
  out += fs.readFileSync(path.join(dir, f), 'utf8');
});

// 3) 排序
out += '\n\n/* ===== 按诞生年份排序 ===== */\n';
out += 'LANG_REGISTRY.sort((a, b) => {\n';
out += '  const ya = parseInt(a.born, 10), yb = parseInt(b.born, 10);\n';
out += '  return ya - yb;\n';
out += '});\n';

// 4) 兼容旧变量名
out += '\nvar LANGUAGES = LANG_REGISTRY;\n';

fs.writeFileSync(path.join(dir, 'bundle.js'), out);
console.log('✓ 已构建 languages/bundle.js（' + files.length + ' 份档案）');
