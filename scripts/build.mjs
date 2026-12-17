// Junta os módulos de src/ em um único app.js (script clássico), para o site abrir direto por index.html
// (duplo clique, file://) e em qualquer hospedagem estática. Uso: node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const entry = join(root, 'src/main.js');
const order = [];
const seen = new Set();

const importRe = /^import\s+(?:\{([^}]*)\}\s+from\s+)?['"]([^'"]+)['"];?\s*$/gm;

function visit(file) {
  if (seen.has(file)) return;
  seen.add(file);
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(importRe)) visit(resolve(dirname(file), match[2]));
  order.push(file);
}
visit(entry);

const id = (file) => relative(root, file).replaceAll('\\', '/');

const chunks = order.map((file) => {
  let code = readFileSync(file, 'utf8');
  code = code.replace(importRe, (_, names, from) => {
    if (!names) return '';
    const list = names.split(',').map((n) => n.trim()).filter(Boolean).join(', ');
    return `const { ${list} } = __modules['${id(resolve(dirname(file), from))}'];`;
  });
  const exported = [];
  code = code.replace(/^export\s+(const|let|function)\s+(\w+)/gm, (_, kind, name) => {
    exported.push(name);
    return `${kind} ${name}`;
  });
  return `__modules['${id(file)}'] = (() => {\n${code}\nreturn { ${exported.join(', ')} };\n})();`;
});

const out = `/* Gerado por scripts/build.mjs a partir de src/. Não edite: rode "node scripts/build.mjs". */\n(() => {\nconst __modules = {};\n${chunks.join('\n\n')}\n})();\n`;
writeFileSync(join(root, 'app.js'), out);
console.log(`app.js: ${order.length} módulos, ${(out.length / 1024).toFixed(1)} KB`);
