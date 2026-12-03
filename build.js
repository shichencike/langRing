/**
 * LangRings 构建脚本
 * 把 languages/（编程语言）与 systems/（操作系统）下的独立档案文件
 * 合并成 languages/bundle.js，供页面一次性加载。
 * 用法：node build.js
 *
 * 设计：源码保持"一份实体一个文件"，发布/运行时加载合并后的 bundle，
 * 这样 HTML 干净、可直接用 file:// 打开，且新增实体只需加文件后重新构建。
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const langDir = path.join(root, 'languages');
const sysDir = path.join(root, 'systems');

function collect(dir, skip) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.js') && !skip.includes(f))
    .sort();
}

const langFiles = collect(langDir, ['index.js', 'bundle.js']);
const sysFiles = collect(sysDir, ['index.js']);

let out = '/* LangRings bundle —— 由 build.js 自动生成，请勿手动编辑 */\n';
out += '/* 源码见 languages/（编程语言）与 systems/（操作系统）下各独立档案文件 */\n\n';

// 1) 注册表 + 谱系外部节点
out += fs.readFileSync(path.join(langDir, 'index.js'), 'utf8');
out += '\n\n';
if (fs.existsSync(path.join(sysDir, 'index.js'))) {
  out += fs.readFileSync(path.join(sysDir, 'index.js'), 'utf8');
  out += '\n';
}

// 2) 编程语言档案
out += '\n/* ===== 编程语言档案 ===== */\n';
langFiles.forEach(f => {
  out += '\n/* --- languages/' + f + ' --- */\n';
  out += fs.readFileSync(path.join(langDir, f), 'utf8');
});

// 3) 操作系统档案
out += '\n\n/* ===== 操作系统档案 ===== */\n';
sysFiles.forEach(f => {
  out += '\n/* --- systems/' + f + ' --- */\n';
  out += fs.readFileSync(path.join(sysDir, f), 'utf8');
});

// 4) 排序 + 统一注册表
out += '\n\n/* ===== 装配 ===== */\n';
out += 'LANG_REGISTRY.sort((a, b) => parseInt(a.born, 10) - parseInt(b.born, 10));\n';
out += 'SYS_REGISTRY.sort((a, b) => parseInt(a.born, 10) - parseInt(b.born, 10));\n';
out += 'LANG_REGISTRY.forEach(l => { if (!l.type) l.type = "language"; });\n';
out += 'SYS_REGISTRY.forEach(s => { s.type = "os"; s.tutorials = []; });\n';
out += 'var ENTITIES = LANG_REGISTRY.concat(SYS_REGISTRY);\n';
// 兼容旧变量名：LANGUAGES 现在包含语言 + OS，谱系查找与跳转统一走 ENTITIES
out += 'var LANGUAGES = ENTITIES;\n';
out += 'function findEntity(id) { return ENTITIES.find(e => e.id === id); }\n';

fs.writeFileSync(path.join(langDir, 'bundle.js'), out);
console.log('✓ 已构建 bundle（编程语言 ' + langFiles.length + ' 份 + 操作系统 ' + sysFiles.length + ' 份）');
