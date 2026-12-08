'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type Cell, type StatusCls } from '@/lib/types';

type Tab = 'info' | 'svc' | 'work' | 'docs';
type Month = { m: string; a: Cell; b: Cell; v: Cell; s: Cell; p: Cell; f: Cell };

const X = (t: string, c: StatusCls): Cell => ({ t, c });
const ok = (t: string) => X(t, 's-ok');
const done = (m: string, late = false): Month => ({ m, a: ok('ครบ'), b: ok('ยื่นแล้ว'), v: ok('ยื่นแล้ว'), s: ok('ส่งแล้ว'), p: ok('ชำระแล้ว'), f: late ? X('ชำระช้า 9 วัน', 's-wait') : ok('ชำระแล้ว') });
const NONE = X('–', 's-none');
const MONTHS: Month[] = [
  { m: 'พ.ย. 2569', a: X('รอเอกสาร', 's-wait'), b: NONE, v: NONE, s: NONE, p: NONE, f: X('วางบิลแล้ว', 's-do') },
  done('ต.ค. 2569'), done('ก.ย. 2569', true), done('ส.ค. 2569'), done('ก.ค. 2569'), done('มิ.ย. 2569'),
];

const SERVICES: [string, string, string, string][] = [
  ['ทำบัญชีรายเดือน', 'RV01–RV04, RV11–RV12', '4,500 บาท / เดือน', 'วันที่ 1–3 ทุกเดือน'],
  ['ยื่น ภ.พ.30', 'RV05–RV06, RV08–RV10', 'รวมในค่าทำบัญชี', '–'],
  ['ยื่น ภ.ง.ด.1, 3, 53', 'RV05–RV07, RV09–RV10', 'รวมในค่าทำบัญชี', '–'],
  ['ประกันสังคม สปส.1-10', 'RV05–RV07', '500 บาท / เดือน', 'วันที่ 1–3 ทุกเดือน'],
  ['ปิดงบและสอบบัญชี', 'RV13–RV22', '28,000 บาท / ปี (2 งวด)', 'ม.ค. และ พ.ค.'],
];

const DOCS: [string, 'in' | 'out', string, string, string, string][] = [
  ['7 ธ.ค. 69', 'in', 'RV03', 'Statement ธนาคาร พ.ย. (1 จาก 5)', 'LINE', 'คุณมาลี'],
  ['1 ธ.ค. 69', 'out', 'RV02', 'เช็คลิสต์เอกสารเดือน พ.ย.', 'LINE', 'คุณมาลี'],
  ['1 ธ.ค. 69', 'out', 'RV01', 'ใบแจ้งหนี้ค่าบริการ ธ.ค. 5,000 บาท', 'อีเมล', 'คุณมาลี'],
  ['28 พ.ย. 69', 'out', 'RV11', 'คืนเอกสารต้นฉบับ ต.ค.', 'แมสเซนเจอร์', 'คุณเอก'],
  ['20 พ.ย. 69', 'in', 'RV10', 'หลักฐานชำระ ภ.พ.30 ต.ค.', 'LINE', 'คุณมาลี'],
  ['14 พ.ย. 69', 'out', 'RV09', 'สรุปยอดภาษีและใบแจ้งยอดชำระ ต.ค.', 'LINE', 'คุณมาลี'],
];

const TABS: [Tab, string][] = [['info', 'ข้อมูลและผู้ติดต่อ'], ['svc', 'บริการที่ใช้'], ['work', 'งานทุกเดือน'], ['docs', 'เอกสาร']];

const st = (x: Cell) => <span className={`st ${x.c}`}>{x.t}</span>;

export default function ClientDetailView() {
  const [tab, setTab] = useState<Tab>('info');

  return (
    <>
      <nav aria-label="ตำแหน่งหน้า" style={{ fontSize: 15 }}>
        <Link href={R.clients}>รายชื่อลูกค้า</Link> <span style={{ color: '#4F5866' }}>› บจ. ทองดี เทรดดิ้ง</span>
      </nav>
      <section className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 14, color: '#4F5866' }}>C001 · ลูกค้าตั้งแต่ ม.ค. 2565</div>
            <h1 style={{ margin: '2px 0 6px', fontSize: 30 }}>บจ. ทองดี เทรดดิ้ง</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="st s-do">นิติบุคคล</span><span className="st s-do">จด VAT</span><span className="st s-none">รอบบัญชี 31 ธ.ค.</span><span className="st s-wait">เดือน พ.ย.: รอเอกสาร</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link className="btn" href={R.intake}>บันทึกรับเอกสาร</Link>
            <Link className="btn w" href={R.monthly}>ดูในตารางงาน</Link>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>ผู้รับผิดชอบ</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Who ch="ส" name="คุณสมชาย" role="ผู้ทำบัญชี" />
            <Who ch="อ" name="คุณอรุณ" role="หัวหน้าทีม (รีวิว)" />
            <Who ch="ป" name="คุณประเสริฐ" role="ผู้สอบบัญชี (CPA)" bg="#DA1921" />
            <Who ch="ม" name="คุณมาลี" role="แอดมิน / เอกสาร" bg="#4F5866" />
          </div>
        </div>
      </section>

      <div className="tabs" role="tablist">
        {TABS.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'tb on' : 'tb'} onClick={() => setTab(k)}>{t}</button>)}
      </div>

      {tab === 'info' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
          <section className="card" style={{ flex: '1 1 380px', padding: 20, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: 19, flex: '1 1 100%' }}>ข้อมูลบริษัท</h2>
            <div className="kv"><span>เลขประจำตัวผู้เสียภาษี</span><b>0105569999991 (สมมติ)</b></div>
            <div className="kv"><span>สาขา</span><b>สำนักงานใหญ่</b></div>
            <div className="kv" style={{ flexBasis: '100%' }}><span>ที่อยู่</span><b>99/9 ถนนสมมติ แขวงตัวอย่าง เขตทดสอบ กรุงเทพฯ 10000</b></div>
            <div className="kv"><span>ประเภทธุรกิจ</span><b>ค้าส่งวัสดุก่อสร้าง</b></div>
            <div className="kv"><span>เครดิตค่าบริการ</span><b>15 วัน</b></div>
            <div className="kv"><span>กลุ่ม LINE</span><b>ทองดี x RVP</b></div>
            <div className="kv"><span>โฟลเดอร์ Google Drive</span><b><a href="#">C001_ทองดี</a></b></div>
          </section>
          <section className="card" style={{ flex: '1 1 320px', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 19 }}>ผู้ติดต่อ</h2>
            <div className="contact"><div style={{ fontWeight: 700 }}>คุณสมหญิง (สมมติ)</div><div style={{ fontSize: 14, color: '#4F5866' }}>ฝ่ายบัญชี · ส่งเอกสารรายเดือน</div><div style={{ fontSize: 15, marginTop: 4 }}>โทร 081-000-0001 · somying@example.com</div></div>
            <div className="contact"><div style={{ fontWeight: 700 }}>คุณธนา (สมมติ)</div><div style={{ fontSize: 14, color: '#4F5866' }}>กรรมการผู้จัดการ · เซ็นงบ / ชำระเงิน</div><div style={{ fontSize: 15, marginTop: 4 }}>โทร 081-000-0002 · thana@example.com</div></div>
            <button className="btn w" style={{ alignSelf: 'flex-start' }}>+ เพิ่มผู้ติดต่อ</button>
          </section>
        </div>
      )}

      {tab === 'svc' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="scroll-x"><table>
            <thead><tr><th>บริการ</th><th>ขั้นตอน</th><th>ค่าบริการ</th><th>รอบวางบิล</th><th>สถานะ</th></tr></thead>
            <tbody>
              {SERVICES.map(([a, b, c, d]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td><td>{d}</td><td><span className="st s-ok">ใช้อยู่</span></td></tr>)}
            </tbody>
          </table></div>
        </section>
      )}

      {tab === 'work' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="scroll-x"><table>
            <thead><tr><th>เดือนภาษี</th><th>เอกสาร</th><th>ภ.ง.ด./สปส.</th><th>ภ.พ.30</th><th>ส่งลูกค้า</th><th>ลูกค้าชำระภาษี</th><th>ค่าบริการ</th></tr></thead>
            <tbody>
              {MONTHS.map(m => <tr key={m.m}><td><b>{m.m}</b></td><td>{st(m.a)}</td><td>{st(m.b)}</td><td>{st(m.v)}</td><td>{st(m.s)}</td><td>{st(m.p)}</td><td>{st(m.f)}</td></tr>)}
            </tbody>
          </table></div>
        </section>
      )}

      {tab === 'docs' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '14px 16px', flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontSize: 19 }}>ประวัติเอกสารเข้า-ออก</h2>
            <Link className="btn" href={R.intake}>+ บันทึกเอกสาร</Link>
          </div>
          <div className="scroll-x"><table>
            <thead><tr><th>วันที่</th><th>เข้า/ออก</th><th>ขั้นตอน</th><th>เอกสาร</th><th>ช่องทาง</th><th>ผู้บันทึก</th></tr></thead>
            <tbody>
              {DOCS.map((d, i) => (
                <tr key={i}>
                  <td>{d[0]}</td>
                  <td>{d[1] === 'in' ? <span className="st s-do">รับเข้า</span> : <span className="st s-none">ส่งออก</span>}</td>
                  <td>{d[2]}</td><td>{d[3]}</td><td>{d[4]}</td><td>{d[5]}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>
      )}
    </>
  );
}

function Who({ ch, name, role, bg }: { ch: string; name: string; role: string; bg?: string }) {
  return (
    <div className="who">
      <span className="av" style={bg ? { background: bg } : undefined}>{ch}</span>
      <div><div style={{ fontWeight: 600 }}>{name}</div><div style={{ fontSize: 13, color: '#4F5866' }}>{role}</div></div>
    </div>
  );
}
