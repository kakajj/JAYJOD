# v2.2.1 — Payment Tracking

**Deployment order:** Export backup from the live app. Publish the included `firestore.rules` in Firebase Console first, then deploy the new frontend to GitHub Pages. Close/reopen both PWAs online and verify v2.2.1 in Settings. Do not reimport or reset the existing wallet. Both clients must upgrade: old clients cannot edit records with payment fields under the new rules. No new collections or migration.

- Existing records without payment fields remain unknown; explicitly classify from history. New records default unpaid. Paid date defaults to local today; edit using the date button. Direct history toggles require online access; editor saves offline drafts for explicit confirmation online.
- Summary separates paid, unpaid and unknown subsidy amounts for the selected transaction month. Payment does not change quota. One full payment per record only. Backups retain optional payment fields; old backups remain valid.
- UAT: check old records, create paid/unpaid, mark/unmark, edit date, filter status and author, compare two devices, edit paid amount (confirmation), test offline draft and backup. Verify unchanged quota for status-only changes. Rules have not been deployed/tested against Firebase here.

# v2.1.0 — History & Minimal Christmas

Upgrade: back up cloud data, replace files in existing repository, commit/push. Do not republish rules (included copy is the v2.0.0 hotfix). No cloud schema changes. History search/filter is local. Decorations and sparkle settings are per-device.

# เจช่วยหวาน 60/40 — v2.0.0 UAT candidate

## ก่อนเริ่ม
1. ให้หวาน Export JSON จาก v1.2.0 และเก็บไฟล์ไว้อย่างน้อยสองชุด ห้ามล้าง site data หรือ IndexedDB เดิม
2. ทดสอบบน repository/URL แยกก่อน (อย่า deploy ทับ production จนผ่าน UAT). ใช้ข้อมูลจำลองใน Firebase project แยกหากต้องการทดลอง migration โดยไม่สร้างกระเป๋าจริง; config ใน build นี้ชี้ไป project จริง jay-chuay-wan. ไม่ควรทดลอง migration ด้วยข้อมูลปลอมใน project จริง เนื่องจากเป็น one-time import.
3. Firebase Console > Firestore > Rules: วาง firestore.rules แล้ว Publish (คง playground เดิม). ตรวจสอบ Rules Playground / emulator ก่อนใช้ข้อมูลจริง. ห้ามเปิด test mode.
4. Deploy ไฟล์ทั้งหมดใน ZIP บน GitHub Pages. ไม่จำเป็นต้อง npm install. Local test: python3 -m http.server 8080 แล้วเปิด localhost:8080.
5. Login เจ > นำเข้า Backup จากเครื่องหวาน > ตรวจจำนวนและยอด > Confirm. หวาน login แล้วเห็นกระเป๋าเดียวกัน. ไม่เขียนทับ IndexedDB v1.2.0. การ import ทำ atomic transaction ครั้งเดียวและปฏิเสธหากกระเป๋ามีอยู่แล้ว. Owner เป็นผู้ import; attribution ของรายการเดิมกำหนดเป็นหวานตามแหล่งข้อมูล ไม่ใช่ audit ย้อนหลังที่ตรวจสอบได้.
6. เปิดออนไลน์อย่างน้อยสองครั้งหลังติดตั้ง Service Worker เพื่อ cache Firebase SDK (CDN); ตรวจสอบ offline reload จริงก่อนใช้. ธีมและหิมะอยู่ในเครื่อง ไม่ sync. ไอคอน home screen ยังขึ้นกับ OS.

## Data model
wallets/shared-wallet: defaultQuota/defaultRate/schemaVersion. months/{YYYY-MM}: quota/rate/used/entries map/lastId/revision. entries key = UUID เดิม, amount = integer satang. One transaction modifies one month document via runTransaction; rules validate single changed map key, delta, cap, rate, revision, ownership. Owner can change defaults and month config; owner-only bootstrap migration trusts validated source file (rules cannot iterate all entries to verify sums). No document deletion / reset via client. This is a small-wallet design, not a general ledger or scalable architecture. Each month has an application size limit (180000 JSON characters) below Firestore 1 MiB document cap; server limits still apply. Historical month data migrated intact. Editing dates across months is disabled for this release; delete/recreate manually only after checking quota. Deletion and config require online. Offline add/edit becomes local IndexedDB draft scoped by UID and excluded from confirmed totals; user explicitly confirms after online; if stale share/revision, review again. Drafts are not synced across devices. Firestore persistent cache attempted; fallback to default cache if initialization throws. Browser eviction can remove cached data. No automatic sync of offline financial writes. Logout hides cloud data; local persistent cache and drafts may remain on device (trusted devices only). No public signup UI; UID allowlist protects database even if external account creation occurs.

## Backup
Cloud export emits v1-compatible JSON for recovery / audit; excludes UID/revision and drafts. Restore after initial migration is intentionally disabled pending safe owner-only recovery workflow; original v1 backup is retained. Cloud export requires fresh snapshot. Legacy export works from login screen. Do not downgrade and enter new records in v1 after migration: they will not sync. Keep backup and original v1 release.

## UAT
- Publish rules, test unauthenticated and unrelated UID denied; both UIDs read/write entries; member config denied; invalid delta/over-quota denied; test both users concurrently near quota; verify owner migration and repeat import denied.
- Validate real backup counts, month quotas and total/subsidy/user sums with v1; compare two sessions; create/edit/delete, stale revision, offline draft/reopen and confirm; sign out/sign in; four themes; PWA/offline reload on iOS and Android.
- JS syntax only validated locally; Firebase SDK network, rules compiler/emulator, browser, migration and device UAT not executed here. Treat as UAT candidate not production verified.

## v2.2.1 — Startup hotfix
Splash uses current theme, minimum 3 seconds on cold launch, waits for initial auth and (for signed-in accounts) first wallet/month snapshots including cache. After 15 seconds offers retry without assuming logout. No extra Firestore requests or rules changes beyond v2.2.0. Test signed-in cold launch, signed-out, offline cached launch, slow connection and retry.
