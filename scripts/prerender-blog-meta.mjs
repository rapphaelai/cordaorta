// Writes dist/blog/<slug>.html for every blog article, with the article's own
// title, description and image in the <head>. Facebook, WhatsApp and LinkedIn
// read only this static HTML (they don't run the app), so without these files
// every shared article link previews as the home page.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://cordaortamed.ro';
const DEFAULT_IMAGE = 'https://i.imgur.com/UGHpcPV.jpeg';

const articleSrc = readFileSync('src/components/BlogArticle.tsx', 'utf8');
const listSrc = readFileSync('src/pages/Blog.tsx', 'utf8');
const template = readFileSync('dist/index.html', 'utf8');

const str = (block, key) => {
  const m = block.match(new RegExp(`\\b${key}:\\s*(["'])((?:\\\\.|(?!\\1).)*)\\1`));
  return m ? m[2].replace(/\\(["'])/g, '$1') : null;
};

// imgur page links (imgur.com/abc.jpeg) redirect; crawlers want the direct file.
const absImage = (src) => {
  if (!src) return null;
  if (src.startsWith('/')) return SITE + src;
  return src.replace(/^https?:\/\/imgur\.com\//, 'https://i.imgur.com/');
};

const excerpts = {};
for (const block of listSrc.split(/\n\s*\{\s*\n\s*id:\s*\d+,/).slice(1)) {
  const slug = str(block, 'slug');
  if (slug) excerpts[slug] = str(block, 'excerpt');
}

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setMeta = (html, attr, name, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`);
  return re.test(html)
    ? html.replace(re, `$1${escapeAttr(value)}$2`)
    : html.replace('</head>', `    <meta ${attr}="${name}" content="${escapeAttr(value)}">\n  </head>`);
};

const blocks = articleSrc.split(/\n\s*\{\s*\n\s*id:\s*\d+,/).slice(1);
mkdirSync('dist/blog', { recursive: true });
let count = 0;

for (const block of blocks) {
  const slug = str(block, 'slug');
  const title = str(block, 'title');
  if (!slug || !title) continue;
  const author = str(block, 'author') || 'CordAorta Med';
  const firstImg = (block.match(/<img[^>]*\bsrc="([^"]+)"/) || [])[1];
  const image = absImage(str(block, 'image')) || absImage(firstImg) || DEFAULT_IMAGE;
  const description =
    excerpts[slug] || `Articol scris de ${author} pe blogul CordAorta Med Arad.`;
  const url = `${SITE}/blog/${slug}`;
  const fullTitle = `${title} | CordAorta Med Arad`;

  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(fullTitle)}</title>`);
  html = setMeta(html, 'name', 'title', fullTitle);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', 'article');
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'twitter:url', url);
  html = setMeta(html, 'property', 'twitter:title', title);
  html = setMeta(html, 'property', 'twitter:description', description);
  html = setMeta(html, 'property', 'twitter:image', image);
  html = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);

  writeFileSync(`dist/blog/${slug}.html`, html);
  count++;
}

console.log(`prerender-blog-meta: wrote ${count} article pages`);
