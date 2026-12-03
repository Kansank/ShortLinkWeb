# หมอต้นเกรวิเลีย — บล็อก SEO + LINE OA คีย์เวิร์ด (Phase 1+2)

Label: `wayfinder:map`

**สถานะ: ทุก ticket resolved แล้ว (7/7) — ไม่มี ticket เหลือ** พร้อมเขียนสเปก Phase 1+2 ฉบับสมบูรณ์จาก "Decisions so far" ด้านล่าง ("Not yet specified"/"Out of scope" ที่เหลือเป็นของนอกแผนที่นี้ ไม่ใช่ตัวบล็อกการเขียนสเปก)

## Destination

สเปกสำหรับ Phase 1 (เว็บบล็อกความรู้ SEO เปิดสาธารณะ ไม่ต้องเปิดใน LINE) + Phase 2 (ระบบคีย์เวิร์ดอัตโนมัติใน LINE OA Manager ทำงานคู่ขนานกับ LIFF เดิม) เฉพาะ**เกรวิลเลียเท่านั้น** ภายในโปรเจกต์ `Grevillea` เดิม (ไม่แยกโปรเจกต์ใหม่) ทั้งสองเฟสดึงข้อมูลจาก Google Sheet ชุดเดียวกับที่ LIFF ใช้อยู่ (Diagnoses/Products คีย์ด้วย `resultKey`) ไม่พิมพ์เนื้อหาซ้ำสองที่

เมื่อแผนที่นี้จบ (ไม่มี ticket เหลือ) จะได้ decision ครบพอให้เขียนสเปก Phase 1+2 ฉบับสมบูรณ์ — แผนที่นี้เอง**ไม่ execute** (ไม่เขียนโค้ด/บทความจริง) ยกเว้น ticket ประเภท research ที่ AFK ได้

## Notes

- อ่าน `docs/agents/domain.md` ก่อนสำรวจโค้ด (repo นี้ยังไม่มี `CONTEXT.md`/ADR — ปกติ)
- มาตรฐานความน่าเชื่อถือของเนื้อหา: อ้างอิงงานวิจัย/แหล่งปฐมภูมิเท่าที่หาได้ (ดูตัวอย่างใน [README.md](../../README.md) หัวข้อ "ที่มาข้อมูลอาการ/วิธีดูแล") โดยเฉพาะเรื่องเฉพาะสายพันธุ์ (เช่น phosphorus toxicity ในวงศ์ Proteaceae มีงานวิจัยรองรับแล้ว, Phytophthora เคยเข้าใจผิดว่าเกรวิลเลียไวเป็นพิเศษ — แก้ไปแล้ว) อย่าลงข้อมูลที่ยังตรวจสอบไม่ได้โดยไม่บอกระดับความมั่นใจ
- ระบบไอคอนที่มีอยู่: [public/icons.js](../../public/icons.js) — ถ้าอาการใหม่ต้องมีไอคอน ให้ใช้แพทเทิร์นเดียวกัน (SVG primitives, ไม่พึ่ง asset ภายนอก)
- รูปภาพจริงยังไม่มี (รอถ่ายเอง/ลูกค้าส่งมา — ดู README หัวข้อ "รูปตัวอย่างจริง") ไม่ต้องบล็อกงานเพื่อรอรูป
- ticket ที่เรียก skill อื่น ให้เรียกผ่าน Skill tool ตามที่ระบุใน type ของ ticket นั้น

## Decisions so far

- [Destination ของแผนที่นี้](issues/00-destination-grilling.md): สเปก (ไม่ใช่ในโค้ดจริง) ครอบคลุม Phase 1+2 เฉพาะเกรวิลเลีย ในโปรเจกต์เดิม, LINE OA คีย์เวิร์ดคู่ขนานกับ LIFF, Phase 2 deliverable เป็นเอกสารอ้างอิงล้วนๆ ไม่ใช่โค้ด — grill เต็มอยู่ในบทสนทนาที่พาไปถึงแผนที่นี้ (ไม่มีไฟล์ ticket แยก เพราะเป็นขั้น chart-the-map เอง ไม่ใช่ ticket ของแผนที่)
- [คัดทาน/ขยายรายการอาการ](issues/01-curate-symptom-list.md): ⚠️ resolve 2 รอบ, **สมมติฐานสายพันธุ์แก้ไขเพิ่มเติมโดย ticket 06 ด้านล่าง** (สลับพันธุ์หลัก/รอง) — รวม **20 อาการ** (14 เดิม + ใหม่ 6: `transplant_shock`, `termites` (แก้ชื่อสปีชีส์เป็น *Coptotermes curvignathus* สำหรับไทย), `natural_leaf_drop`, `iron_chlorosis`, `canker_dieback`, `pink_disease` — อันหลังคนไทยรู้จักชื่อนี้แล้วจากยาง/ทุเรียน) จุดสำคัญ: `iron_chlorosis` ที่แยกจาก `nutrient_deficiency` พบว่าที่จริงอาจเป็น**สัญญาณเตือนระยะแรกของพิษฟอสฟอรัส**ไม่ใช่แค่ปัญหาดินด่างเฉยๆ (Handreck 1991) ต้อง cross-link กับ `phosphorus_toxicity` และคำแนะนำคือ "หยุดใส่ปุ๋ย" ไม่ใช่ "เปลี่ยนสูตรปุ๋ย" — พบว่า `leaf_spot` ที่มีอยู่แล้วอ้างอิงเชื้อราไม่มีแหล่งยืนยัน (เปิด ticket 05 ตรวจทานต่อ) งานวิจัยเต็มอยู่ที่ [01-research-notes.md](issues/01-research-notes.md)
- [ตรวจทานเชื้อราใบจุด](issues/05-verify-leaf-spot-pathogen.md): resolved — เชื้อที่ยืนยันเจาะจงที่สุดคือ *Amphichaeta grevilleae* (Loos 1950, บรรยายจากต้นกล้า *G. robusta* ในศรีลังกา, ยืนยันซ้ำโดย PROSEA และ USDA Forest Service/Skolmen จากอินเดีย) แต่ scope แคบ (ต้นกล้าเรือนเพาะชำ ไม่ใช่ต้นโต) และสถานะอนุกรมวิธานปัจจุบันตรวจสอบไม่ได้ — Cercospora/Phyllosticta มีที่มาจริงจาก PROSEA แต่ระบุแค่ระดับสกุล "sp." ไม่ใช่สปีชีส์ยืนยัน, "cinnamon fungus" ให้ตัดทิ้ง (ไม่ใช่ชื่อเชื้อราจริง), *Colletotrichum grevilleae* มีจริงแต่เป็นโรครากเน่าไม่ใช่ใบจุด (ควรย้ายไปอ้างอิงที่ `root_rot` แทน), EPPO GRERO ไม่มีเชื้อใบจุดเลย (มีแค่ *Diplodia africana* ที่เป็น canker) — สรุปให้เขียน `leaf_spot` นำด้วยลักษณะอาการที่สังเกตได้เป็นหลัก ไม่ฟันธงชื่อเชื้อ
- [ออกแบบ schema Sheet ใหม่](issues/02-design-sheet-schema.md): เพิ่ม 4 คอลัมน์ในแท็บ `Diagnoses` — `keywords` (Phase 2, comma-separated), `seoTitle`/`metaDescription`/`articleBody` (Phase 1, fallback ไปคอลัมน์เดิมถ้าว่าง), `relatedResultKeys` (cross-link ทางเดียว) — ไม่แยกแท็บใหม่, ไม่เพิ่ม `slug` (ใช้ `resultKey` ตรงๆ), ไม่เพิ่มคอลัมน์ระบุพันธุ์ (เขียนในเนื้อหาพอ, YAGNI)
- [ตรวจสอบพันธุ์การค้าไทย](issues/06-verify-thai-cultivars.md): resolved — "เหลืองเลื้อย"=*Grevillea* 'Bush Lemon' (ไม้พุ่ม 3-5ม.), "ม่วงแคระ"=*Grevillea* 'Dorothy Gordon' (จริงๆ โต 2-3ม. ไม่ใช่พันธุ์แคระตามหลักพฤกษศาสตร์), "แดงเม่น"=*Grevillea* 'Scarlet Moon' (พันธุ์ Kings Park, พ่อแม่รวม *G. nivea*/*G. banksii*/*G. formosa*/*G. pteridifolia*, ~1.6ม.) — ทั้งสามไม่ใช่พันธุ์เลื้อย/แคระสากลตามสมมติฐานเดิม (ไม่ใช่ *G. lanigera*/Bronze Rambler/Poorinda) แต่เป็นลูกผสมประดับสวนสาย *G. banksii*/*G. pteridifolia* ซึ่งเป็น**กระแสหลักของตลาดไทยตอนนี้** มากกว่า *G. robusta* — ต้องพลิกกรอบ 01/05: ข้อสรุปเรื่องรากแก้วลึก/ใบร่วงก่อนออกดอกตามฤดูใน 01 เป็น *G. robusta*-specific (พันธุ์รอง ไม่ใช่พันธุ์หลัก) โดยเฉพาะ `natural_leaf_drop` ที่ผูกกับ "ก่อนออกดอก" ใช้ไม่ได้กับพันธุ์หลักที่ออกดอกตลอดปี — รายละเอียด correction เต็มอยู่ใน [06-verify-thai-cultivars.md](issues/06-verify-thai-cultivars.md)
- [ออกแบบโครงสร้างหน้าบล็อก SEO](issues/03-design-blog-page-structure.md): prototype 3 variant สด (SSR HTML จริง ดึงข้อมูลจาก `getTree()`) ให้ผู้ใช้เลือก → **Variant C (ไฮบริด)**: คอลัมน์อ่านกว้างแบบบล็อก + คง topbar/โลโก้เขียวของแอปไว้ + CTA กลับ LIFF app + การ์ดสไตล์เดียวกับแอป — เคลียร์ "Not yet specified" เรื่องดีไซน์บล็อกเทียบ LIFF แล้ว Route/SSR production มิรรองแพทเทิร์น `/go/:key`→`api/go.js` เดิม: `/articles/:resultKey` → `api/article.js` (SSR จริง), `/articles` index, `/api/sitemap.xml`, `public/robots.txt`. Prototype code เก็บไว้ที่ branch `prototype/blog-article-layout` (ไม่อยู่ใน main) รายละเอียดเต็มใน [03-design-blog-page-structure.md](issues/03-design-blog-page-structure.md)
- [รวบรวมเอกสารคีย์เวิร์ด LINE OA Manager](issues/04-compile-lineoa-keyword-doc.md): ทำ AFK ตามที่ระบุไว้ ผลลัพธ์คือ Phase 2 deliverable ตัวจริง (เอกสารอ้างอิงล้วนๆ ตามที่ตกลงไว้ใน Destination) — [lineoa-keyword-doc.md](lineoa-keyword-doc.md) ครบ 20 อาการ (คีย์เวิร์ด + ข้อความตอบกลับ + ลิงก์บทความ `/articles/:resultKey` + ลิงก์ Shopee `/go/:key` + fallback message) ยังขาด: สินค้า Shopee ผูกกับ 6 อาการใหม่ (ยังไม่มีแถวใน `Products`), หน้าเว็บ `/articles/:key` จริง (รอ implementation), และคีย์เวิร์ดยังไม่ผ่านการตรวจกับคำถามจริงจากกลุ่ม LINE/Facebook — รายละเอียดเต็มใน [04-compile-lineoa-keyword-doc.md](issues/04-compile-lineoa-keyword-doc.md)

## Not yet specified

- อาการ/ปัญหายอดฮิตอื่นๆ ของเกรวิลเลียที่ยังไม่ถูกระบุชื่อ (ผู้ใช้พูดถึง "อื่นๆอีก" แบบเปิดกว้าง — ต้องดูจากคำถามจริงในกลุ่ม LINE/Facebook ของผู้ใช้ ซึ่งผมเข้าถึงไม่ได้ในเซสชันนี้) เมื่อผู้ใช้ระบุหัวข้อเพิ่มจะ graduate เป็น ticket ใหม่ — **รวมถึงการตรวจคีย์เวิร์ดใน [lineoa-keyword-doc.md](lineoa-keyword-doc.md) กับคำถามจริงด้วย** (ปัจจุบันคัดจากป้ายตัวเลือกในแอปเท่านั้น)
- local-dev story สำหรับ route ใหม่ `/articles/:key` (ตอนนี้ `server.mjs` เป็น shim มือที่ inline logic เอง ไม่ได้ dispatch ไป `api/*.js` จริง) — ทิ้งไว้ให้ implementation ticket ตัดสินตอนลงมือจริง
- เพิ่มสินค้า Shopee (แท็บ `Products`) ให้ครบอาการใหม่ที่เหลือจาก ticket 01 — `transplant_shock` ทำแล้ว (Choice/Diagnosis/Product ใส่จริงใน `scripts/seed-sheet.mjs` + push เข้าชีตแล้ว นอกรอบ wayfinder ตามที่ผู้ใช้ขอตอนทดสอบแอปแล้วพบว่าขาด) เหลือ `termites`, `iron_chlorosis`, `canker_dieback`, `pink_disease` (`natural_leaf_drop` ไม่ต้องมีสินค้า)

## Out of scope

- **Rich Menu ใหม่** (ให้กดเลือกอาการแทนพิมพ์): ผู้ใช้ระบุเองว่าเป็นงาน "เมื่อคนใช้เยอะขึ้น" ในอนาคต ไม่ใช่ของ Phase 1+2 นี้
- **เก็บสถิติคำถามยอดฮิตในกลุ่ม**: อยู่ในหัวข้อ "งานต่อไป" ของเอกสารต้นฉบับ แต่เป็นงานที่ต้องมีกลุ่ม/ผู้ใช้จริงเยอะพอก่อน ไม่ใช่ของแผนที่นี้
- **กุหลาบ**: เอกสารต้นฉบับระบุเองว่าเป็นงาน "แยกต่างหาก" — แผนที่นี้ทำเฉพาะเกรวิลเลีย
- **Phase 3 (ชุมชน/กลุ่มของตัวเอง)**: ไม่มีอะไรให้ build เลย เป็นงานโซเชียลล้วนๆ เปิดเองได้เมื่อฐานคนถึง 200-300+ ตามเกณฑ์ในเอกสารต้นฉบับ
