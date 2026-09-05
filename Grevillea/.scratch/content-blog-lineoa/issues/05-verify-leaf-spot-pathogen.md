Type: research
Status: resolved

## Question

Ticket 01 (รอบสอง) พบว่าอาการ `leaf_spot` ที่มีอยู่แล้วในระบบ (ดู [scripts/seed-sheet.mjs](../../../scripts/seed-sheet.mjs)) อ้างว่าเกิดจากเชื้อรา Cercospora/Phyllosticta/"cinnamon fungus" — แต่**ไม่พบแหล่งปฐมภูมิยืนยันเชื้อเหล่านี้บน Grevillea เลย** เป็นข้อมูลที่มาจากเว็บสวนทั่วไปกลุ่มเดียวกับที่เคยทำให้เข้าใจผิดเรื่อง Phytophthora cinnamomi มาก่อน (ดู README "ที่มาข้อมูลอาการ/วิธีดูแล" ที่แก้ไปแล้วครั้งหนึ่ง)

หาแหล่งปฐมภูมิ/สถาบัน (คล้ายที่ ticket 01 หาให้ `canker_dieback`/`pink_disease`) ว่าเชื้อราใบจุดตัวจริงที่มีรายงานยืนยันบน *Grevillea robusta*/*G. banksii* คืออะไร — ถ้าหาไม่เจอเชื้อที่ยืนยันได้เจาะจง ให้เสนอว่าควรเขียนคำอธิบายอาการนี้แบบไม่ระบุชื่อเชื้อ (บอกแค่ลักษณะอาการที่สังเกตได้และวิธีดูแลทั่วไป) แทนการอ้างชื่อเชื้อที่ยืนยันไม่ได้

## Answer

**สรุปสั้น:** พบเชื้อราตัวหนึ่งที่ยืนยันได้เจาะจงกว่า *Cercospora*/*Phyllosticta*/"cinnamon fungus" มาก คือ ***Amphichaeta grevilleae*** (มีรายงานอิสระ 2 แหล่งสถาบันที่สืบไปถึงงานวิจัยตั้งต้นเดียวกัน) แต่ยังมีข้อจำกัดสำคัญ (สปีชีส์นี้บรรยายจาก**ต้นกล้าในเรือนเพาะชำ**ไม่ใช่ต้นโตในสวน, สถานะอนุกรมวิธานปัจจุบันตรวจสอบไม่ได้เพราะเป็นชื่อเก่าปี 1950) จึงแนะนำให้ **เขียนคำอธิบายอาการแบบเน้นลักษณะที่สังเกตได้เป็นหลัก + กล่าวถึงชื่อเชื้อนี้แบบมีเงื่อนไขชัดเจน** แทนการฟันธงว่าเป็น Cercospora/Phyllosticta/"cinnamon fungus" อย่างที่ blog สวนทั่วไปทำ

**Confidence rubric** — ใช้เกณฑ์เดียวกับ [01-research-notes.md](01-research-notes.md): High = primary peer-reviewed / สถาบันปฐมภูมิ (PROSEA, EPPO, USDA Forest Service ฯลฯ), Medium-High = พืชสวนเฉพาะทางที่น่าเชื่อถือ, Medium = สถาบันทั่วไปอนุมานมาที่เกรวิลเลีย, Low = บล็อกสวนทั่วไป/ไม่มีการอ้างอิง

### 1. *Amphichaeta grevilleae* — ผู้ท้าชิงที่ดีที่สุดที่หาได้ แต่ขอบเขตแคบกว่าที่คิด

**คำอธิบายเชื้อดั้งเดิม (primary):** Loos, C.A. (1950). สปีชีส์ใหม่ *Amphichaeta grevilleae* n.sp. ถูกบรรยายจาก**ต้นกล้า (seedlings) ของ *Grevillea robusta*** ที่ Tea Research Institute of Ceylon ตีพิมพ์ใน *Transactions of the British Mycological Society* 33(1–2): 40–42 — นี่คือ primary taxonomic paper ที่ระบุ *G. robusta* เป็น type host ตรงตัว

**ยืนยันซ้ำโดย 2 แหล่งสถาบันอิสระ จากคนละประเทศ:**
- **PROSEA** (Plant Resources of South-East Asia — แหล่ง High confidence ที่โปรเจกต์นี้ใช้อยู่แล้วใน README และ 01-research-notes.md): "Fungi such as *Amphichaeta grevilleae*, *Cercospora* sp. and *Phyllosticta* sp. have been observed to cause considerable damage to leaves and stems of young plants **in Sri Lanka, particularly if they are overwatered in the nursery**." (https://prosea.prota4u.org/view.aspx?id=3015)
- **USDA Forest Service** — Skolmen, R.G., monograph "*Grevillea robusta* A. Cunn. (Silk-oak)" ในชุด Agriculture Handbook ของ USDA Forest Service Southern/Pacific Research Station (สถาบันปฐมภูมิระดับเดียวกับที่ใช้อ้างอิงในโปรเจกต์นี้): "**In India**, *Amphichaeta grevilleae* is a serious leaf spot and defoliating disease... kills young plants" และแยกกันระบุว่า "*Corticium salmonicolor* causes serious dieback" ในอินเดียเช่นกัน (https://www.srs.fs.usda.gov/pubs/misc/ag_654/volume_2/grevillea/robusta.htm)

การที่แหล่งสถาบันจากศรีลังกา (PROSEA) และอินเดีย (USDA/Skolmen) ต่างพูดถึงเชื้อชื่อเดียวกันบน *G. robusta* โดยไม่ได้อ้างอิงกันเอง ทำให้ความมั่นใจว่า "เชื้อนี้มีจริงและทำให้ใบจุด/ใบร่วงบน *G. robusta* จริง" ค่อนข้างสูง — **Confidence: Medium-High**

**ข้อจำกัดที่ต้องระวัง (เหตุผลที่ไม่ให้ High เต็ม):**
1. **ทั้งสองแหล่งพูดถึงต้นกล้า/เรือนเพาะชำที่รดน้ำมากเกินไปเท่านั้น** ไม่ใช่ต้นโตในสวนบ้านแบบที่แอปนี้เจอ (การ generalize ไปยังต้นโตกลางแจ้งเป็นการอนุมาน ไม่ใช่ข้อเท็จจริงที่มีรายงานตรง)
2. **ไม่พบสถานะอนุกรมวิธานปัจจุบันของสกุล *Amphichaeta*** — ชื่อนี้บรรยายปี 1950 เป็นยุคก่อนโมเลกุล เชื้อรากลุ่ม coelomycete จำนวนมากถูกจัดหมวดใหม่/เปลี่ยนชื่อสกุลไปแล้วในช่วง 20 ปีที่ผ่านมา ค้น Index Fungorum/MycoBank ไม่พบข้อมูลปัจจุบันของชื่อนี้ในการค้นรอบนี้ — **จึงไม่ควรใช้ชื่อนี้เป็น "ชื่อวิทยาศาสตร์ที่แน่นอน" แบบไม่มีเงื่อนไข** ควรระบุว่า "มีรายงานในอดีตชื่อนี้" มากกว่าฟันธง
3. ทั้งสองแหล่งพูดถึงอินเดีย/ศรีลังกา ไม่ใช่ไทยหรือ Southeast Asia เขตร้อนชื้นแบบเดียวกับที่แอปนี้เล็ง — ใกล้เคียงกว่า Cercospora/Phyllosticta/"cinnamon fungus" ที่ไม่มีรายงานภูมิภาคใดเลยก็จริง แต่ไม่ใช่รายงานจากไทยโดยตรง

### 2. *Cercospora* sp. / *Phyllosticta* sp. — มีที่มาจริง (ไม่ใช่กุ)  แต่ยืนยันได้แค่ระดับสกุล ไม่ใช่สปีชีส์

จุดสำคัญที่ค้นพบรอบนี้: ประโยคของ PROSEA ข้างบนพูดถึง **Amphichaeta grevilleae, Cercospora sp. และ Phyllosticta sp. ในประโยคเดียวกัน** แปลว่าเนื้อหาเดิมใน `seed-sheet.mjs` ที่พูดถึง Cercospora **ไม่ได้ลอยมาจากอากาศ** มันน่าจะสืบเชื้อสายมาจาก PROSEA (ทางตรงหรือทางอ้อมผ่านเว็บสวนที่ไปอ่าน PROSEA ต่อ) แต่:
- PROSEA เองก็ระบุแค่ "sp." (ไม่ทราบชนิด) ไม่ได้ยืนยันสปีชีส์เจาะจง
- สโคปเดียวกับข้อ 1: ต้นกล้าเรือนเพาะชำที่รดน้ำเกิน ไม่ใช่ต้นโตในสวน
- ค้นหา CABI/Index Fungorum ไม่พบสปีชีส์ *Cercospora* หรือ *Phyllosticta* ที่บรรยายจาก *Grevillea* โดยตรง (ต่างจาก *Amphichaeta grevilleae* ที่มีชื่อสปีชีส์ระบุเจาะจงและมี type host)

**Confidence: Medium** สำหรับ "เชื้อกลุ่ม Cercospora/Phyllosticta เคยถูกสังเกตบนต้นกล้า" (มีที่มาจาก PROSEA) แต่ **Low** สำหรับการอ้างว่าเป็น "เชื้อใบจุดตัวจริง" ของต้นโตแบบที่ blog ทั่วไปเขียน

### 3. *Colletotrichum grevilleae* — สปีชีส์ตั้งชื่อตามเกรวิลเลียจริง แต่เป็นโรครากเน่า ไม่ใช่ใบจุด

พบว่ามีสปีชีส์ *Colletotrichum grevilleae* (Liu, Damm, L. Cai & Crous — อยู่ใน *C. gloeosporioides* species complex, Weir et al. 2012, *Studies in Mycology* 73) ซึ่งตั้งชื่อสปีชีส์ตาม type host คือ *Grevillea* sp. (สายพันธุ์ไม่ระบุ, อิตาลี) ยืนยันจาก ex-type strain CBS 132879 ที่ปรากฏเป็น reference sequence ใน Guarnaccia et al. (2020) *Journal of Plant Pathology* (https://doi.org/10.1007/s42161-020-00684-2) — แต่เชื้อนี้ถูกบรรยายว่าเป็น**สาเหตุโรครากและโคนเน่า (root and collar rot)** ของเกรวิลเลีย ไม่ใช่ใบจุด และภายหลังพบว่าเชื้อชนิดนี้ก่อโรคใบไหม้บนพืชอื่นที่ไม่เกี่ยวข้องเลย (ปาล์มทอง *Dypsis lutescens* ในเม็กซิโก) แสดงว่า host range กว้าง ไม่ specific ต่อ Grevillea จริง — **สรุป: เชื้อนี้ยืนยันโรคของเกรวิลเลียได้จริง (Confidence: Medium-High) แต่ควรอ้างอิงไว้ที่อาการ `root_rot` ไม่ใช่ `leaf_spot`** และไม่ได้ช่วยยืนยันคำว่า "กลุ่มแอนแทรคโนส Colletotrichum" ที่ seed-sheet.mjs ใช้อธิบาย `leaf_spot` อยู่ตอนนี้

### 4. EPPO — แหล่งอ้างอิงหลักของ ticket ก่อนหน้า ไม่มีเชื้อใบจุดเลย

EPPO Global Database host record สำหรับ *G. robusta* (GRERO, https://gd.eppo.int/taxon/GRERO/pests) ซึ่งเป็นแหล่งที่ ticket 01 ใช้ยืนยัน `canker_dieback`/`termites` ได้ผลดี **มีเชื้อราเพียงชนิดเดียวคือ *Diplodia africana*** (Giambra et al. 2019, *Phytopathologia Mediterranea* 58(3): 671–677, รายงานแรกที่ปาแลร์โม ซิซิลี) ซึ่งเป็นเชื้อ**แผลเน่าที่ลำต้น/กิ่ง (canker)** ไม่ใช่ใบจุด — **EPPO ไม่ยืนยันเชื้อใบจุดใดๆ บน *G. robusta* เลย** นี่คือช่องว่างสำคัญที่ควรบันทึกไว้ตรงๆ

### 5. "Cinnamon fungus" — ไม่ใช่ชื่อเชื้อราจริง ต้องตัดทิ้ง

"Cinnamon fungus" ไม่ใช่คำศัพท์ทางวิทยาไมโค — เป็นชื่อสามัญของ ***Phytophthora cinnamomi*** ในภาษาพูดออสเตรเลีย ซึ่งเป็นเชื้อที่ README ได้แก้ไขไปแล้วว่าเกรวิลเลียทนทานกว่าสกุลอื่นในวงศ์เดียวกันมาก (งานวิจัยที่ ticket ก่อนอ้างไว้แล้ว) การที่ blog สวนบางเว็บใช้คำนี้กับอาการใบจุดเป็นการสับสนชื่อเชื้อกันเอง **ควรตัดคำนี้ออกจากเนื้อหาโดยสิ้นเชิง**

### คำแนะนำสำหรับ `leaf_spot`

**อย่าฟันธงชื่อ Cercospora/Phyllosticta/"cinnamon fungus" เหมือนเดิม** — เปลี่ยนแนวการเขียนเป็น:

1. **นำด้วยลักษณะอาการที่สังเกตได้** (จุดสีเทา/น้ำตาล/ดำกระจายบนใบ ใบในทรงพุ่มร่วงก่อน พบมากในพื้นที่ชื้นอากาศถ่ายเทไม่ดี) เป็นตัวตั้งหลักของคำอธิบาย ไม่ใช่ชื่อเชื้อ
2. ถ้าจะกล่าวถึงชื่อเชื้อ ให้ใช้ ***Amphichaeta grevilleae*** เป็นหลัก (ดีที่สุดที่หาได้) แต่ใส่เงื่อนไขให้ชัดว่า "มีรายงานเก่าจากต้นกล้าเรือนเพาะชำในศรีลังกาและอินเดีย ยังไม่มีรายงานยืนยันในต้นโตหรือในไทยโดยตรง" — ห้ามเขียนเหมือนเป็นข้อเท็จจริงที่ปิดคดีแล้ว
3. อาจกล่าวถึง Cercospora/Phyllosticta ได้ในระดับ "เชื้อราสกุลอื่นที่อาจร่วมด้วย" แบบไม่ระบุสปีชีส์ (ตาม PROSEA) แต่ห้ามอ้างว่าเป็นสาเหตุที่ยืนยันแล้ว
4. ตัดคำว่า "cinnamon fungus" และคำว่า "กลุ่มแอนแทรคโนส Colletotrichum" ออกจากคำอธิบาย `leaf_spot` — ถ้าจะเก็บ Colletotrichum ไว้ในระบบ ควรย้ายไปเชื่อมกับ `root_rot` แทน (ดูข้อ 3) เพราะสปีชีส์ที่ยืนยันได้จริงบนเกรวิลเลีย (*C. grevilleae*) เป็นโรครากเน่า ไม่ใช่ใบจุด
5. คำแนะนำการดูแล (ตัดใบเป็นโรคทิ้ง, เว้นระยะให้ลมผ่าน, ใช้สารป้องกันเชื้อราตามฉลาก) ยังใช้ได้เหมือนเดิมเพราะเป็นหลักการทั่วไปที่ไม่ผูกกับชื่อเชื้อเจาะจง ไม่ต้องแก้

**Confidence โดยรวมของคำแนะนำนี้: Medium** — มีเชื้อชื่อเจาะจงที่ดีกว่าเดิมมากให้ใช้อ้างอิง (*Amphichaeta grevilleae*, Medium-High) แต่ scope แคบกว่าที่อาการในแอปครอบคลุม (ต้นกล้า vs ต้นโต, อินเดีย/ศรีลังกา vs ไทย) จึงยังไม่ควรฟันธงว่าเป็นสาเหตุแน่นอนของทุกเคสใบจุดที่ผู้ใช้แอปจะเจอ

### Sources

**Primary/สถาบัน**
- Loos, C.A. (1950). *Amphichaeta grevilleae* n.sp. *Transactions of the British Mycological Society* 33(1–2): 40–42. (อธิบายจากต้นกล้า *G. robusta*, Tea Research Institute of Ceylon)
- PROSEA — *Grevillea robusta*. https://prosea.prota4u.org/view.aspx?id=3015
- Skolmen, R.G. *Grevillea robusta* A. Cunn. (Silk-oak). USDA Forest Service. https://www.srs.fs.usda.gov/pubs/misc/ag_654/volume_2/grevillea/robusta.htm
- EPPO Global Database — host record GRERO (*Grevillea robusta*). https://gd.eppo.int/taxon/GRERO/pests
- Giambra, S. et al. (2019). First report of *Diplodia africana* on *Grevillea robusta*. *Phytopathologia Mediterranea* 58(3): 671–677.
- Weir, B.S., Johnston, P.R., Damm, U. (2012). The *Colletotrichum gloeosporioides* species complex (รวมคำบรรยาย *C. grevilleae*). *Studies in Mycology* 73: 115–180.
- Guarnaccia, V. et al. (2020). *Colletotrichum* spp. causing anthracnose on ornamental plants in northern Italy. *Journal of Plant Pathology*. https://doi.org/10.1007/s42161-020-00684-2 (ตาราง reference isolate ยืนยัน ex-type CBS 132879 = *C. grevilleae* จาก *Grevillea* sp.)

**อ้างอิงย้อนกลับ (มาตรฐานเดียวกับ ticket 01)**
- [01-research-notes.md](01-research-notes.md) — confidence rubric และการปฏิเสธ Cercospora/Phyllosticta/"cinnamon fungus" รอบก่อนหน้า
