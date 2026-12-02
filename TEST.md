# Acceptance checklist
- [ ] First launch, no expenses, initial accounts visible, edit names.
- [ ] Add 410.00 / equal / first payer: shares 205.00 each, second owes first 205.00.
- [ ] Add 0.01 equal: shares 0.01 / 0.00; add 500 / units 2:3: shares 200 / 300.
- [ ] Add 500 / custom 200: second share 300. Reject custom 501, invalid decimal, empty description.
- [ ] Add 100 / second payer / first bears all: first owes second 100.
- [ ] Save and add next retains date/account/payer; edit/delete and confirm totals.
- [ ] Set card closing day 31, February 2027: range Feb 1–28. Closing day 25: Jan 26–Feb 25.
- [ ] Record settlement, verify remaining balance decreases, expense total unchanged.
- [ ] Export XLSX and CSV; compare amounts/sheets with dashboard, Thai text readable.
- [ ] Backup; add a record; restore backup; verify previous state and old-data backup download. Reject malformed JSON.
- [ ] Install on iOS/Android; reopen offline; add and export; refresh and verify persistence.
- [ ] Verify on small mobile screen: keyboard, no horizontal overflow, no unexpected zoom.

## v1.1.0
- [ ] 7-Eleven 100 บาท: ไข่ 70 หารครึ่ง, น้ำ 20 เจ, น้ำแข็ง 10 หวาน → เจ 55 หวาน 45
- [ ] หมวดของสด 70 เครื่องดื่ม 30 ไม่คิดยอดซ้ำ
- [ ] ส่วนลดท้ายใบเสร็จและยอดสุทธิตรงกัน
- [ ] ถ่ายรูปและเลือกรูปจากคลัง แก้ไข ลบ เปิดดูหลัง reload
- [ ] Backup/Restore รูปและข้อมูล; Restore backup v1
- [ ] อัปเกรดบน URL เดิมโดยไม่ล้างข้อมูล
- [ ] Excel/CSV รายการหลักและสินค้า
- [ ] Offline หลังติดตั้ง service worker
ผลตรวจใน runtime: JS syntax และ unit logic ผ่าน; browser E2E ถูกบล็อกโดย environment (ERR_BLOCKED_BY_ADMINISTRATOR) จึงยังไม่ถือว่าผ่าน UAT.

## v1.1.1 branding checks
- Verify header, browser title, PWA name, exported filenames and existing records after update.
- Existing home-screen shortcuts may retain the old name until reinstalled.

## v1.2.0 acceptance tests
- At 390 CSS px, check no horizontal overflow, safe-area navigation, floating add, keyboard and dialog scrolling.
- Create expense 500 THB (me pays, partner owes 300). Return 120 then 180: verify partial then complete, no change to expense totals. Delete one transfer: balance reopens. Try overpayment and deleting linked expense: must reject.
- Select two expenses and pay in a single action, verify each gets its own link. Opposite payer direction must be selectable separately. Verify calendar and card reports use linked payments even when transfer date is in next month.
- Restore old backup with an unlinked transfer; verify it affects calendar net, not per-item status. Allocate full amount across matching expenses; net must remain unchanged. Invalid links must reject restore.
- Test chime, mute toggle, reduced motion, refresh online/offline, update from prior service worker, export and restore with attachments.

## v1.2.1
- Verify at 390 CSS px: no overlap in date/month fields, receipt controls, category buttons; every navigation tap returns to top; add button does not cover content.

## v1.3.0 verification
- `node --check` ทุก JS: PASS
- `node test_logic.cjs`: PASS (120 จำนวนงวด, การปัดเศษ, วันสิ้นเดือน, เริ่มงวด 5/6, ป้องกันซ้ำและรายการในถังขยะ)
- Browser migration test attempted: BLOCKED (Chromium ERR_BLOCKED_BY_ADMINISTRATOR on local URL). ไม่ยืนยันว่า migration runtime ผ่าน. ต้องทดสอบจริงหลัง backup.
- UAT: restore v1.2.1 JSON; ตรวจยอดและรูปเดิม; สร้างแผนผ่อน/รายจ่ายประจำ; ยืนยันซ้ำหลัง refresh; กู้ draft/รูป; ลบ/undo; export; offline; iPhone safe area.

## v1.3.1 verification
Executed: `node --check` for every JS file; `node test_logic.cjs` (120 rounding cases, month clamp, existing installment and duplicate/trash protection); `node test_plan.cjs` (total/per-installment amounts, split modes, invalid inputs, recurrence and confirmation). Browser access to both test HTTPS origin and local file blocked by administrator; no end-to-end pass claimed.

UAT after deployment: backup; confirm existing expense, settlement and attachment; create a 6-installment plan starting at 5 using 424.54 per installment and 50/50; expect total 2547.24 and each remaining installment 424.54, with 212.27 per person. Confirm a due occurrence once; refresh; verify it cannot appear again. Try invalid amount/start sequence and confirm inline error. Test payer, account, entry mode, split chips, item split, recurring frequency, settlement payer, draft restoration and iPhone 390 CSS px layout. For 9+ payment accounts, verify native select fallback. Verify PWA update/offline separately.

## v1.4.0 test results
- PASS: node --check for all runtime JS files; test_logic.cjs (120 rounding cases, month boundaries, duplicate prevention); test_plan.cjs (amount modes and invalid plan data).
- PASS: test_fluid.cjs against supplied external schema-4 backup, validation, totals, conversion to separate binary storage and reconstruction, all expense records and receipts equal by canonical JSON, original settlement and schedule records unchanged, schema-5 backup revalidation. No user data embedded in deployment files.
- PASS: independent regression assertions on supplied backup verified five completed installment plans, next-month forecast and original aggregate amounts (these private constants are not shipped).
- NOT TESTED: actual IndexedDB schema-upgrade transaction in Chromium/iOS, browser interaction, PWA lifecycle, offline, timing and UI measurements. Chromium launched, but navigation to the local server was blocked (ERR_BLOCKED_BY_ADMINISTRATOR). The conversion test runs in Node VM, not a browser migration.
- UAT: check settings categories/plan navigation; create plan, confirm occurrence, add receipt, edit expense, backup/restore, undo delete, verify statement, change amount invalidates verification, monthly budget, update and offline reopen. Do not clear site data.

## v1.5.0 checks
- `node test_payday.cjs [optional backup JSON path]`: PASS: cutoff 17/18, payday 27/28, year boundary, February leap/nonleap, posting date verified, card offset, confirmed occurrence exclusion, partial repayment across months, carry forward and sum conservation.
- `node test_logic.cjs`, `node test_plan.cjs`: PASS.
- `node test_fluid.cjs /path/to/backup.json`: PASS using private external fixture; receipt binary round trip, validation, record equality, schema 5 export/revalidation. Private fixture not packaged.
- `node --check` all JS: PASS.
- Browser attempt using Chromium/Playwright intercepted local assets: blocked by administrator at navigation. Not tested: actual UI, IndexedDB end-to-end, PWA upgrade, XLSX download UI, responsive layout, offline SW.
- UAT: back up existing app, deploy all files, confirm 1.5.0, open report and compare actual amounts in December and January, verify person/forecast toggles, open card statement and non-card repayment dialog, save settings/budget/checklist and reload, export XLSX, verify receipts and prior features. Do not clear website data.
