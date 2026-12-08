import type { Metadata } from 'next';
import Link from 'next/link';
import AppShell from '@/components/AppShell';
import { R } from '@/lib/types';
import { IconSettings } from '@/components/Icons';

export const metadata: Metadata = { title: 'แดชบอร์ดเจ้าของ' };

const PROGRESS = [
  { t: 'เอกสารครบแล้ว (RV03)', n: 53, w: 79, c: '#2E8B57' },
  { t: 'บันทึกบัญชีเสร็จ (RV04)', n: 22, w: 33, c: '#2E8B57' },
  { t: 'รอรีวิว (RV06)', n: 9, w: 13, c: '#C98A00' },
  { t: 'พร้อมยื่น', n: 6, w: 9, c: '#104683' },
  { t: 'ยื่น ภ.ง.ด./สปส. แล้ว (RV07)', n: 6, w: 9, c: '#104683' },
];

const DATES = [
  { tag: 'อีก 3 วัน', c: 's-wait', t: '10 ธ.ค. · เป้าบันทึกบัญชีเสร็จ (RV04)' },
  { tag: 'อีก 5 วัน', c: 's-wait', t: '12 ธ.ค. · เป้ารีวิวภาษีเสร็จ (RV06)' },
  { tag: 'อีก 8 วัน', c: 's-late', t: '15 ธ.ค. · วันสุดท้าย ภ.ง.ด.1, 3, 53 และ สปส.1-10', bold: true },
  { tag: 'อีก 16 วัน', c: 's-late', t: '23 ธ.ค. · วันสุดท้าย ภ.พ.30', bold: true },
  { tag: 'อีก 24 วัน', c: 's-do', t: '31 ธ.ค. · สิ้นรอบบัญชี 52 ราย เริ่มงานปิดงบ (RV13)' },
];

const WATCH = [
  { name: 'บจ. นาคา โลจิสติกส์', what: 'ค่าบริการ ต.ค. ค้างชำระ 37 วัน (12,000 บาท)', rv: 'RV12', who: 'คุณมาลี', st: 'ค้างเกิน 30 วัน', c: 's-late', href: R.clientDetail },
  { name: 'บจ. พรทิพย์ เคมีภัณฑ์', what: 'ยังไม่ส่งเอกสารที่ CPA ขอเพิ่ม เกิน 5 วันทำการ', rv: 'RV17', who: 'คุณมาลี', st: 'เลยกำหนด', c: 's-late', href: R.yearEnd },
  { name: 'บจ. มณีรัตน์ จิวเวลรี่', what: 'ปิดงบรอบ ก.ย. 69 เลยเป้า 7 วัน', rv: 'RV14', who: 'คุณสมชาย', st: 'เลยกำหนด', c: 's-late', href: R.yearEnd },
  { name: 'บจ. ใบเตย ดีไซน์', what: 'เอกสารไม่ครบ 2 เดือนติดกัน (ขาด Statement)', rv: 'RV03', who: 'คุณมาลี', st: 'เอกสารไม่ครบ', c: 's-wait', href: R.intake },
  { name: 'บจ. ฟ้าใส ฟู้ดส์', what: 'ร่าง ภ.พ.30 ถูกส่งกลับแก้ไข', rv: 'RV05', who: 'คุณสมชาย', st: 'ต้องแก้ไข', c: 's-late', href: R.monthly },
];

export default function DashboardPage() {
  return (
    <AppShell role="owner" active="dash">
      <div className="page-head">
        <div>
          <h1>อรุณสวัสดิ์ น้องๆ</h1>
          <p>วันจันทร์ที่ 7 ธันวาคม 2569 · งานภาษีเดือน พ.ย. 2569 · ลูกค้าทั้งหมด 67 ราย</p>
        </div>
        <div className="actions">
          <Link className="btn w" href={R.monthly}>เปิดตารางงานรายเดือน</Link>
          <Link className="btn w" href={R.settings}><IconSettings size={20} />ตั้งค่า</Link>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <Kpi href={R.monthly} color="#C98A00" title="ลูกค้าที่ยังไม่ส่งเอกสาร" n="14" unit="จาก 67 ราย" sub="ครบเป้ารับเอกสารวันนี้ (RV03) · ส่งไม่ครบ 6 ราย" />
        <Kpi href={R.monthly} color="#DA1921" title="ภาษีที่ยังไม่ยื่น" n="61" unit="ราย ภ.ง.ด./สปส." sub="ครบกำหนด 15 ธ.ค. (อีก 8 วัน) · ภ.พ.30 ยังไม่ยื่น 55 ราย" />
        <Kpi href={R.yearEnd} color="#104683" title="งบที่ใกล้กำหนด" n="5" unit="ราย ภายใน 30 วัน" sub="รอบ 30 ก.ย. 69 · เลยเป้าแล้ว 3 ราย" />
        <Kpi href={R.clients} color="#A3121C" title="ค่าบริการค้างชำระ" n="84,500" unit="บาท · 9 ราย" sub="ค้างเกิน 30 วัน 3 ราย ต้องโทรตาม" warn />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <section className="card" style={{ flex: '1 1 380px', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>ความคืบหน้างานเดือน พ.ย. (67 ราย)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {PROGRESS.map(p => (
              <div key={p.t}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}><span>{p.t}</span><b>{p.n}</b></div>
                <div className="bar"><div style={{ width: `${p.w}%`, background: p.c, borderRadius: 0 }} /></div>
              </div>
            ))}
          </div>
        </section>
        <section className="card" style={{ flex: '1 1 380px', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>วันสำคัญที่ใกล้ถึง</h2>
          {DATES.map(d => (
            <div key={d.t} className="date-row">
              <span className={`st ${d.c}`}>{d.tag}</span>
              <span style={{ flex: 1 }}>{d.bold ? <b>{d.t}</b> : d.t}</span>
            </div>
          ))}
        </section>
      </div>

      <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>ลูกค้าที่ต้องดูแลวันนี้</h2>
        <div className="scroll-x">
          <table>
            <thead><tr><th>ลูกค้า</th><th>เรื่อง</th><th>ขั้นตอน</th><th>ผู้รับผิดชอบ</th><th>สถานะ</th><th></th></tr></thead>
            <tbody>
              {WATCH.map(w => (
                <tr key={w.name}>
                  <td><b>{w.name}</b></td><td>{w.what}</td><td>{w.rv}</td><td>{w.who}</td>
                  <td><span className={`st ${w.c}`}>{w.st}</span></td>
                  <td><Link href={w.href}>เปิด</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>งานของแต่ละคน</h2>
        <div className="scroll-x">
          <table>
            <thead><tr><th>พนักงาน</th><th>ตำแหน่ง</th><th>งานวันนี้</th><th>เลยกำหนด</th><th>รอตรวจ</th></tr></thead>
            <tbody>
              <tr><td><Link href={R.home('admin')}>คุณมาลี</Link></td><td>แอดมิน / แมสเซนเจอร์</td><td>5</td><td><span className="st s-late">3</span></td><td>3</td></tr>
              <tr><td><Link href={R.home('acc')}>คุณสมชาย</Link></td><td>ผู้ทำบัญชี</td><td>4</td><td><span className="st s-late">2</span></td><td>2</td></tr>
              <tr><td>คุณวิภา</td><td>ผู้ทำบัญชี</td><td>6</td><td><span className="st s-none">0</span></td><td>3</td></tr>
              <tr><td><Link href={R.home('lead')}>คุณอรุณ</Link></td><td>หัวหน้าทีม</td><td>4</td><td><span className="st s-late">2</span></td><td><span className="st s-wait">4 งานรอรีวิว</span></td></tr>
              <tr><td><Link href={R.home('cpa')}>คุณประเสริฐ</Link></td><td>ผู้สอบบัญชี (CPA)</td><td>2</td><td><span className="st s-late">1</span></td><td>2</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}

function Kpi({ href, color, title, n, unit, sub, warn }: { href: string; color: string; title: string; n: string; unit: string; sub: string; warn?: boolean }) {
  return (
    <Link className="card kpi" href={href} style={{ borderTopColor: color }}>
      <span style={{ fontSize: 16, fontWeight: 600 }}>{title}</span>
      <span style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.1 }}>{n} <span style={{ fontSize: 18, fontWeight: 500, color: '#4F5866' }}>{unit}</span></span>
      <span style={warn ? { fontSize: 15, color: '#A3121C', fontWeight: 600 } : { fontSize: 15, color: '#4F5866' }}>{sub}</span>
    </Link>
  );
}
