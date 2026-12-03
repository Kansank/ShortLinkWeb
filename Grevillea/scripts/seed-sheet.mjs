import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { google } from 'googleapis';

// One-off setup script: creates the 4 tabs (if missing) and fills them with the decision
// tree from README.md, so the sheet is ready to use without manual typing.
// Run once with: node scripts/seed-sheet.mjs  (or: npm run seed)
// Safe to re-run — it overwrites the same ranges with the same content (idempotent).
//
// Content compiled from: baanlaesuan.com, punbaimarket.com, ultimatebackyard.com.au,
// gardenguides.com (see "ที่มาข้อมูล" in README.md for full source list).

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const envFile = join(root, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const spreadsheetId = process.env.GOOGLE_SHEET_ID;
const rawCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
if (!spreadsheetId || !rawCredentials) {
  console.error('ยังไม่ได้ตั้งค่า GOOGLE_SHEET_ID หรือ GOOGLE_SERVICE_ACCOUNT_JSON ใน .env');
  process.exit(1);
}

const credentials = JSON.parse(rawCredentials);
const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
const sheets = google.sheets({ version: 'v4', auth });

const tabs = {
  Steps: [
    // C (image) is optional — a path to a file under public/images/ or a full URL, shown as
    // a hero photo above the question. Blank = no photo (the usual case). `start` below is
    // seeded with an example path so you can see the mechanism working immediately — see
    // public/images/examples/README.md before replacing it with a real photo.
    ['stepId', 'question', 'image'],
    ['start', 'ต้นเกรวิเลียมีอาการอะไร?', '/images/examples/example-step.svg'],
    ['yellow', 'ใบเหลืองแบบไหน?', ''],
    ['spots', 'จุด/สีดำเป็นแบบไหน?', ''],
    ['pests', 'ลักษณะแมลง/คราบเป็นแบบไหน?', ''],
    ['wilt', 'ดินเป็นยังไง?', ''],
    ['noflower', 'ไม่ออกดอกเพราะอะไร?', ''],
  ],
  Choices: [
    // G (image) is optional, same convention as Steps' image column above — replaces the
    // small icon badge with a real thumbnail when set. Every choice in `start` (step 1) and
    // `yellow` (step 2) is seeded with an example path so you can see the mechanism working
    // immediately on the first two screens — see public/images/examples/README.md.
    ['stepId', 'choiceId', 'label', 'icon', 'nextStepId', 'resultKey', 'image'],
    // start — icon = glyph name rendered by public/icons.js (not emoji)
    ['start', 'c1', 'ใบเหลือง', 'leafYellow', 'yellow', '', '/images/examples/example-choice.svg'],
    ['start', 'c2', 'ใบมีจุด/ดำ หรือกิ่งแห้ง', 'leafSpot', 'spots', '', '/images/examples/choice-start-c2-leaf-spot.svg'],
    ['start', 'c3', 'มีแมลง/คราบเหนียว/ราดำ', 'bug', 'pests', '', '/images/examples/choice-start-c3-pests.svg'],
    ['start', 'c4', 'ปลายใบไหม้แห้งกรอบ', 'leafBurn', '', 'leaf_scorch', '/images/examples/choice-start-c4-leaf-scorch.svg'],
    ['start', 'c5', 'ใบร่วง/ต้นเหี่ยวทั้งต้น', 'wilt', 'wilt', '', '/images/examples/choice-start-c5-wilt.svg'],
    ['start', 'c6', 'ลำต้น/กิ่งมีรูเจาะ มีขุยไม้', 'hole', '', 'stem_borer', '/images/examples/choice-start-c6-stem-borer.svg'],
    ['start', 'c7', 'ต้นไม่ค่อยออกดอก', 'flowerFade', 'noflower', '', '/images/examples/choice-start-c7-no-flower.svg'],
    // yellow
    ['yellow', 'c1', 'เพิ่งออกดอกเสร็จแล้วใบเหลืองตามมา', 'flowerFade', '', 'post_bloom_yellowing', '/images/examples/choice-yellow-c1-post-bloom.svg'],
    ['yellow', 'c2', 'เหลืองทั้งใบ เส้นใบเขียว/ซีดทั่วต้น โตช้า', 'sprout', '', 'nutrient_deficiency', '/images/examples/choice-yellow-c2-nutrient.svg'],
    ['yellow', 'c3', 'เหลืองจากโคนขึ้นไป ดินแฉะมีกลิ่นอับ', 'drop', '', 'root_rot', '/images/examples/choice-yellow-c3-root-rot.svg'],
    ['yellow', 'c4', 'ใบไหม้เกรียมทันทีหลังใส่ปุ๋ย', 'flask', '', 'phosphorus_toxicity', '/images/examples/choice-yellow-c4-phosphorus.svg'],
    ['yellow', 'c5', 'เหลืองซีด ต้นยืดชะลูดหาแสง', 'cloud', '', 'low_light', '/images/examples/choice-yellow-c5-low-light.svg'],
    // spots
    ['spots', 'c1', 'จุดสีเทา/น้ำตาล/ดำกระจายบนใบ ใบในต้นร่วงก่อน', 'leafSpot', '', 'leaf_spot', ''],
    ['spots', 'c2', 'ใบ/กิ่งดำแห้งกรอบ ช่วงหน้าฝนหรือรดน้ำโดนใบ', 'branchDark', '', 'black_leaf_dieback', ''],
    ['spots', 'c3', 'เห็นเชื้อราขาวครีมหรือเห็ดสีน้ำผึ้งที่โคนต้น', 'mushroom', '', 'armillaria_root_rot', ''],
    // pests
    ['pests', 'c1', 'ตัวเล็กสีขาว/น้ำตาลเกาะนิ่งตามกิ่งใบ มีคราบเหนียว', 'cotton', '', 'pests', ''],
    ['pests', 'c2', 'จุดเล็กสีเหลือง มีใยบางใต้ใบ (หน้าแล้ง)', 'web', '', 'spider_mites', ''],
    ['pests', 'c3', 'ใบถูกกัดแหว่งเป็นรู มีตัวหนอน', 'worm', '', 'caterpillars', ''],
    ['pests', 'c4', 'คราบดำเหนียวคล้ายเขม่า ถูออกได้', 'soot', '', 'sooty_mold', ''],
    // wilt
    ['wilt', 'c1', 'ดินแฉะ รดน้ำบ่อย', 'drop', '', 'root_rot', ''],
    ['wilt', 'c2', 'ดินแห้ง โดนแดดจัด', 'sun', '', 'leaf_scorch', ''],
    ['wilt', 'c3', 'เพิ่งย้ายกระถาง/ลงดินใหม่ไม่กี่สัปดาห์ ไม่มีจุด ดินไม่มีกลิ่นเหม็น', 'pot', '', 'transplant_shock', ''],
    // noflower
    ['noflower', 'c1', 'อยู่ในที่ร่ม/แดดไม่เต็มวัน', 'cloud', '', 'low_light', ''],
    ['noflower', 'c2', 'ดินระบายน้ำไม่ดี/แฉะ', 'drop', '', 'root_rot', ''],
    ['noflower', 'c3', 'ใส่ปุ๋ยฟอสฟอรัสสูงเป็นประจำ', 'flask', '', 'phosphorus_toxicity', ''],
  ],
  Diagnoses: [
    // F-J (keywords/seoTitle/metaDescription/articleBody/relatedResultKeys) are new columns for
    // Phase 1 (blog) / Phase 2 (LINE OA keywords) — left blank until that content is written;
    // the app falls back to title/description/careTips when blank (see lib/sheets.js buildTree()).
    ['resultKey', 'title', 'description', 'careTips', 'image', 'keywords', 'seoTitle', 'metaDescription', 'articleBody', 'relatedResultKeys'],
    ['post_bloom_yellowing', 'ใบเหลืองเพราะเพิ่งออกดอกเต็มที่',
      'ต้นทุ่มพลังงานไปกับการออกดอกจนใบเริ่มเหลือง มักเกิดหลังช่วงออกดอกดกๆ ไม่ใช่โรคร้ายแรง',
      'ตัดดอกที่โรยทิ้ง ใส่ปุ๋ยฟอสฟอรัสต่ำบำรุงใบตามฉลาก (ดูวิธีเลือกสูตรปุ๋ยในหัวข้อ "ขาดธาตุอาหารทั่วไป") รดน้ำสม่ำเสมอไม่ให้แฉะ และพรวนดินให้โปร่ง', '', '', '', '', '', ''],
    ['nutrient_deficiency', 'ขาดธาตุอาหารทั่วไป (ระวังเลือกปุ๋ยฟอสฟอรัสต่ำ)',
      'ใบอ่อนเหลืองซีดทั้งใบหรือทั่วต้น เส้นใบยังเขียวอยู่ ต้นโตช้ากว่าปกติ มักเกิดจากดินขาดสารอาหาร แต่เกรวิลเลียเป็นไม้วงศ์ Proteaceae ที่มีรากแบบ proteoid root ดูดฟอสฟอรัสจากดินได้มีประสิทธิภาพเกินพืชทั่วไป ปุ๋ยเคมีสูตรทั่วไปที่ใช้กับไม้ดอกไม้ประดับอื่นจึงอาจมีฟอสฟอรัสสูงเกินไปสำหรับต้นนี้โดยเฉพาะ',
      'เลือกปุ๋ยที่ตัวกลาง (ฟอสฟอรัส) ต่ำ — ตัวเลขบนถุงปุ๋ยไทยเป็นฟอสฟอรัสรูป P2O5 ไม่ใช่ฟอสฟอรัสแท้ (คูณด้วย ~0.44 จึงจะได้ฟอสฟอรัสแท้) ควรเลือกสูตรที่ตัวกลางต่ำกว่า 5-7 เช่น 15-3-15 หรือ 12-4-16 หรือปุ๋ยสำหรับไม้ออสเตรเลียนเนทีฟ/โปรเทียโดยเฉพาะ หลีกเลี่ยงสูตรเข้มข้นทั่วไปอย่าง 16-16-16 หรือ 15-15-15 เสริมธาตุอาหารรอง (TE) และปุ๋ยอินทรีย์ได้ตามปกติ', '', '', '', '', '', ''],
    ['root_rot', 'รากเน่าจากเชื้อราในดิน (น้ำขัง/ระบายน้ำไม่ดี)',
      'ดินแฉะระบายน้ำไม่ดีหรือรดน้ำมากเกินไปทำให้รากขาดออกซิเจนและเชื้อราในดินเข้าทำลายราก อาการคือใบเหลืองจากโคนขึ้นไป ดินมีกลิ่นอับ ต้นไม่แตกยอดใหม่ งานวิจัยพืชพื้นเมืองออสเตรเลียพบว่าสกุลเกรวิลเลียโดยรวมทนทานต่อเชื้อรากลุ่มนี้ได้ดีกว่าพืชตระกูลเดียวกันหลายสกุล (เช่น Banksia) แต่ดินแฉะระบายน้ำไม่ดียังเป็นความเสี่ยงจริงเสมอ ถ้าปล่อยไว้อาจลามจนต้นตายทั้งต้น',
      'หยุดรดน้ำทันทีและย้ายไปที่ระบายอากาศดี ปรับปรุงดินให้ระบายน้ำดีขึ้นหรือยกโคนต้น ตัดรากที่เน่าออก และรดสารป้องกันเชื้อรากลุ่มเมทาแลกซิลที่โคนต้นตามฉลาก ป้องกันไว้ก่อนดีที่สุดด้วยดินปลูกระบายน้ำดีตั้งแต่แรกปลูก', '', '', '', '', '', ''],
    ['phosphorus_toxicity', 'พิษจากปุ๋ยฟอสฟอรัสสูงเกินไป (จุดอ่อนเฉพาะของเกรวิลเลีย)',
      'เกรวิลเลียอยู่ในวงศ์ Proteaceae ซึ่งวิวัฒนาการในดินออสเตรเลียที่ขาดฟอสฟอรัสอย่างรุนแรงมานาน รากจึงมีโครงสร้างพิเศษ (proteoid/cluster root) ดูดซับฟอสฟอรัสได้มีประสิทธิภาพสูงผิดปกติ เมื่อได้รับปุ๋ยฟอสฟอรัสสูงแบบพืชทั่วไปจะดูดเข้าไปมากเกินจนเป็นพิษ ใบไหม้เกรียมเฉียบพลันและต้นทรุดโทรมถึงตายได้ กว่าจะสังเกตอาการมักสายเกินแก้ ความไวอาจต่างกันตามสายพันธุ์ (พันธุ์ออสเตรเลียตะวันตกไวที่สุด ส่วน G. robusta/G. banksii ซึ่งเป็นต้นตระกูลของพันธุ์หลักที่ปลูกในไทยมาจากออสเตรเลียตะวันออกซึ่งมักทนได้มากกว่าเล็กน้อย แต่ก็ยังต้องระวัง)',
      'หยุดปุ๋ยฟอสฟอรัสสูงทันที เลือกปุ๋ยตัวกลางต่ำกว่า 5-7 (สูตรไทยแบบ P2O5) หรือฟอสฟอรัสแท้ไม่เกิน 2-3% และเว้นระยะการใส่ปุ๋ยให้ห่างขึ้น ถ้าหาปุ๋ยสูตรเฉพาะสำหรับไม้ออสเตรเลียนเนทีฟ/โปรเทียได้จะปลอดภัยที่สุด', '', '', '', '', '', 'iron_chlorosis'],
    ['low_light', 'แสงไม่เพียงพอ',
      'ต้นได้รับแสงแดดไม่เต็มวัน ทำให้ใบซีดเหลือง ต้นยืดชะลูดหาแสง และไม่ค่อยออกดอก เกรวิลเลียเป็นไม้ที่ต้องการแดดจัดเกือบตลอดวันจึงจะสมบูรณ์',
      'ย้ายกระถางหรือปลูกในตำแหน่งที่ได้แดดเต็มวัน ตัดแต่งทรงพุ่มให้โปร่งเพื่อรับแสงทั่วถึง', '', '', '', '', '', ''],
    ['leaf_spot', 'โรคใบจุด',
      'เกิดจากเชื้อราหลายชนิดที่มีรายงานพบในเกรวิลเลีย เช่น กลุ่มแอนแทรคโนส Colletotrichum และเชื้อใบจุดอย่าง Cercospora ทำให้เกิดจุดสีเทา น้ำตาล หรือดำกระจายบนใบ ใบด้านในทรงพุ่มมักร่วงก่อน พบมากในพื้นที่ชื้นและอากาศถ่ายเทไม่ดี',
      'ตัดใบที่เป็นโรคทิ้ง เว้นระยะปลูกให้ลมผ่านสะดวก และฉีดสารป้องกันเชื้อรา เช่น แมนโคเซบหรือคลอโรทาโลนิลตามฉลาก', '', '', '', '', '', ''],
    ['black_leaf_dieback', 'ใบดำ กิ่งแห้งกรอบ',
      'ใบเริ่มแห้งเหลือง ปลายใบม้วน กิ่งเปลี่ยนเป็นสีเข้มและกรอบ มักมาจากเชื้อราช่วงอากาศชื้น รดน้ำโดนใบบ่อย ใส่ปุ๋ยเข้มข้นเกินไป หรือช่วงเปลี่ยนฤดู',
      'ตัดกิ่งที่เป็นโรคด้วยกรรไกรที่ฆ่าเชื้อแล้ว ฉีดสารชีวภัณฑ์ไตรโคเดอร์มาสลับวัน และรดน้ำที่โคนต้นเท่านั้น หลีกเลี่ยงรดน้ำโดนใบช่วงอากาศชื้น', '', '', '', '', '', ''],
    ['armillaria_root_rot', 'รากเน่าจากเชื้อรา Armillaria (พบไม่บ่อยแต่รุนแรง)',
      'สังเกตเห็นแผ่นเชื้อราสีขาวครีมใต้เปลือกที่โคนต้น หรือเห็ดสีน้ำผึ้งขึ้นเป็นกลุ่มที่โคนต้น ใบเหลืองซีดและกิ่งทยอยแห้งตาย เชื้อชนิดนี้ไม่ตอบสนองต่อสารเคมีฆ่าเชื้อราทั่วไปและอาจทำให้ต้นตายภายใน 1-2 ปี',
      'ยังไม่มีสารเคมีที่ได้ผลชัดเจน วิธีที่พอช่วยได้คือเปิดหน้าดินรอบโคนต้นให้ตากอากาศแห้งหลายเดือน และปรับปรุงดินให้ระบายน้ำดีที่สุด หากลุกลามมากแนะนำปรึกษาผู้เชี่ยวชาญด้านโรคพืชโดยตรง', '', '', '', '', '', ''],
    ['pests', 'เพลี้ยแป้ง/เพลี้ยหอย',
      'แมลงตัวเล็กสีขาวหรือน้ำตาลเกาะนิ่งตามใบและกิ่ง ดูดน้ำเลี้ยงทำให้ต้นโทรม และขับถ่ายน้ำหวานเหนียวจนเกิดราดำตามมา',
      'ฉีดล้างด้วยน้ำแรงๆ ก่อน ตามด้วยน้ำมันสะเดาหรือน้ำสบู่ทุก 5-7 วัน หากระบาดหนักใช้สารกำจัดแมลงกลุ่มระบบตามฉลาก และตัดกิ่งที่ระบาดหนักทิ้ง', '', '', '', '', '', ''],
    ['spider_mites', 'ไรแดง',
      'ตัวเล็กมากจนแทบมองไม่เห็น สังเกตจากจุดเหลืองซีดเล็กๆ กระจายบนใบและใยบางๆ ใต้ใบ พบมากในช่วงอากาศแห้งร้อน',
      'เพิ่มความชื้นด้วยการฉีดน้ำใต้ใบเป็นประจำ และใช้สารกำจัดไรแดงตามฉลากหากระบาดหนัก', '', '', '', '', '', ''],
    ['caterpillars', 'หนอนกัดกินใบ',
      'ใบถูกกัดแหว่งเป็นรูหรือขาดเป็นชิ้นๆ พบตัวหนอนหรือมูลหนอนตามใบ ศัตรูพืชที่มีงานวิจัยยืนยันชัดเจนที่สุดสำหรับเกรวิลเลียในออสเตรเลียคือหนอนผีเสื้อกลางคืน "Grevillea Looper" (Oenochroma vinaria) ซึ่งพรางตัวเป็นกิ่งไม้เมื่อไม่เคลื่อนไหว หากระบาดหนักอาจทำให้ใบร่วงเกือบทั้งต้น',
      'จับหนอนออกด้วยมือหากพบจำนวนน้อย หรือฉีดพ่นเชื้อ Bacillus thuringiensis (บีที) หรือสารกำจัดหนอนตามฉลากหากระบาดมาก', '', '', '', '', '', ''],
    ['sooty_mold', 'ราดำ',
      'คราบดำคล้ายเขม่าเคลือบผิวใบ เกิดจากเชื้อราที่ขึ้นบนน้ำหวานที่แมลงปากดูด (เพลี้ยแป้ง/เพลี้ยหอย/เพลี้ยอ่อน) ขับถ่ายไว้ ไม่ทำร้ายต้นโดยตรงแต่บังแสงสังเคราะห์',
      'กำจัดแมลงต้นเหตุก่อนเป็นอันดับแรก แล้วล้างใบด้วยน้ำสบู่อ่อนๆ หรือน้ำแรงๆ เพื่อเช็ดคราบราดำออก', '', '', '', '', '', ''],
    ['leaf_scorch', 'ใบไหม้จากแดด/ขาดน้ำ',
      'ปลายใบหรือขอบใบแห้งกรอบเป็นสีน้ำตาล มักเกิดจากแดดจัดเกินไปในช่วงที่ต้นยังตั้งตัวไม่ดี หรือรดน้ำไม่สม่ำเสมอโดยเฉพาะหน้าแล้ง',
      'พรางแสงช่วงบ่ายในช่วงแรกหลังปลูก รดน้ำให้สม่ำเสมอโดยเฉพาะหน้าแล้ง และคลุมดินด้วยวัสดุคลุมดินเพื่อรักษาความชื้น', '', '', '', '', '', ''],
    ['stem_borer', 'หนอนเจาะลำต้น/กิ่ง',
      'พบรูเจาะเล็กๆ ที่ลำต้นหรือกิ่ง มีขุยไม้หรือมูลแมลงเป็นผงติดอยู่ปากรู กิ่งส่วนปลายจากรูเจาะมักแห้งตายเป็นจุดๆ',
      'ตัดกิ่งที่ถูกทำลายมากออกและเผาทำลาย ฉีดสารกำจัดแมลงเข้าไปในรูเจาะโดยตรงตามฉลาก และทาปูนขาวหรือสารป้องกันที่โคนต้นเพื่อป้องกันการเจาะซ้ำ', '', '', '', '', '', ''],
    ['transplant_shock', 'ต้นเหี่ยวจากการย้ายปลูกใหม่ (Transplant Shock)',
      'ใบเหี่ยว/ใบร่วง/ใบตกภายในไม่กี่สัปดาห์แรกหลังย้ายกระถางหรือลงดินใหม่ ไม่มีจุด ไม่มีกลิ่นดินเหม็น มักหายเองถ้าดูแลถูกวิธีช่วงตั้งตัว รากฝอยของเกรวิลเลียเป็นรากผิวดิน (proteoid root) และไม่พึ่งพาเชื้อรา mycorrhiza เหมือนพืชทั่วไป จึงต้องสร้างระบบรากดูดอาหารขึ้นใหม่เกือบทั้งหมดหลังย้าย',
      'ปลูกบนโคกดินยกสูงให้ระบายน้ำดี แช่รากให้ชุ่มก่อนปลูก รบกวนตุ้มรากให้น้อยที่สุด พรางแสง 2-3 สัปดาห์แรก ไม่ใส่ปุ๋ยตอนปลูก รดน้ำลึกแต่ปล่อยผิวดินแห้งสลับ (ห้ามแฉะ)', '', 'ใบเหี่ยวหลังย้ายปลูก,เพิ่งย้ายกระถางใบเหี่ยว,ต้นเหี่ยวหลังลงดินใหม่,ใบร่วงหลังย้ายต้น,ปลูกใหม่ใบเหี่ยว', '', '', '', ''],
  ],
  Products: [
    ['key', 'resultKey', 'name', 'shopeeUrl', 'image', 'priceNote', 'clicks'],
    ['p1', 'post_bloom_yellowing', 'ปุ๋ยฟอสฟอรัสต่ำสูตรบำรุงใบ (P2O5 ต่ำกว่า 5)', 'https://s.shopee.co.th/xxxxxxx', '', '~70 บาท', 0],
    ['p2', 'nutrient_deficiency', 'ปุ๋ยฟอสฟอรัสต่ำเร่งใบพร้อมธาตุรอง (TE)', 'https://s.shopee.co.th/xxxxxxx', '', '~75 บาท', 0],
    ['p3', 'root_rot', 'สารป้องกันเชื้อรา เมทาแลกซิล', 'https://s.shopee.co.th/xxxxxxx', '', '~110 บาท', 0],
    ['p4', 'phosphorus_toxicity', 'ปุ๋ยละลายช้าสูตรฟอสฟอรัสต่ำสำหรับไม้ออสเตรเลียนเนทีฟ/โปรเทีย', 'https://s.shopee.co.th/xxxxxxx', '', '~180 บาท', 0],
    ['p5', 'low_light', 'ปุ๋ยเร่งดอกสูตรโพแทสเซียมสูง', 'https://s.shopee.co.th/xxxxxxx', '', '~85 บาท', 0],
    ['p6', 'leaf_spot', 'สารป้องกันเชื้อรา แมนโคเซบ', 'https://s.shopee.co.th/xxxxxxx', '', '~90 บาท', 0],
    ['p7', 'black_leaf_dieback', 'เชื้อไตรโคเดอร์มาป้องกันเชื้อรา', 'https://s.shopee.co.th/xxxxxxx', '', '~95 บาท', 0],
    ['p8', 'armillaria_root_rot', 'ดินปลูกสูตรระบายน้ำดีพิเศษ', 'https://s.shopee.co.th/xxxxxxx', '', '~120 บาท', 0],
    ['p9', 'pests', 'น้ำมันสะเดาไล่แมลง', 'https://s.shopee.co.th/xxxxxxx', '', '~89 บาท', 0],
    ['p10', 'spider_mites', 'สารกำจัดไรแดง', 'https://s.shopee.co.th/xxxxxxx', '', '~130 บาท', 0],
    ['p11', 'caterpillars', 'สารชีวภัณฑ์บีทีกำจัดหนอน', 'https://s.shopee.co.th/xxxxxxx', '', '~95 บาท', 0],
    ['p12', 'sooty_mold', 'น้ำยาล้างใบ/สบู่กำจัดแมลง', 'https://s.shopee.co.th/xxxxxxx', '', '~80 บาท', 0],
    ['p13', 'leaf_scorch', 'ตาข่ายพรางแสง 60%', 'https://s.shopee.co.th/xxxxxxx', '', '~150 บาท', 0],
    ['p14', 'stem_borer', 'สารกำจัดแมลงชนิดดูดซึม', 'https://s.shopee.co.th/xxxxxxx', '', '~140 บาท', 0],
    ['p15', 'transplant_shock', 'ฮอร์โมนเร่งราก NAA/IBA สำหรับไม้ย้ายปลูก', 'https://s.shopee.co.th/xxxxxxx', '', '~65 บาท', 0],
  ],
};

async function ensureTabs(existingTitles) {
  const missing = Object.keys(tabs).filter(name => !existingTitles.includes(name));
  if (!missing.length) return;
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: { requests: missing.map(title => ({ addSheet: { properties: { title } } })) },
  });
  console.log(`สร้างแท็บใหม่: ${missing.join(', ')}`);
}

function colLetter(index) { return String.fromCharCode('A'.charCodeAt(0) + index); } // fine up to 26 cols

async function writeTab(name, rows) {
  const lastCol = colLetter(rows[0].length - 1);
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `'${name}'!A1:${lastCol}${rows.length}`,
    valueInputOption: 'RAW',
    requestBody: { values: rows },
  });
  console.log(`เขียนข้อมูลลงแท็บ ${name} (${rows.length - 1} แถว)`);
}

async function main() {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const existingTitles = meta.data.sheets.map(s => s.properties.title);
  await ensureTabs(existingTitles);
  for (const [name, rows] of Object.entries(tabs)) await writeTab(name, rows);
  console.log('\nเสร็จแล้ว! เปิด Google Sheet เพื่อตรวจสอบ แล้วแทนที่ shopeeUrl ทั้ง 14 แถวในแท็บ Products ด้วยลิงก์ affiliate จริง');
}

main().catch(error => { console.error('เกิดข้อผิดพลาด:', error.message); process.exit(1); });
