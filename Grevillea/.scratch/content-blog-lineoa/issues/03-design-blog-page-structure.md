Type: prototype
Status: open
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

(ยังไม่ resolve — blocked by ticket 02)
