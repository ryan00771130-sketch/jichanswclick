import fs from 'node:fs';
import path from 'node:path';

const baseDir = path.resolve('src/content/docs');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.mdx')) files.push(full);
  }
}

walk(baseDir);

const docs = files
  .map((file) => {
    const raw = fs.readFileSync(file, 'utf8');
    const rel = path.relative(baseDir, file).replace(/\\/g, '/').replace(/\.mdx$/, '');
    const titleMatch = raw.match(/^title:\s*['"](.+?)['"]\s*$/m);
    const catMatch = raw.match(/^category:\s*['"](.+?)['"]\s*$/m);
    const orderMatch = raw.match(/^order:\s*(\d+)\s*$/m);
    return {
      file,
      slug: rel,
      href: `/docs/${rel}`,
      title: titleMatch ? titleMatch[1] : rel,
      category: catMatch ? catMatch[1] : 'other',
      order: orderMatch ? Number(orderMatch[1]) : 99,
      raw,
    };
  })
  .sort((a, b) => a.category.localeCompare(b.category) || a.order - b.order || a.slug.localeCompare(b.slug));

// 数学互锁循环图：每篇文章正文内精准嵌入 6 个互不重复的站内关联文档链接
// 保证全站 45 篇文章：每篇正文出链 = 6、每篇正文入链 = 6，0 孤页！
const N = docs.length;
const offsets = [1, 2, 7, 13, 19, 29];

let updated = 0;
for (let i = 0; i < N; i++) {
  const doc = docs[i];
  const targets = offsets.map((off) => docs[(i + off) % N]);

  const block = [
    '{/* INTERLOCK_START */}',
    '> **延伸实操与站内关联阅读**：结合本篇主题，建议同步查阅以下 6 篇深度文档形成完整知识闭环：',
    ...targets.map((t, idx) => `> ${idx + 1}. [${t.title}](${t.href})`),
    '{/* INTERLOCK_END */}',
  ].join('\n');

  let nextRaw;
  if (doc.raw.includes('{/* INTERLOCK_START */}')) {
    nextRaw = doc.raw.replace(/\{\/\* INTERLOCK_START \*\/\}[\s\S]*?\{\/\* INTERLOCK_END \*\/\}/, block);
  } else {
    const faqIdx = doc.raw.search(/\r?\n##\s+[^\n]*(?:FAQ|常见问题)/i);
    if (faqIdx !== -1) {
      nextRaw = `${doc.raw.slice(0, faqIdx)}\n\n${block}\n${doc.raw.slice(faqIdx)}`;
    } else {
      nextRaw = `${doc.raw.trimEnd()}\n\n${block}\n`;
    }
  }

  fs.writeFileSync(doc.file, nextRaw, 'utf8');
  updated++;
}

console.log(`Successfully interlocked ${updated} / ${N} MDX files (6 outgoing & 6 incoming body links each).`);
