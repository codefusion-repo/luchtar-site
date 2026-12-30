import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const origin = 'https://luchtar.codefusion.cl';
const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFile(new URL(file, dist), 'utf8');
const installer = '/luchtar-install.ps1';
const raw = 'https://raw.githubusercontent.com/codefusion-repo/project-os-v3/main' + installer;
const netlify = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
assert.ok(netlify.includes(`[[redirects]]
  from = "${installer}"
  to = "${raw}"
  status = 302`));
await assert.rejects(read('luchtar-install.ps1'), { code: 'ENOENT' });
const project = 'https://github.com/codefusion-repo/project-os-v3';
const guide = process.argv[2] && await readFile(process.argv[2], 'utf8');
const headings = new Set(guide?.match(/^#{2,4} .+$/gm)?.map(line =>
  line.replace(/^#+ /, '').toLowerCase().replaceAll(' ', '-')));
let baseline;
const pages = [
  ['index.html', 'en', '/', 'Develop, test and build in parallel'],
  ['es/index.html', 'es', '/es/', 'Desarrolla, prueba y compila en paralelo'],
  ['404.html', 'en', '/404.html', 'Page not found'],
];

for (const [file, lang, path, heading] of pages) {
  const html = await read(file);
  assert.ok(html.includes(`<html lang="${lang}">`), file);
  assert.ok(html.includes(heading), file);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc="(?:https?:)?\/\//i, file);

  for (const [, target] of html.matchAll(/\b(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
    const url = new URL(target, new URL(path, origin));
    const destination = url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname;
    const asset = new URL(destination.slice(1), dist);
    const bytes = await readFile(asset);
    if (url.hash) {
      assert.ok(bytes.toString().includes(`id="${url.hash.slice(1)}"`), target);
    }
  }

  if (file === '404.html') {
    assert.doesNotMatch(html, /<script\b/, file);
    assert.ok(html.includes('name="robots" content="noindex"'));
    continue;
  }

  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), file);
  for (const [alternate, url] of [['en', '/'], ['es', '/es/'], ['x-default', '/']]) {
    assert.ok(html.includes(`hreflang="${alternate}" href="${origin}${url}"`), file);
  }
  assert.ok(html.includes(`<title>${heading}</title>`));
  const headingsOnPage = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
  assert.deepEqual(headingsOnPage.map(m => m[1].replace(/<[^>]*>/g, '')), [heading]);
  const examples = [...html.matchAll(/<article>([\s\S]+?)<\/article>/g)].map(m => m[1]);
  assert.equal(examples.length, 3, file);
  assert.ok(examples[0].includes(project + '#desplegar-una-web'));
  assert.match(examples[0], lang === 'es' ? /vista previa.*autorización.*producción/ : /preview.*approval.*live/);
  assert.ok(examples[1].includes(project + '#pruebas-internas-en-google-play'));
  assert.match(examples[1], /Flame.*Unity CLI.*AAB.*Play Console/);
  assert.match(examples[1], lang === 'es' ? /autorización.*pruebas internas/ : /approval.*internal testing/);
  assert.match(examples[2], /Luchtar.*Local Bridge.*v[ií]deo.*(logs|registros)/);
  assert.ok(html.includes('project-os-v3/blob/main/local-bridge/SECURITY.md#privacidad'), file);
  assert.ok(html.includes('project-os-v3/blob/main/PROJECT_OS.md'), file);
  assert.doesNotMatch(html, /Invoke-Expression|\biex\b/i, file);
  const buttons = [...html.matchAll(/<button\b[^>]*data-success="([^"]+)"[^>]*data-manual="[^"]+"/g)];
  assert.deepEqual(buttons.map(m => m[1]), Array(2).fill(lang === 'es' ? 'Copiado' : 'Copied'));
  assert.ok(html.includes('<script type="module"'), file);
  const commands = [...html.matchAll(/<pre><code>(.*?)<\/code><\/pre>/gs)].map(m => m[1]);
  assert.deepEqual(commands, [
    String.raw`curl.exe -fsSL -o luchtar-install.ps1 ${origin}${installer}; if ($LASTEXITCODE -eq 0) { .\luchtar-install.ps1 }`,
    'luchtar',
  ]);
  assert.doesNotMatch(html, /fallo en tu equipo|bug on your own machine|Deja todo en local|Keep both local/i, file);
  const hero = html.match(/<section class="hero"[\s\S]+?<\/section>/)?.[0];
  assert.ok(hero?.includes('Ubuntu') && hero.includes('ChatGPT'), file);
  assert.ok(hero.includes('Codex') && html.includes('Abrir Codex'), file);
  assert.ok(hero.includes('href="#quickstart"'), file);
  assert.ok(hero.includes('href="#overview"'), file);
  assert.ok(html.includes(lang === 'es' ? 'Memoria inteligente' : 'Smart project memory'), file);
  assert.ok(html.includes(lang === 'es' ? 'Selección automática de skills' : 'Automatic skill selection'), file);
  const shared = html.match(/<dl class="wrap shared">([\s\S]+?)<\/dl>/)?.[1];
  assert.ok(shared, file);
  assert.match(shared, lang === 'es' ? /ChatGPT.*Codex.*¿Dónde quedamos/s : /ChatGPT.*Codex.*Where did we leave off/s);
  assert.match(shared, /Drive.*Gmail.*Workspace/s);
  assert.match(shared, lang === 'es' ? /dependencias obligatorias.*una sola consulta/ : /required guides.*one request/);
  const links = [...html.matchAll(/href="([^"]+)"/g)].map(m => decodeURI(m[1]));
  for (const [name, anchor] of [['Codex CLI', 'empezar-con-codex-cli'], ['ChatGPT', 'conectar-con-chatgpt']]) {
    const url = `${project}#${anchor}`;
    assert.equal(links.filter(link => link === url).length, 1, file);
    assert.ok(html.includes(`<a href="${url}">${name}</a>`), file);
  }
  const sections = new Set(links.filter(url => url.startsWith(project + '#')).map(url => url.split('#')[1]));
  baseline ??= sections;
  assert.deepEqual(sections, baseline, 'Both languages must reach the same guide sections');
  for (const anchor of ['instalar-y-actualizar', 'configuración-inicial', 'primera-tarea', 'proyectos-y-memoria',
                        'guías-oficiales', 'job-monitor', 'qa-android-asistido']) {
    assert.ok(sections.has(anchor), anchor);
  }
  if (guide !== undefined) {
    const catalog = guide.split('### Guías oficiales')[1].split('\n### ')[0];
    const counts = [...catalog.matchAll(/^\| [^|]+ \| (\d+) \|/gm)].map(row => Number(row[1]));
    const total = counts.reduce((sum, count) => sum + count, 0);
    assert.ok(html.includes(lang === 'es' ? `${total} guías oficiales de ${counts.length} integraciones`
      : `${total} official guides across ${counts.length} integrations`), file);
    for (const anchor of sections) assert.ok(headings.has(anchor), 'Missing guide section: ' + anchor);
    for (const command of commands) assert.ok(guide.includes('\n' + command + '\n'));
  }
  for (const term of ['PowerShell', 'WorkOS', 'Job Monitor', 'Local Bridge', 'Android',
                      lang === 'en' ? 'Windows drives' : 'unidades de Windows']) {
    assert.ok(html.includes(term), file);
  }
}

const sitemap = await read('sitemap.xml');
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url), [
  `${origin}/`,
  `${origin}/es/`,
]);
assert.ok((await read('robots.txt')).includes(`Sitemap: ${origin}/sitemap.xml`));

const brandHashes = {
  'favicon.svg': '575a6aa2dd146090e02415f87e712faa98f416beb8a65296d892fac4d46d1f5c',
  'isotipo-dark.svg': 'b863a3453ab79736733d0b248e9cf634ec3d866f026c0accaa16ea2266d72d82',
  'logo-dark.svg': '68688668bf550e74c9eadd2d4e525750adcc049275e2b5363db296c058fcd7c2',
};
for (const [file, hash] of Object.entries(brandHashes)) {
  const bytes = await readFile(new URL(`brand/${file}`, dist));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, file);
}

for (const file of ['space-grotesk', 'ibm-plex-mono']) {
  assert.match(await read(`licenses/${file}.txt`), /SIL OPEN FONT LICENSE/i);
}

console.log('Smoke passed: EN, ES, guide parity, scenarios and redirect, 404, internal links, metadata, sitemap, robots, V6 assets and font notices.');
