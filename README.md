# JAYJOD เจจด — v1.2.1

JAYJOD is a static, offline-first expense tracker for two people. No backend, no CDN, no build step.

## Deploy GitHub Pages
1. Extract ZIP and upload all files at repository root (including `.nojekyll`).
2. Settings > Pages > Deploy from a branch > main / root > Save.
3. Open the HTTPS Pages URL. On iOS: Safari > Share > Add to Home Screen. On Android: Chrome menu > Install app / Add to Home screen. Open online once so the service worker can cache assets.
4. For local testing, run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000`. Do not open using file://.

## Usage
- Settings: edit names (initial placeholders เจ / หวาน), payment accounts, owners and card closing days. The initial card days are unset because actual dates are not known.
- Add a transaction with purchase date, account, actual payer and allocation. Equal split gives the first person the extra satang if needed. Custom specifies first person's amount, second gets the remainder. Percent is first person's percent. Units assume equal unit prices; unequal-price items use custom amount.
- Monthly summary uses purchase dates. Card view uses previous closing date + 1 through selected month's closing date; days beyond month's length are clamped. Actual posting date or statement adjustments are not inferred; reconcile with the bank statement manually.
- Settlements apply to the selected calendar month, independently of transfer date. They are excluded from expense totals. No automatic carry-forward across months. An overpayment reverses the remaining balance.
- Excel contains summary, all transactions, and sheets per payment account with data and static total rows. CSV is UTF-8 BOM, one flat table. Both export the selected period. Excel does not include settlement history; JSON backup includes it. No old spreadsheet import in v1.
- Backup regularly. Restore validates format and replaces all records in one database transaction. A download of the previous backup is initiated before replacement; verify a separate backup manually first because browser downloads can be blocked. Data is not encrypted. Avoid shared browser profiles and multiple tabs editing simultaneously.

## Architecture / upgrade
`index.html`: application shell and expense dialog; `style.css`: mobile-first UI; `app.js`: IndexedDB, domain logic and views; `xlsx.js`: native OOXML/ZIP export; `sw.js`: offline cache and controlled update; `manifest.webmanifest` and PNG icons: PWA.
Database `couple_expenses_db` version 1: expenses (date/account indexes), accounts, settlements, settings, metadata. Monetary values are integer satang; IDs are UUIDs. Backup schema 1. Future upgrades must retain the DB name and implement additive `onupgradeneeded` migrations; bump SW cache name and preserve previous backup compatibility explicitly. Do not clear IndexedDB as part of upgrade. Version 1 only supports its own backup schema; future migrations have not yet been implemented. Whole state is loaded into memory and written atomically, suitable for a single user/tab and modest personal datasets, not concurrent writers.

## Verification
JavaScript syntax checked; generated XLSX opened with openpyxl and verified Thai sheet names, numeric values, literal formula-like strings. Browser/device end-to-end and installation not verified here. See TEST.md for acceptance checks.

## v1.1.0 — หมวดหมู่ สินค้าย่อย และรูปใบเสร็จ
- เพิ่ม 18 หมวดหมู่ และยังไม่จัดประเภท; เพิ่ม/แก้ชื่อ/ซ่อนได้
- โหมดแยกรายละเอียด: ราคา จำนวน หมวด แบ่งเงินระดับสินค้า ส่วนลดกระจายตามราคา และตรวจยอดใบเสร็จ
- แนบรูปจากกล้องหรือคลังรูป สูงสุด 5 รูปต่อรายการ; แปลงเป็น JPEG ด้านยาวไม่เกิน 1600 px เก็บใน IndexedDB ภายในรายการ ไม่อัปโหลดออกนอกเครื่อง
- XLSX เพิ่มชีตรายละเอียดและประเภท; CSV เลือกแบบรายการหลักหรือสินค้า รูปจริงอยู่ใน JSON backup ไม่ฝังใน Excel
- อัปเกรด DB schema 1 → 2 โดยคง object stores เดิม เพิ่ม categories; รับ backup v1 และ v2
- ก่อนอัปเกรดให้ Backup JSON จาก v1.0 แล้ว deploy ทับใน repository/path เดิม และกดอัปเดตในตั้งค่า ห้ามล้าง site data
- รูปถ่ายจำนวนมากทำให้ backup และ IndexedDB ใหญ่ขึ้น; ควรเก็บไฟล์สำรองนอกเครื่องเป็นระยะ
- กล้องขึ้นอยู่กับระบบปฏิบัติการ/เบราว์เซอร์; HEIC ที่เบราว์เซอร์อ่านไม่ได้ให้เลือกรูป JPEG แทน
- ข้อจำกัด: ยังไม่มี OCR, สี/ไอคอนหมวดแบบกำหนดเอง, กราฟแนวโน้มหลายเดือน หรือ analytics เชิงลึกใน build นี้

## v1.1.1 — Branding hotfix
- เปลี่ยนชื่อแอปเป็น JAYJOD เจจด, ชื่อ PWA เป็น เจจด และชื่อไฟล์ export/backup เป็น jayjod-*
- คง DB name, schema, manifest id และไอคอนเดิม เพื่อไม่กระทบข้อมูลและการติดตั้งเดิม
- อัปเดต service worker cache; ชื่อบน Home Screen เดิมอาจต้องติดตั้ง shortcut ใหม่ตาม OS

## v1.2.0 — Pastel Blue & Linked Settlement
- Mobile-first layout tuned for ~390 CSS px (iPhone 16e), safe areas, floating add button, refresh/update button, lightweight animations respecting reduced motion, success chime with settings toggle.
- Settlement: select one or multiple expenses in the chosen date/card view, choose transfer direction and amount per expense, supports partial payments. Net balance offsets opposite directions; per-expense status only changes with explicit linked payments.
- Old unlinked transfers remain in the original calendar month and affect its net balance. Link them via the report by allocating the full old amount among matching expenses in the same month and direction; no duplicate payment. Deleting a linked payment reopens the balance. Changing payer/month or reducing debt below payments, and deleting linked expenses, requires removing their linked transfers first.
- Database schema 3; same database name and stores, additive optional expenseId on settlements; restores schemas 1, 2, 3. Backup before deploying to the same URL. Excel includes settlement sheet and transaction-level outstanding amounts; CSV transaction export includes settlement status.
- Audio is synthesized locally and may be muted by iOS/browser policies. Refresh checks the service worker and reloads without clearing data; offline uses cache. No new dependencies.
- Actual iPhone/PWA browser testing remains required; no claim of full end-to-end validation.

## v1.2.1 — UI hotfix
- iOS date/month fields stacked on narrow screens; category and receipt controls spaced; add button integrated into navigation; navigation resets scroll. Schema unchanged.

## v1.3.0 — Daily Productivity
ต่อยอดจาก v1.2.1 โดยคง IndexedDB ชื่อเดิม เพิ่ม schema 4 และ stores drafts, favorites, installmentPlans, recurringRules, scheduledOccurrences, trash. สำรอง JSON ก่อนอัปเกรดและใช้ URL เดิม. ตั้งค่า > แผนผ่อน / รายจ่ายประจำ เพื่อสร้างแผน; หน้าแรกยืนยันรายการถึงกำหนด. ยอดผ่อนรวมต้องรวมดอกเบี้ย และส่วนของคนแรกเป็นยอดรวมทั้งแผน; งวดเริ่มต้นใช้วันที่งวดที่ต้องการเริ่มจด. แบบร่างบันทึกหลังหยุดแก้ไข 300ms โดยประมาณ. ถังขยะเก็บ 30 วัน ตรวจเมื่อเปิดแอป. รายการที่มีการโอนคืนผูกไว้ยังต้องจัดการยอดโอนก่อนลบ. กดการ์ดแบบกระชับเพื่อดูรายละเอียด; กดดาวเพื่อสร้างทางลัด. ข้อมูลแผนและแบบร่างรวมใน Backup JSON. รายการรอยืนยันไม่รวมยอดรายจ่ายจริง. การแก้ยอดงวดใน Pending จะบันทึกเป็นยอดจริงของงวดนั้น ไม่ปรับยอดงวดอื่นอัตโนมัติ. แผนผ่อนที่เริ่มยืนยันแล้วล็อกยอดรวมและจำนวนงวดเพื่อป้องกันการเปลี่ยนประวัติ. 

## v1.3.1 — Tap-first UI & Installment Save Hotfix
- Plan editor: explicit save button, inline validation, progress state, account fallback, default 50/50, total or per-installment amount, and live preview. Existing installment plans retain their stored amounts. Per-installment mode multiplies the entered amount by the total number of installments (including earlier installments); only the chosen starting installment onward is scheduled. For custom allocation in per-installment mode, enter the person's share per installment.
- Plans save to the existing stores and become actual expenses only after confirmation in the home page when due. No schema change (4), no change to database name, no new dependencies.
- Single-tap buttons for entry mode, payer, split, calendar/card view, settlement payer, plan frequency and plan split; payment account uses buttons if there are 2–8 options, otherwise a native dropdown. Categories remain native dropdowns. Native select values are retained internally for draft and calculation compatibility.
- Hide the empty pending panel and show selected transaction view. Preserve pastel blue layout and navigation.
- Back up JSON before deploying over v1.3.0. Check version 1.3.1 after refresh. The exact iPhone failure could not be reproduced in this environment; the patch addresses silent validation and busy-state feedback. Browser navigation blocked by administrator, so on-device acceptance testing remains required.

## v1.4.0 — Fluid Experience (UAT build)
- Settings grouped into searchable subpages; category search, installment/recurring split, completed/paused plans collapsed by default.
- Home totals and latest entries first; compact category icons, wallet-style payment selection, quick category chips, item history suggestions and quantity buttons; per-item allocation still supported.
- Continuous-entry preferences; empty new drafts are discarded. Existing Quick/Batch Settlement is retained; list can filter outstanding reimbursements.
- Reports: upcoming scheduled commitments, reusable monthly budgets by owner, manual statement review by selected card cycle, posting date annotation, difference from entered statement total, and export status columns. Posting date is informational and does not change the original cycle logic. Budget is based on calendar month and responsibility, not payer.
- IndexedDB schema 5, same database name. Expense/trash receipt binary data is separated into the attachments store. Existing inline receipts are converted on the first successful save during startup; all store mutations in that save use one transaction. Receipts are hydrated into memory on startup to retain compatibility with existing synchronous editing/export. This is not full lazy loading. Changed records are written instead of clearing/replacing every store. Backup remains JSON with inline images and now includes app version. Keep an external backup before deployment. Do not downgrade in-place after schema 5.
- Update check via version.json, versioned assets, service worker reload cache mode and explicit activation. Reload never clears IndexedDB; does not forcibly delete app caches while offline. No new runtime dependencies.
- Deferred refinements: full native-style bottom sheets, configurable account/category icons and reordering, full receipt lazy-loading, further incremental rendering and performance profiling, richer standalone item dictionary editor and advanced settlement filters. Existing functions remain available. Item suggestions are derived directly from expense history; the new itemDictionary store is reserved. The previous installment save fix is retained; actual iPhone form save has not been verified.

### Upgrade
1. Export and keep a new backup outside the installed app.
2. Upload all files from this ZIP to the existing GitHub Pages root (same origin/path).
3. Verify Pages deployment, then press refresh in the installed app. If needed close/reopen the PWA. Do not clear Safari website data.
4. Check version 1.4.0, totals, receipt viewer and existing schedules. Test creating a new plan and statement review with sample data first.
5. If startup fails, keep the original backup and do not reset or reinstall the PWA; report the visible error.

## v1.5.0 — Payday Edition
- หน้าสรุปเริ่มต้นเป็นรอบเงินเดือน (วันที่ 27; นอกบัตร 28–27) โดยบัตรใช้วันตัดรอบของบัญชีและเดือนชำระที่ตั้งค่าได้ (0/1 เดือน; ถ้ายังไม่ตั้งวันตัดรอบ ใช้ 17 เป็นค่าเริ่มต้นสำหรับ Payday เท่านั้น)
- เลือกเดือนย้อนหลัง/ล่วงหน้าและเจ/หวาน/ทั้งคู่; แยกยอดจริงและภาระคาดการณ์; ยอดตามความรับผิดชอบไม่ใช่ยอดเงินสดที่จะต้องจ่ายจริง
- แยกยอดคืนตามรายการและยอดยกมานอกบัตร; ยอดโอนเก่าที่ไม่ผูกไม่ถูกนำมาหักอัตโนมัติ; การหักลบสุทธิไม่ใช่ธุรกรรมโอนจริง
- รอบถัดไป, งบตามรอบ, สถานะจ่ายบัตรแบบระบุเอง, Checklist และ Snapshot ปิดรอบ, Excel รอบเงินเดือน; สลับกลับมุมมองเดิมได้
- เก็บ paydayConfig, paydayBudgets, paydayBudgetDefaults, paydayCardPaid, paydayClosings ภายใน settings เดิม; คง schema 5 และ backup format เดิม เพิ่ม appVersion 1.5.0; ไม่แก้วันที่หรือจำนวนเงินใน expense เดิม
- การเปลี่ยนวันตัดรอบ/เดือนชำระจะคำนวณประวัติแบบ live ใหม่; Snapshot เดิมไม่เปลี่ยน. ยอดโอนคืน live นับการคืนที่บันทึกแล้วทั้งหมดแม้เกิดหลังรอบที่กำลังดู. ไม่ใช่ยอดย้อนหลัง ณ วันปิดรอบ เว้นแต่ดู Snapshot.
- ข้อจำกัด: UI จริงและ Service Worker ยังต้อง UAT; Chromium navigation ถูกบล็อก. Snapshot history แสดงวันที่และยอดรวม ไม่ใช่หน้ารายละเอียดเต็ม; ไม่มีระบบบันทึกหักกลบหนี้อัตโนมัติ. การเลือกคน/forecast/carry อยู่ใน session. งบ payday แยกจากงบ calendar.
