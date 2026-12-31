#!/usr/bin/env node
/**
 * تجهيز مطعم جديد من القالب في نص ساعة.
 *
 *   node setup-restaurant.mjs --name "مطعم النخيل" --slug el-nakheel \
 *        --whatsapp 201041665487 --phone 01041665487 \
 *        --accent "#d9b46a" --logo ./logo.png
 *
 * بيعمل: نسخة في restaurants/<slug> + يعدّل menu-data.js + يولّد مفتاح السجل
 *        + يرفع المفتاح على KV (لو CF_TOKEN موجود) + يطبع اللينكات.
 *
 * متغيرات بيئة اختيارية:
 *   CF_TOKEN   توكن Cloudflare عنده Workers KV Edit
 *   CF_ACC     account id
 *   KV_NS      id الـ KV namespace (nd-menu-orders)
 *   API        رابط الـ Worker (افتراضيًا nd-menu-api.wageb-eg.workers.dev)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const arg = (k, d = '') => { const i = args.indexOf('--' + k); return i >= 0 ? (args[i + 1] || '') : d; };

const name = arg('name');
const slug = (arg('slug') || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
if (!name || !slug) {
  console.error('لازم --name و --slug (حروف إنجليزي صغيرة وشرطات).');
  process.exit(1);
}
const whatsapp = arg('whatsapp', '').replace(/\D/g, '');
const phone = arg('phone', '');
const accent = arg('accent', '#d9b46a');
const logo = arg('logo', '');
const api = arg('api', process.env.API || 'https://nd-menu-api.wageb-eg.workers.dev');
const key = crypto.randomBytes(4).toString('hex');

const here = process.cwd();
const out = path.join(here, 'restaurants', slug);
if (fs.existsSync(out)) { console.error('المجلد موجود بالفعل: ' + out); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

for (const f of ['index.html', 'orders.html', 'menu-data.js', 'README-القالب.md', '.nojekyll']) {
  if (fs.existsSync(path.join(here, f))) fs.copyFileSync(path.join(here, f), path.join(out, f));
}
fs.cpSync(path.join(here, 'photos'), path.join(out, 'photos'), { recursive: true });
if (logo && fs.existsSync(logo)) fs.copyFileSync(logo, path.join(out, 'photos', 'logo' + path.extname(logo)));

// تعديل بيانات المطعم
let d = fs.readFileSync(path.join(out, 'menu-data.js'), 'utf8');
const set = (field, value) => {
  const re = new RegExp('(\\n\\s*' + field + ':\\s*)("[^"]*"|[^,\\n]+)');
  d = d.replace(re, `$1${value}`);
};
set('name', JSON.stringify(name));
set('slug', JSON.stringify(slug));
if (whatsapp) set('whatsapp', JSON.stringify(whatsapp));
set('api', JSON.stringify(api));
if (logo) set('logo', JSON.stringify('photos/logo' + path.extname(logo)));
if (!/theme:\s*\{/.test(d)) d = d.replace(/(\n\s*currency:)/, '\n  theme: { accent: ' + JSON.stringify(accent) + ' },$1');
else d = d.replace(/theme:\s*\{\s*accent:\s*"[^"]*"/, 'theme: { accent: ' + JSON.stringify(accent));
if (phone) d = d.replace(/(\n\s*address:)/, '\n  phone: ' + JSON.stringify(phone) + ',$1');
fs.writeFileSync(path.join(out, 'menu-data.js'), d, 'utf8');

// رفع مفتاح المطعم على KV
const ns = process.env.KV_NS || '2321d3ad89a84e10952cc406b8c3e10b';
const acc = process.env.CF_ACC || '9b29279c60342c5f7367b18322bd022e';
let keyState = 'لسه ما اترفعش';
if (process.env.CF_TOKEN) {
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acc}/storage/kv/namespaces/${ns}/values/key:${slug}`, {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + process.env.CF_TOKEN },
    body: key
  });
  keyState = r.ok ? 'اترفع على KV' : 'فشل الرفع: HTTP ' + r.status;
} else {
  keyState = 'ما اترفعش (شغّل تاني مع CF_TOKEN)';
}

console.log(`
✅ المطعم اتجهز: ${name}  (slug: ${slug})
📁 المجلد: ${out}
🎨 اللون: ${accent}
🔑 مفتاح السجل: ${key}   → ${keyState}

الخطوة الجاية:
1) حط صور المطعم في ${out}/photos وعدّل الأصناف في menu-data.js
2) ارفع المجلد على الهوست (Cloudflare Pages / GitHub Pages)
3) لينك المنيو:  https://<الدومين>/${slug}/
4) لينك سجل الأوردرات للمطعم (فيه المفتاح، متبعتوش لحد تاني):
   https://<الدومين>/${slug}/orders.html?k=${key}

لو CF_TOKEN مش موجود، ارفع المفتاح يدوي:
curl -X PUT "https://api.cloudflare.com/client/v4/accounts/${acc}/storage/kv/namespaces/${ns}/values/key:${slug}" \\
  -H "Authorization: Bearer $CF_TOKEN" --data "${key}"
`);
