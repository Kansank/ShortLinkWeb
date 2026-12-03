# หมอต้นเกรวิเลีย (Grevillea Doctor)

LINE OA + LIFF mini web สำหรับเช็คอาการต้นเกรวิเลียแบบแตะเลือก (ไม่ต้องพิมพ์) แล้วแนะนำวิธีดูแล + สินค้าที่เกี่ยวข้องพร้อมลิงก์ Shopee affiliate

สถาปัตยกรรมยกมาจากโปรเจกต์พี่น้อง `ShortLink`: Vercel Serverless Functions + Google Sheets เป็น "ฐานข้อมูล" ที่แก้ไขได้จากมือถือ ไม่ต้อง deploy ใหม่ทุกครั้งที่เพิ่มอาการ/สินค้า และ**ไม่ต้องใช้ Shopee API เลย** — แค่วางลิงก์ affiliate ที่คัดลอกมาจาก Shopee Affiliate ลงในชีต

## แนวคิด

- ต้นไม้คำถาม (decision tree) อยู่ใน Google Sheet ล้วนๆ — เพิ่ม/แก้อาการ, คำถาม, สินค้าแนะนำ ได้โดยไม่ต้องรู้โค้ด
- ทุกคลิก "ซื้อใน Shopee" วิ่งผ่าน `/go/<key>` ก่อน เพื่อนับยอดคลิกต่อสินค้า (เก็บไว้ที่คอลัมน์ `clicks`) แล้วค่อย redirect ไปลิงก์ affiliate จริง — ทำให้รู้ว่าสินค้าไหนถูกกดเยอะ โดยไม่ต้องพึ่ง Shopee API
- ลิงก์ Shopee จริงไม่เคยถูกส่งไปที่ฝั่งเบราว์เซอร์ (อยู่ใน sheet + server เท่านั้น) กันคนคัดลอกลิงก์ไปแชร์ตรงๆ โดยไม่ผ่านการนับคลิก
- **ประวัติการเช็ค/ติดตามอาการ** ([public/history.js](public/history.js)): ทุกครั้งที่เช็คจนได้ผลลัพธ์ ระบบบันทึกลง `localStorage` ของเครื่องนั้นอัตโนมัติ กดไอคอนนาฬิกาที่ header เพื่อดูประวัติ, กดเข้าไปในแต่ละรายการเพื่อ "เช็คอิน" ว่าอาการดีขึ้น/เหมือนเดิม/แย่ลง แล้วดู timeline ย้อนหลัง — ทำงานฝั่ง client ล้วนๆ ไม่มี backend เพิ่ม ไม่มีต้นทุน แต่ข้อมูลอยู่แค่เครื่อง/เบราว์เซอร์นั้น (ไม่ sync ข้ามอุปกรณ์ และหายได้ถ้าผู้ใช้ล้างข้อมูลเว็บไซต์หรือใช้ private mode)

## 1) ตั้งค่า Google Sheet

สร้าง Google Sheet 1 ไฟล์ ใส่ 4 แท็บ: `Steps`, `Choices`, `Diagnoses`, `Products` (แถวที่ 1 = หัวคอลัมน์ ข้อมูลเริ่มแถวที่ 2)

| แท็บ | คอลัมน์ |
|---|---|
| `Steps` | `stepId`, `question` |
| `Choices` | `stepId`, `choiceId`, `label`, `icon`, `nextStepId`, `resultKey` — แต่ละแถวเลือก "ไป step ถัดไป" (`nextStepId`) **หรือ** "สรุปผล" (`resultKey`) อย่างใดอย่างหนึ่ง |
| `Diagnoses` | `resultKey`, `title`, `description`, `careTips`, `image` — `image` เป็น URL รูปตัวอย่างจริงของอาการนั้น (ทางเลือก, เว้นว่างได้) แสดงด้านบนหน้าผลลัพธ์ ถ้าไม่ใส่จะใช้ไอคอนแทน — ดูหัวข้อ "รูปตัวอย่างจริง" ด้านล่าง |
| `Products` | `key`, `resultKey`, `name`, `shopeeUrl`, `image`, `priceNote`, `clicks` — `shopeeUrl` คือลิงก์ affiliate ที่คัดลอกจากแอป/เว็บ Shopee Affiliate โดยตรง วาง URL เต็มๆ ได้เลย ไม่ต้องยุ่งกับ API ใดๆ, `key` ต้องไม่ซ้ำกันในทั้งชีต (ใช้ a-z, 0-9, `-`, `_` เท่านั้น) |

**ไม่ต้องพิมพ์เอง** — รัน `npm run seed` (หลังตั้งค่า `.env` แล้ว) เพื่อสร้างแท็บทั้งหมดอัตโนมัติพร้อมข้อมูลตัวอย่าง **14 อาการที่พบบ่อยของเกรวิลเลียในไทย** (โรคเชื้อรา, แมลง, ขาดธาตุอาหาร, พิษปุ๋ยฟอสฟอรัส ฯลฯ) — ดูรายละเอียดทั้งหมดใน [scripts/seed-sheet.mjs](scripts/seed-sheet.mjs) แก้ไข/เพิ่มอาการในไฟล์นั้นแล้วรันซ้ำได้ทุกเมื่อ (ปลอดภัย เขียนทับข้อมูลเดิมในแท็บเดียวกัน)

หลัง seed แล้ว **สิ่งเดียวที่ต้องแก้เองในชีตคือคอลัมน์ `shopeeUrl` ทั้ง 14 แถวในแท็บ `Products`** — แทนที่ placeholder ด้วยลิงก์ affiliate จริงของคุณ

### เรื่องพันธุ์: "สนเกรวิลเลีย" ในตลาดไทยคือสกุลรวม ไม่ใช่พันธุ์เดียว

"สนเกรวิลเลีย" ที่คนไทยเรียกกันครอบคลุมทั้ง *Grevillea robusta* (ไม้ต้นสูง ปลูกในไทยมานาน) **และ**กลุ่มลูกผสมดอกสีสันสาย *G. banksii*/*G. pteridifolia* ที่กำลังนิยมมากกว่าในตลาดไม้ประดับตอนนี้ — ชื่อการค้าไทยที่พบบ่อย: **เหลืองเลื้อย** (พันธุ์ 'Bush Lemon'), **ม่วงแคระ** (พันธุ์ 'Dorothy Gordon'), **แดงเม่น** (พันธุ์ 'Scarlet Moon') พันธุ์เหล่านี้ออกดอกได้ตลอดทั้งปี ต่างจาก *G. robusta* ที่ออกดอกเป็นฤดู — จุดนี้สำคัญเพราะบางอาการ (เช่น การร่วงของใบตามฤดู) ผูกกับพันธุ์ใดพันธุ์หนึ่งไม่เหมือนกัน ดู [.scratch/content-blog-lineoa/issues/06-verify-thai-cultivars.md](.scratch/content-blog-lineoa/issues/06-verify-thai-cultivars.md) สำหรับรายละเอียด

### ที่มาข้อมูลอาการ/วิธีดูแล

รวบรวมจากแหล่งข้อมูลสวน/พืชสวนดังนี้ (ไม่ใช่คำแนะนำทางการเกษตรอย่างเป็นทางการ ใช้เป็นแนวทางเบื้องต้นเท่านั้น):

- [punbaimarket.com — สนเกรวิลเลียใบเหลือง เกิดจากอะไร](https://punbaimarket.com/blogs/สนเกรวิลเลียใบเหลือง-เกิดจากอะไร-รวม-3-สาเหตุหลักและวิธีฟื้นฟูให้กลับมาเขียว)
- [punbaimarket.com — เกรวิลเลียใบดำ กิ่งแห้ง ต้นจะตายไหม](https://punbaimarket.com/blogs/เกรวิลเลียใบดำ-กิ่งแห้ง-ต้นจะตายไหม-รู้ทันอาการ-พร้อมแนวทางดูแลก่อนสาย)
- [baanlaesuan.com — ต้นสนเกรวิลเลีย](https://www.baanlaesuan.com/302532/plant-scoop/grevillea/)
- [ultimatebackyard.com.au — Grevillea Problems, Pests & Diseases](https://ultimatebackyard.com.au/grevillea-problems/)
- [gardenguides.com — Diseases Common to Grevillea's](https://www.gardenguides.com/info_8760568_diseases-common-grevilleas.html)

**เรื่องปุ๋ยฟอสฟอรัส** (อาการ `nutrient_deficiency` และ `phosphorus_toxicity`) มาจากแหล่งเฉพาะทางเพิ่มเติม เพราะเกรวิลเลีย/วงศ์ Proteaceae ไวต่อฟอสฟอรัสผิดปกติจากพืชทั่วไป:

- [alpinenurseries.com.au — Phosphorus sensitive plants and fertiliser](https://www.alpinenurseries.com.au/phosphorus-sensitive-plants-and-fertiliser/)
- [completegrow.com.au — Best Fertiliser for Grevilleas](https://completegrow.com.au/garden-plant-care-home/best-fertiliser-for-grevilleas/)
- [gardenvariety.com.au — Australian Native Plant Care](https://gardenvariety.com.au/australian-native-plant-care/) (ใช้เฉพาะตัวเลข % ฟอสฟอรัสที่สอดคล้องกับแหล่งอื่น — บทความนี้ระบุว่า *G. robusta*/*G. banksii* เป็นพันธุ์ออสเตรเลียตะวันตก ซึ่ง**ไม่ตรงกับข้อเท็จจริงทางพฤกษศาสตร์** ทั้งสองมาจากออสเตรเลียตะวันออก จึงไม่ใช้ข้อมูลจุดนี้)
- [Wikipedia — Grevillea banksii](https://en.wikipedia.org/wiki/Grevillea_banksii), [Wikipedia — Grevillea robusta](https://en.wikipedia.org/wiki/Grevillea_robusta) (ถิ่นกำเนิด)

**งานวิจัยจากออสเตรเลีย** (ใช้ตรวจทาน/แก้ไขข้อมูลข้างต้นอีกชั้น เพราะเกรวิลเลียเป็นพืชพื้นเมืองออสเตรเลีย มีงานวิจัยเฉพาะทางมากกว่าบทความสวนทั่วไป):

- [Phosphorus toxicity, not deficiency, explains the calcifuge habit of phosphorus-efficient Proteaceae — PubMed 33665808](https://pubmed.ncbi.nlm.nih.gov/33665808/) — ยืนยันกลไกพิษฟอสฟอรัสในวงศ์ Proteaceae ตรงกับที่ใช้ในอาการ `phosphorus_toxicity`
- [Variation in susceptibility of threatened flora to *Phytophthora cinnamomi*](https://www.researchgate.net/publication/257801695_Variation_in_susceptibility_of_threatened_flora_to_Phytophthora_cinnamomi) และ [Evaluating the risk to Australia's flora from *Phytophthora cinnamomi*, Australian Journal of Botany (2024)](https://connectsci.au/BT/article-lookup/doi/10.1071/BT23086) — พบว่าสกุล **Grevillea ทนทานต่อเชื้อรา *Phytophthora cinnamomi* กว่าสกุลอื่นในวงศ์เดียวกัน** (Banksia, Lambertia, Isopogon) อย่างมีนัยสำคัญ มีเพียง 2 สปีชีส์หายากเฉพาะถิ่นออสเตรเลียตะวันตก (*G. maxwellii*, *G. pieroniae*) ที่เสี่ยงสูง — **แก้ไขอาการ `root_rot`** ที่แต่เดิมเขียนว่าเกรวิลเลียไวต่อเชื้อนี้เป็นพิเศษ ซึ่งไม่ตรงกับงานวิจัย
- [Atlas of Living Australia — *Oenochroma vinaria* (Grevillea Looper Moth)](https://bie.ala.org.au/species/https://biodiversity.org.au/afd/taxa/a9414087-cf9e-426c-85ab-dfd5021e4f01) — ยืนยันชื่อวิทยาศาสตร์ศัตรูพืชที่ใช้ในอาการ `caterpillars`
- Colletotrichum spp. ทำให้เกิด anthracnose บนพืชประดับรวมถึงเกรวิลเลีย ตามงานวิจัยพืชศาสตร์ (ใช้เสริมอาการ `leaf_spot`)

ข้อจำกัด: ยังไม่ได้ตรวจทานทุกอาการเทียบกับงานวิจัยแบบทีละฉบับ (14 อาการ) — ตรวจเฉพาะจุดที่มีความเสี่ยงสูงสุดถ้าผิด (โรคที่ทำให้ตาย, คำแนะนำปุ๋ย) และจุดที่มีงานวิจัยตรงตัวหาได้ง่าย ส่วนที่เหลือยังอิงบทความสวน/นักจัดสวนเป็นหลัก

### รูปตัวอย่างจริง

ยังไม่ได้ใส่รูปถ่ายจริงของอาการ (เช่น "ใบเหลืองจริงๆ") ในชุดข้อมูลตั้งต้น เพราะรูปที่หาได้ทั่วไปบนอินเทอร์เน็ตส่วนใหญ่ติดลิขสิทธิ์ ไม่สามารถนำมาใช้ในแอปที่มีรายได้ (affiliate) ได้โดยไม่ขออนุญาต ระหว่างที่ยังไม่มีรูปจริง แอปจะโชว์[ภาพวาดประกอบ](public/illustrations.js)แทน ทางเลือกที่ทำได้จริงเพื่อได้รูปจริงมาใช้:

1. **ถ่ายรูปเอง แล้ววางไฟล์ในโปรเจกต์ (แนะนำ, ไม่ต้องแก้ Sheet เลย)** — เวลาเจอเคสจริง (ของต้นตัวเองหรือลูกค้าที่ทักเข้ามาใน OA) ถ่ายเก็บไว้ เซฟเป็น `<resultKey>.jpg` (หรือ `.jpeg`/`.png`/`.webp`) วางไว้ที่ `public/images/` (ดู [public/images/README.md](public/images/README.md)) แล้ว commit + push ขึ้น git ตามปกติ — แอปจะหารูปนี้เจอเองอัตโนมัติ แม่นยำสุดเพราะเป็นเคสจริงของเกรวิลเลียในไทยโดยเฉพาะ
2. **วาง URL ในคอลัมน์ `image` ของแท็บ `Diagnoses`** — ใช้เมื่ออยากชี้ไปรูปที่โฮสต์ไว้ที่อื่นแทน (เช่น Wikimedia Commons ด้านล่าง) วิธีนี้มีความสำคัญเหนือกว่าไฟล์ในข้อ 1 เสมอถ้าใส่ไว้ทั้งคู่
3. **Wikimedia Commons** — มีรูปเกรวิลเลียที่ใช้ได้ฟรีถูกลิขสิทธิ์ (ส่วนใหญ่เป็นรูปต้นปกติ/ดอก ไม่ใช่รูปอาการป่วย) ที่ [Category:Grevillea banksii](https://commons.wikimedia.org/wiki/Category:Grevillea_banksii) — เหมาะใช้เป็นรูป "หน้าตาต้นปกติ" เทียบ ไม่ใช่รูปโรค ต้องเช็ก license ของแต่ละรูปเองก่อนใช้ (ส่วนใหญ่ต้องใส่เครดิตผู้ถ่าย) — ใส่ URL ผ่านวิธีข้อ 2
4. **ซื้อ stock photo** — ถ้าต้องการรูปสวยพร้อมใช้ อาจต้องซื้อสิทธิ์จากเว็บ stock photo เฉพาะทาง — ใส่ URL ผ่านวิธีข้อ 2 เช่นกัน (หรือดาวน์โหลดมาวางเป็นไฟล์ตามข้อ 1)

**ลำดับความสำคัญของรูป**: คอลัมน์ `image` ใน Sheet (ถ้าใส่ไว้) → ไฟล์ใน `public/images/` (ถ้ามี) → ภาพวาดประกอบ (fallback สุดท้าย)

**ใส่รูปที่หน้าคำถาม/ตัวเลือกได้ด้วย** (ไม่ใช่แค่หน้าสรุปผลลัพธ์) — แท็บ `Steps` (คอลัมน์ `image`) ใส่รูปหัวข้อคำถาม และแท็บ `Choices` (คอลัมน์ `image`) ใส่รูป thumbnail แทนไอคอนของตัวเลือกนั้น ทั้งคู่ต้องพิมพ์ path ของไฟล์ลงในชีตเอง (ไม่มีการหาไฟล์อัตโนมัติแบบ `Diagnoses`) — มีตัวอย่างใส่ไว้ให้แล้วจริงที่ [public/images/examples/](public/images/examples/) ลองเปิดแอปดูก่อนได้เลย รายละเอียดเต็มอยู่ที่ [public/images/README.md](public/images/README.md)

### เชื่อม service account

1. ใน Google Cloud สร้าง service account, เปิดใช้ Google Sheets API, สร้าง JSON key
2. แชร์ Sheet ให้กับอีเมล `client_email` ของ service account เป็นสิทธิ์ **Editor**
3. คัดลอกทั้งไฟล์ JSON มาใส่ตัวแปร `GOOGLE_SERVICE_ACCOUNT_JSON` (บรรทัดเดียว)
4. `GOOGLE_SHEET_ID` คือส่วนที่อยู่ระหว่าง `/d/` กับ `/edit` ใน URL ของ Sheet

## 2) ตั้งค่า LINE OA + LIFF

1. สร้าง Provider + Messaging API channel ที่ [LINE Developers Console](https://developers.line.biz/console/)
2. เก็บค่า **Channel access token** (long-lived) → `LINE_CHANNEL_ACCESS_TOKEN`, **Channel secret** → `LINE_CHANNEL_SECRET`
3. Deploy โปรเจกต์นี้ขึ้น Vercel ก่อน (ดูข้อ 3) เพื่อจะได้โดเมน เช่น `https://your-app.vercel.app`
4. ตั้ง Webhook URL ในหน้า Messaging API เป็น `https://your-app.vercel.app/api/webhook` แล้วเปิด "Use webhook"
5. ในแท็บ LIFF ของ channel เดียวกัน สร้างแอป LIFF ใหม่ ชี้ Endpoint URL ไปที่ `https://your-app.vercel.app/`, ขนาด `Full`
6. คัดลอก LIFF ID มาใส่ทั้งใน env var `LIFF_ID` (ฝั่ง webhook ใช้ทักทาย) และในไฟล์ [public/config.js](public/config.js) (ฝั่งหน้าเว็บใช้ `liff.init`)
7. ตั้ง Rich Menu ของ OA ให้ปุ่มหลักเป็น "เช็คอาการต้นเกรวิเลีย" แบบ action type **LIFF** ชี้ไปแอป LIFF นี้ (ผู้ใช้ไม่ต้องพิมพ์อะไรเลย กดปุ่มเดียวเปิดมาเจอคำถามได้ทันที)

## 3) Deploy ขึ้น Vercel

ตั้ง `Grevillea` เป็น Root Directory ของโปรเจกต์ Vercel แล้วเพิ่ม Environment Variables (Production, Preview, Development) ตาม [.env.example](.env.example):

- `GOOGLE_SHEET_ID`
- `GOOGLE_SERVICE_ACCOUNT_JSON`
- `LINE_CHANNEL_ACCESS_TOKEN`
- `LINE_CHANNEL_SECRET`
- `LIFF_ID`

## รันในเครื่อง

คัดลอก `.env.example` เป็น `.env` แล้วใส่ค่าจริง จากนั้น:

```
npm install
node server.mjs
```

เปิด `http://localhost:3000` ได้เลย (ทำงานเป็นหน้าเว็บปกตินอก LINE ได้ด้วย ถ้า `public/config.js` ยังว่างอยู่ — สะดวกตอนแก้ decision tree)

## แผนถัดไป (ยังไม่ทำในรอบนี้)

- **Phase 2**: ทางลัดถ่ายรูปต้นไม้แทนการตอบคำถาม โดยส่งภาพให้ AI vision (เช่น Claude Haiku) วิเคราะห์แล้วแม็ปกลับเป็น `resultKey` เดียวกับ decision tree — ควรจำกัดจำนวนครั้ง/ผู้ใช้/วัน เพื่อคุมต้นทุนแปรผัน
- **Phase 3**: ใช้คอลัมน์ `clicks` ใน `Products` ดูว่าสินค้าไหนถูกกดเยอะ แล้วปรับ mapping สินค้าให้ตรงใจขึ้น

อย่า commit ไฟล์ `.env` หรือ JSON key ของ service account ขึ้น Git เด็ดขาด `.env.example` เป็นแค่ template
