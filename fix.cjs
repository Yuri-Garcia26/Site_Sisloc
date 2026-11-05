const fs = require('fs');
const f = 'scripts/export-single-html.mjs';
let c = fs.readFileSync(f, 'utf8');
const a = "const file = (p) => readFileSync(path.join(OUT, p.replace(/^\//, '').split('?')[0]));";
if (!c.includes(a)) throw new Error('file');
c = c.replace(a, `// As fotos de /images/ só existem nas versões geradas por largura: a de 1080px basta para a prévia.
const resolve = (p) =>
  p.split('?')[0].replace(/^\/images\/([\w-]+?)(?:-\d+)?\.(?:jpe?g|png|webp)$/, '/images/$1-1080.webp');
const file = (p) => readFileSync(path.join(OUT, resolve(p).replace(/^\//, '')));`);
c = c.replace("const dataUri = (p) => `data:${MIME[path.extname(p.split('?')[0])]};base64,${file(p).toString('base64')}`;", "const dataUri = (p) => `data:${MIME[path.extname(resolve(p))]};base64,${file(p).toString('base64')}`;");
fs.writeFileSync(f, c);
