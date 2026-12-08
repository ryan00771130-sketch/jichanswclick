import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Bing / IndexNow 一键批量推送脚本
 * 用法：先执行 npm run build，再运行 npm run push:bing
 * 上线前请将 HOST 替换为正式域名，并在 public/<KEY>.txt 保持同名密钥文件
 */
const KEY = process.env.INDEXNOW_KEY || 'proxydocs2027indexnowkey88888888';
const sitemapPath = resolve('dist/sitemap.xml');

const xml = readFileSync(sitemapPath, 'utf-8');
const urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('[IndexNow] 未在 dist/sitemap.xml 中解析到任何 URL');
  process.exit(1);
}

const host = new URL(urlList[0]).host;
const keyLocation = `https://${host}/${KEY}.txt`;

console.log(`[IndexNow] 准备向 Bing 推送 ${urlList.length} 个 URL（Host: ${host}）...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key: KEY,
    keyLocation,
    urlList,
  }),
});

console.log(`[IndexNow] 响应状态: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log('[IndexNow] 推送成功！Bingbot 将在数分钟内调度抓取。');
