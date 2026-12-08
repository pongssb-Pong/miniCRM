# RVP Office (Next.js)

ต้นแบบระบบ CRM สำนักงานบัญชีและสอบบัญชี แปลงจากไฟล์ Claude Design (`../RVP-Office-prototype`) มาเป็น Next.js (App Router + TypeScript)
ข้อมูลทั้งหมดยังเป็นข้อมูลสมมติที่อยู่ในไฟล์คอมโพเนนต์ ยังไม่มีฐานข้อมูลหรือระบบเข้าใช้งานจริง

## วิธีรัน

ต้องมี Node.js 20 ขึ้นไป

```powershell
npm install
npm run dev
```

แล้วเปิด http://localhost:3000

รันจากโฟลเดอร์แม่ (`1.mini crm`) ได้ด้วย `npm run dev` เหมือนกัน เพราะมี `package.json` ที่ส่งคำสั่งต่อมาที่ `rvp-office`

## หน้าและเส้นทาง

| ต้นแบบ | เส้นทาง | ไฟล์ |
|---|---|---|
| Main | `/` | `app/page.tsx` |
| Dashboard | `/dashboard` | `app/dashboard/page.tsx` |
| HomeAdmin / HomeAccountant / HomeLead / HomeCPA | `/home/admin`, `/home/acc`, `/home/lead`, `/home/cpa` | `app/home/[role]/page.tsx` + `components/HomeBody.tsx` |
| Monthly | `/monthly` | `components/MonthlyView.tsx` |
| YearEnd | `/year-end` | `components/YearEndView.tsx` |
| Intake | `/intake` | `components/IntakeForm.tsx` |
| Clients | `/clients` | `components/ClientsView.tsx` |
| ClientDetail | `/clients/detail` | `components/ClientDetailView.tsx` |
| Settings | `/settings` | `components/SettingsView.tsx` |
| Nav | (ทุกหน้า) | `components/Nav.tsx` ผ่าน `components/AppShell.tsx` |

- `app/page.tsx` ของแต่ละหน้าเป็น server component (ตั้งชื่อแท็บ) ส่วนที่กดได้อยู่ใน `components/*View.tsx` ซึ่งเป็น client component
- สีและคลาสสถานะ (`s-ok`, `s-do`, `s-wait`, `s-late`, `s-none`) อยู่ใน `app/globals.css`
- เส้นทางทั้งหมดอยู่ใน `lib/types.ts` (`R`)
- ฟอนต์ IBM Plex Sans Thai โหลดผ่าน `next/font/google`

## ยังไม่ได้ทำ (เหมือนต้นแบบ)

- ระบบเข้าใช้งาน ฐานข้อมูล และ API
- ตำแหน่งที่เลือกยังไม่ถูกจำข้ามหน้า: หน้าที่ใช้ร่วมกันแสดงเมนูของเจ้าของ ยกเว้น `/intake` ที่แสดงเมนูของแอดมิน
- ปฏิทินแจ้งเตือนอัตโนมัติ และการเชื่อม LINE, Google Drive, กรมสรรพากร, ประกันสังคม, DBD e-Filing

สเปกขั้นตอน RV01–RV22 อยู่ที่ `../RVP-Office-prototype/RVP-Office-prototype/docs/workflow.md`
