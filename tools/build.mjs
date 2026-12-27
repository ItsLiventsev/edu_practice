import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const coreOnly = args.has('--core-only');

const common = {
  bundle: true,
  sourcemap: false,
  logLevel: 'warning',
};

async function buildCore() {
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  await esbuild.build({
    ...common,
    entryPoints: [path.join(root, 'src/core/bundle.ts')],
    format: 'esm',
    platform: 'node',
    target: 'node22',
    outfile: path.join(root, 'dist/core.mjs'),
    banner: { js: '// formulyar: сгенерированный модуль ядра (npm run build:core)' },
  });
  await esbuild.build({
    ...common,
    entryPoints: [path.join(root, 'src/cli.ts')],
    format: 'esm',
    platform: 'node',
    target: 'node22',
    outfile: path.join(root, 'dist/cli.mjs'),
  });
  console.log('core  → dist/core.mjs, dist/cli.mjs');
}

async function buildBrowser() {
  const result = await esbuild.build({
    ...common,
    entryPoints: [path.join(root, 'src/main.tsx')],
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    outdir: path.join(root, 'dist/_tmp'),
    entryNames: 'app',
    minify: true,
    write: false,
    loader: { '.woff2': 'dataurl', '.woff': 'dataurl', '.svg': 'dataurl' },
    jsx: 'automatic',
    jsxImportSource: 'preact',
    define: { 'process.env.NODE_ENV': '"production"' },
    charset: 'utf8',
  });

  let js = '';
  let css = '';
  for (const f of result.outputFiles) {
    if (f.path.endsWith('.js')) js = f.text;
    else if (f.path.endsWith('.css')) css = f.text;
  }

  const template = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
  const html = template
    .replace('/*INLINE_CSS*/', () => css.replaceAll('</style>', '<\\/style>'))
    .replace('/*INLINE_JS*/', () => js.replaceAll('</script>', '<\\/script>'));

  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist/index.html'), html);
  fs.writeFileSync(path.join(root, 'formulyar.html'), html);
  const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(0);
  console.log(`site  → dist/index.html + formulyar.html (${kb} KB: js ${(js.length / 1024).toFixed(0)} KB, css ${(css.length / 1024).toFixed(0)} KB)`);
}

if (coreOnly) {
  await buildCore();
} else {
  await buildCore();
  await buildBrowser();
}
