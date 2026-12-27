import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist', 'index.html');
const problems = [];

if (!fs.existsSync(htmlPath)) {
  problems.push('dist/index.html не найден — сначала выполните npm run build');
} else {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const checks = [
    ['размер не менее 500 КБ', html.length >= 500 * 1024],
    ['корневой контейнер #app', html.includes('<div id="app"></div>')],
    ['не осталось плейсхолдеров', !html.includes('/*INLINE_JS*/') && !html.includes('/*INLINE_CSS*/')],
    ['нет внешних скриптов', !/<script[^>]+src=["']https?:/i.test(html)],
    ['нет внешних стилей', !/<link[^>]+href=["']https?:/i.test(html)],
    ['есть meta viewport', /name="viewport"/i.test(html)],
    ['есть title', /<title>[^<]+<\/title>/i.test(html)],
    ['встроенный CSS (style)', /<style[\s>]/i.test(html)],
    ['встроенный JS (script)', /<script(?![^>]*src=)[^>]*>[\s\S]{50,}<\/script>/i.test(html)],
    ['нет счётчика потребления напр. unpkg/jsdelivr/cdn', !/(?:unpkg|cdn\.jsdelivr|cdnjs|jsdelivr\.net|cdn\.tailwindcss)/i.test(html)],
    ['meta description', /name="description"/i.test(html)],
    ['нет ссылок на localhost', !/localhost/i.test(html)],
  ];
  for (const [name, ok] of checks) {
    if (!ok) problems.push(name);
  }
  const inlineJs = html.match(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/i);
  const inlineStyle = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  if (problems.length === 0) {
    console.log(`smoke: dist/index.html ОК — ${(html.length / 1024).toFixed(0)} КБ (js ${inlineJs ? (inlineJs[1].length / 1024).toFixed(0) : '0'} КБ, css ${inlineStyle ? (inlineStyle[1].length / 1024).toFixed(0) : '0'} КБ)`);
  } else {
    console.log('smoke: не прошло:');
    for (const p of problems) console.log('  - ' + p);
    process.exit(1);
  }
}

if (problems.length > 0) process.exit(1);
