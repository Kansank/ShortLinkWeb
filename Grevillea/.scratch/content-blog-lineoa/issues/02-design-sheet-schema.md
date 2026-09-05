Type: grilling
Status: resolved
Blocked by: 01

## Question

ออกแบบการเปลี่ยนแปลง schema ของ Google Sheet ที่ต้องใช้เพิ่มจากปัจจุบัน ([lib/sheets.js](../../../lib/sheets.js) มี tabs Steps/Choices/Diagnoses/Products คีย์ด้วย `resultKey`) เพื่อรองรับ:

- **Phase 2**: ชุดคีย์เวิร์ดต่ออาการ (คำเต็ม/คำย่อ/คำที่พิมพ์ผิดบ่อย) — ควรเป็นคอลัมน์ใหม่ในแท็บ `Diagnoses` (list คั่นด้วย comma?) หรือแท็บใหม่แยกต่างหาก (`Keywords` เหมือน `Choices` ที่แยกจาก `Steps`)?
- **Phase 1**: เนื้อหาบทความยาวกว่าการ์ดในแอป (SEO title, meta description, เนื้อหาเต็มอาจยาวกว่า `careTips`/`description` ที่ใช้ในแอปตอนนี้) — ใช้คอลัมน์เดิมได้เลยหรือต้องแยกคอลัมน์ใหม่เพื่อไม่ให้ข้อความในแอป (สั้น กระชับ) กับบทความ SEO (ยาว ใส่คีย์เวิร์ดธรรมชาติ) ปนกัน?
- จะกระทบ [scripts/seed-sheet.mjs](../../../scripts/seed-sheet.mjs) และ `buildTree()` ใน lib/sheets.js อย่างไร (ตอนนี้อ่านแบบ fixed column range เช่น `A2:E`)

ใช้ผลจาก ticket 01 (รายการอาการฉบับสมบูรณ์) เป็นข้อมูลตั้งต้นตัดสินใจ

## Answer

Grill สดกับผู้ใช้ (2 รอบ, รอบสองปิดจบทันทีเพราะยอมรับคำแนะนำทั้งหมด) สรุปดังนี้:

**เพิ่ม 4 คอลัมน์ใหม่ในแท็บ `Diagnoses`** (เดิมมี `resultKey`, `title`, `description`, `careTips`, `image`):

| คอลัมน์ | ใช้ทำอะไร | ว่างได้ไหม |
|---|---|---|
| `keywords` | คีย์เวิร์ด Phase 2 (comma-separated เช่น `ใบเหลือง,ใบซีด,ใบเหลืองด่าง`) | ได้ |
| `seoTitle` | หัวข้อบทความบล็อก (ถ้าต่างจาก `title` การ์ดในแอป) | ได้ — fallback ไปใช้ `title` |
| `metaDescription` | meta description สำหรับ SEO | ได้ |
| `articleBody` | เนื้อหาบทความเต็ม (ยาว/มีคีย์เวิร์ดธรรมชาติกว่า `description`/`careTips`) | ได้ — fallback ไปใช้ `description` + `careTips` ต่อกัน |
| `relatedResultKeys` | ลิงก์อาการที่เกี่ยวข้อง (comma-separated, ทางเดียว ไม่ auto-reverse — ผู้เขียนใส่ทั้งสองทิศเองถ้าต้องการ) เช่น `iron_chlorosis` → `phosphorus_toxicity` | ได้ |

**เหตุผลที่แยกคอลัมน์ใหม่แทนขยายคอลัมน์เดิม**: เนื้อหาแอป (สั้น กระชับ อ่านเร็วบนมือถือ) กับเนื้อหา SEO (ยาว ใส่คีย์เวิร์ดธรรมชาติซ้ำๆ ตามหลัก SEO) เขียนคนละสไตล์กัน การบังคับให้คอลัมน์เดียวทำสองหน้าที่จะประนีประนอมทั้งคู่

**เก็บคีย์เวิร์ดในคอลัมน์ (ไม่แยกแท็บใหม่)**: คีย์เวิร์ดต่ออาการมีแค่ 5-10 คำ ไม่ซับซ้อนพอจะคุ้มกับการแยกแท็บแบบ `Choices` (ที่แต่ละแถวมี nextStepId/resultKey หลายฟิลด์) แก้ในมือถือง่ายกว่า

**URL บล็อก**: ใช้ `resultKey` ตรงๆ เป็น slug (`/articles/iron_chlorosis`) ไม่เพิ่มคอลัมน์ `slug` แยก — Google อ่าน title/content เป็นหลักไม่ใช่ URL ภาษา เพิ่มทีหลังได้ถ้าจำเป็นจริง

**ไม่เพิ่มคอลัมน์ระบุพันธุ์ (`relevantCultivars`)**: แม้ ticket 06 พบว่าบางอาการ (`natural_leaf_drop`, `termites`) มีความเกี่ยวข้องกับพันธุ์ต่างกัน แต่เขียนเป็นข้อความในเนื้อหาพอ (ทำไปแล้วใน ticket 01) — เพิ่ม field ใหม่ตอนนี้เป็นการ over-engineer ก่อนเห็นความจำเป็นจริง (YAGNI)

**ผลกระทบต่อโค้ด** (บันทึกไว้ให้ ticket implementation ถัดไปใช้ ไม่ execute ในรอบนี้):
- `lib/sheets.js`: ขยาย range อ่านแท็บ `Diagnoses` จาก `A2:E` เป็น `A2:I`, เพิ่ม field ใหม่ 4 อันเข้า `diagnoses` object ใน `buildTree()`
- `scripts/seed-sheet.mjs`: เพิ่ม header 4 คอลัมน์ใหม่ในอาร์เรย์ `Diagnoses` (ใส่ `''` ว่างไว้ก่อนได้จนกว่าจะเขียนเนื้อหาบทความจริงของ ticket implementation)
- แท็บ `Steps`/`Choices`/`Products` ไม่ต้องเปลี่ยน schema — แค่ต้องเพิ่มแถวใหม่รองรับ 6 อาการใหม่จาก ticket 01 (เป็นงาน content ไม่ใช่ schema)

**อัปเดต — implement แล้วจริง (นอกเหนือขอบเขต "แค่ตัดสินใจ" ของ wayfinder แต่ผู้ใช้ขอให้ทำเลย):**
- แก้ [lib/sheets.js](../../../lib/sheets.js) — ขยาย range เป็น `A2:J`, เพิ่ม 5 field ใหม่ใน `buildTree()` พร้อม fallback ตามที่ตกลง (`keywords`/`relatedResultKeys` แตกเป็น array, `seoTitle`/`metaDescription`/`articleBody` fallback ไปคอลัมน์เดิมถ้าว่าง)
- แก้ [scripts/seed-sheet.mjs](../../../scripts/seed-sheet.mjs) — เพิ่ม header 5 คอลัมน์ใหม่ + ค่าว่างให้ 14 แถวเดิม, ใส่ตัวอย่าง `relatedResultKeys: 'iron_chlorosis'` ใน `phosphorus_toxicity` ไว้ล่วงหน้า (แต่ `iron_chlorosis` ยังไม่มีแถวจริงในชีต — เป็นงาน content ของ ticket 01 ที่ยังไม่ได้ทำ)
- Push เข้า Google Sheet จริงแล้ว + ทดสอบผ่าน API และ UI (Playwright) ว่า fallback ทำงานถูกต้อง ไม่มี error
- (แก้ตัวเลขที่พิมพ์ผิดตอนสรุปด้วย: เป็น "5 คอลัมน์ใหม่" ไม่ใช่ 4 ตามที่พิมพ์พลาดตอนคุยกับผู้ใช้)
