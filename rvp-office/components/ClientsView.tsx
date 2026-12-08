'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type StatusCls } from '@/lib/types';
import { IconSearch } from './Icons';

type Filter = 'all' | 'co' | 'ps' | 'due';
type Row = { id: string; name: string; type: string; svc: string[]; staff: string; work: string; wc: StatusCls; fee: string; fc: StatusCls };

const C = (id: string, name: string, type: string, svc: string[], staff: string, work: string, wc: StatusCls, fee: string, fc: StatusCls): Row =>
  ({ id, name, type, svc, staff, work, wc, fee, fc });

const FULL = ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.', 'สปส.', 'สอบบัญชี'];
const ROWS: Row[] = [
  C('C001', 'บจ. ทองดี เทรดดิ้ง', 'นิติบุคคล · จด VAT', FULL, 'คุณสมชาย', 'รอเอกสาร', 's-wait', 'วางบิลแล้ว', 's-do'),
  C('C002', 'บจ. ฟ้าใส ฟู้ดส์', 'นิติบุคคล · จด VAT', FULL, 'คุณสมชาย', 'ต้องแก้ไข', 's-late', 'ชำระแล้ว', 's-ok'),
  C('C003', 'หจก. รุ่งเรืองการช่าง', 'นิติบุคคล · จด VAT', ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.', 'สปส.'], 'คุณวิภา', 'เอกสารไม่ครบ', 's-wait', 'วางบิลแล้ว', 's-do'),
  C('C004', 'บจ. นาคา โลจิสติกส์', 'นิติบุคคล · จด VAT', FULL, 'คุณสมชาย', 'รอรีวิว', 's-wait', 'ค้าง 37 วัน', 's-late'),
  C('C005', 'บจ. ใบเตย ดีไซน์', 'นิติบุคคล · จด VAT', ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.'], 'คุณวิภา', 'เอกสารไม่ครบ', 's-late', 'ค้าง 12 วัน', 's-late'),
  C('C006', 'บจ. สยามซอฟต์แวร์เฮาส์', 'นิติบุคคล · จด VAT', FULL, 'คุณสมชาย', 'กำลังทำ', 's-do', 'วางบิลแล้ว', 's-do'),
  C('C007', 'บจ. แสงทอง การพิมพ์', 'นิติบุคคล · จด VAT', FULL, 'คุณวิภา', 'รอรีวิว', 's-wait', 'ชำระแล้ว', 's-ok'),
  C('C008', 'บจ. เจริญยนต์ ออโต้', 'นิติบุคคล · รอบบัญชี 30 ก.ย.', FULL, 'คุณสมชาย', 'พร้อมยื่น', 's-do', 'ชำระแล้ว', 's-ok'),
  C('C009', 'นายวีระ ใจดี', 'บุคคลธรรมดา', ['ทำบัญชี', 'ภ.ง.ด.3', 'ภ.ง.ด.90/94'], 'คุณวิภา', 'ยื่นแล้ว', 's-ok', 'ชำระแล้ว', 's-ok'),
  C('C010', 'บจ. ทะเลทอง ซีฟู้ด', 'นิติบุคคล · จด VAT', FULL, 'คุณสมชาย', 'รอลูกค้าชำระภาษี', 's-wait', 'ชำระแล้ว', 's-ok'),
];

const FILTERS: [Filter, string][] = [['all', 'ทั้งหมด'], ['co', 'นิติบุคคล'], ['ps', 'บุคคลธรรมดา'], ['due', 'ค้างค่าบริการ']];

export default function ClientsView() {
  const [q, setQ] = useState('');
  const [f, setF] = useState<Filter>('all');
  const s = q.trim().toLowerCase();

  const rows = ROWS.filter(r =>
    (f === 'all' || (f === 'co' && r.type.startsWith('นิติ')) || (f === 'ps' && r.type.startsWith('บุคคล')) || (f === 'due' && r.fc === 's-late')) &&
    (!s || r.name.toLowerCase().includes(s) || r.id.toLowerCase().includes(s)));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>รายชื่อลูกค้า</h1>
          <p>ลูกค้า 67 ราย · นิติบุคคล 62 ราย · บุคคลธรรมดา 5 ราย</p>
        </div>
        <button className="btn">+ เพิ่มลูกค้าใหม่</button>
      </div>
      <div className="card" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label htmlFor="q" className="sr-only">ค้นหาลูกค้า</label>
        <div style={{ flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: 8, border: '2px solid #C9D2DE', borderRadius: 10, padding: '0 12px', minHeight: 48, color: '#4F5866' }}>
          <IconSearch />
          <input id="q" value={q} onChange={e => setQ(e.target.value)} placeholder="พิมพ์ชื่อลูกค้า หรือรหัส เช่น C004" style={{ flex: 1, border: 0, outline: 'none', font: 'inherit', fontSize: 17, minHeight: 44, background: 'transparent', color: '#14213D' }} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {FILTERS.map(([k, t]) => <button key={k} className={f === k ? 'chip on' : 'chip'} onClick={() => setF(k)} aria-pressed={f === k}>{t}</button>)}
        </div>
      </div>
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="scroll-x">
          <table>
            <thead><tr><th>รหัส</th><th style={{ minWidth: 200 }}>ชื่อลูกค้า</th><th>บริการที่ใช้</th><th>ผู้รับผิดชอบ</th><th>งานเดือน พ.ย.</th><th>ค่าบริการ</th><th></th></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td style={{ color: '#4F5866' }}>{r.id}</td>
                  <td><Link href={R.clientDetail} style={{ fontWeight: 700 }}>{r.name}</Link><div style={{ fontSize: 13, color: '#4F5866' }}>{r.type}</div></td>
                  <td style={{ minWidth: 220 }}>{r.svc.map(x => <span key={x} className="svc">{x}</span>)}</td>
                  <td style={{ fontSize: 14 }}>{r.staff} · แอดมิน คุณมาลี</td>
                  <td><span className={`st ${r.wc}`}>{r.work}</span></td>
                  <td><span className={`st ${r.fc}`}>{r.fee}</span></td>
                  <td><Link className="btn w" href={R.clientDetail}>เปิด</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && <p style={{ margin: 0, padding: 24, textAlign: 'center', fontSize: 17, color: '#4F5866' }}>ไม่พบลูกค้าที่ค้นหา ลองพิมพ์ชื่อสั้นลง</p>}
        <p style={{ margin: 0, padding: '12px 16px', fontSize: 14, color: '#4F5866' }}>แสดง {rows.length} จาก 67 ราย (ข้อมูลสมมติ)</p>
      </section>
    </>
  );
}
