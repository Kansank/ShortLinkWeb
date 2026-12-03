Type: prototype
Status: resolved
Blocked by: 02

## Question

ออกแบบโครงสร้างหน้าบล็อก SEO ที่จะเพิ่มเข้าโปรเจกต์ Grevillea เดิม (Vercel + Node serverless, ดู [server.mjs](../../../server.mjs) และ [api/](../../../api/)):

- Route/URL structure (เช่น `/articles`, `/articles/:slug`) และ slug มาจาก `resultKey` หรือ field ใหม่
- วิธี render ให้ Google index ได้จริง — LIFF app ปัจจุบันเป็น client-side fetch (`/api/tree` แล้ว render ด้วย JS) ซึ่ง crawler บางตัวอ่านไม่ได้/ช้า บล็อกต้องเป็น server-rendered HTML ตรงๆ (คล้าย `api/go.js` ที่ตอบ HTML ฝั่ง server ได้อยู่แล้ว)
- sitemap.xml / robots.txt / meta tags (title, description, og:) ต่อบทความ
- ดีไซน์: ใช้ระบบไอคอน/สี/ฟอนต์เดียวกับ LIFF ([public/style.css](../../../public/style.css), [public/icons.js](../../../public/icons.js)) หรือทำสไตล์บล็อกแยก (ทำให้ตอบคำถาม "Not yet specified" ข้อในแผนที่ด้วย)
- ทำ prototype หน้าเดียว (1 อาการ) ให้ผู้ใช้ดูตัวอย่างก่อนตัดสินใจ layout เต็ม

ใช้ schema จาก ticket 02 เป็นข้อมูลตั้งต้น

## Answer

ทำ prototype จริง 3 variant (A/B/C) เป็น SSR HTML ล้วน (ไม่มี client-JS framework) render ต่อ resultKey เดียว (`phosphorus_toxicity` — จงใจเลือกเพราะยังไม่มี `seoTitle`/`articleBody` ของตัวเอง ใช้ทดสอบ fallback chain จาก ticket 02 ไปในตัว, ยืนยันแล้วว่า fallback ทำงานถูกต้องจริงกับข้อมูลสดจาก Google Sheet) ดึงจาก `getTree()` เดียวกับแอป ไม่พิมพ์เนื้อหาซ้ำ ต่อด้วยเปิดให้ผู้ใช้ดูสดผ่าน route ชั่วคราว `/prototype/article?key=...&variant=a|b|c` (`npm start`) สลับ variant ด้วยปุ่มลอยล่างจอ + ปุ่มซ้าย/ขวา

**ดีไซน์ — เลือก Variant C (ไฮบริด):** คอลัมน์อ่านกว้าง (720px) แบบบล็อกจริง + คง topbar/โลโก้เขียวของแอปไว้เพื่อความต่อเนื่องของแบรนด์ + การ์ด CTA "เปิดแอปเช็คอาการ" ลิงก์กลับ LIFF app + การ์ดสินค้า/อาการที่เกี่ยวข้องใช้สไตล์การ์ดเดียวกับแอป — **นี่คือคำตอบของ "Not yet specified" ข้อดีไซน์บล็อกเทียบกับ LIFF ในแผนที่ด้วย**: ไม่ใช้สไตล์เดียวกับแอปทั้งหมด (แคบเกินไปสำหรับบทความยาว) และไม่ใช่บล็อกแยกขาดจากแอปเลย (เสียโอกาส brand recall/CTA กลับแอป) แต่เป็นไฮบริด

**Route/SSR สำหรับ production (มิรรองแพทเทิร์น `/go/:key` → `api/go.js` ที่มีอยู่แล้ว, ยืนยันกับผู้ใช้แล้ว):**
- `/articles/:resultKey` — slug ตรงๆ จาก `resultKey` (ตาม ticket 02) ผ่าน `vercel.json` rewrite ใหม่ `{ "source": "/articles/:key", "destination": "/api/article?key=$key" }`
- `api/article.js` (ใหม่ ทำ SSR จริง render HTML ฝั่ง server ตรงๆ ไม่ใช่ client fetch) — โครงเดียวกับ `api/go.js`: อ่าน `resultKey` จาก query, เรียก `getTree()`, render layout variant C, `res.send(html)` — แก้ปัญหา crawler อ่าน client-rendered LIFF ไม่ได้ตามที่ ticket นี้ตั้งคำถามไว้
- `/articles` — หน้า index รวมลิงก์ทุกบทความ (SSR เช่นกัน) จำเป็นสำหรับ internal link + sitemap
- `/api/sitemap.xml` — serverless function loop ผ่าน `getTree().diagnoses` สร้าง `<url>` entry ต่อ resultKey
- `public/robots.txt` — ไฟล์ static อนุญาต `/articles`, ชี้ไปที่ sitemap

**Meta tags:** `<title>`/`og:title` = `seoTitle` (fallback `title`), `<meta name="description">`/`og:description` = `metaDescription` (fallback `description`), `og:type=article` — ใช้ fallback chain เดียวกับที่ ticket 02 implement ไว้ใน `buildTree()` แล้ว ไม่ต้องเพิ่มโค้ดใหม่ฝั่งข้อมูล

**Prototype capture:** โค้ด prototype ทั้ง 3 variant + route ชั่วคราวใน `server.mjs` ถูกย้ายออกจาก branch งานจริงแล้ว เก็บไว้ที่ branch `prototype/blog-article-layout` (commit `05462c3`) — ไฟล์หลัก: `.scratch/content-blog-lineoa/prototype-article.mjs`. Implementation ticket ในอนาคตอ่านจาก branch นี้เป็น reference ตอนสร้าง `api/article.js` จริงได้เลย (คัดลอก layout variant C ไป ไม่ต้องออกแบบใหม่)

**ยังไม่ตัดสิน (ทิ้งให้ implementation ticket):** local-dev story สำหรับ `/articles/:key` (ตอนนี้ `server.mjs` เป็น shim มือ ไม่ได้ dispatch ไป `api/*.js` จริง เหมือน `/go/:key` ที่ก็ทำแบบ inline อยู่แล้ว — implementation ticket เลือกเองว่าจะ inline อีกจุดใน `server.mjs` หรือเปลี่ยนไปใช้ `vercel dev` ทั้งโปรเจกต์)
