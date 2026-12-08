'use client';

import Link from 'next/link';
import { useState } from 'react';
import { clientTypeLabel } from '@/lib/data';
import { useClients } from '@/lib/store';
import { R } from '@/lib/types';
import { IconSearch } from './Icons';

type Filter = 'all' | 'co' | 'ps' | 'due';
const FILTERS: [Filter, string][] = [['all', 'ทั้งหมด'], ['co', 'นิติบุคคล'], ['ps', 'บุคคลธรรมดา'], ['due', 'ค้างค่าบริการ']];

export default function ClientsView() {
  // รายชื่อลูกค้าเดียวกับที่เพิ่ม/แก้ไขในหน้าตั้งค่า
  const [clients] = useClients();
  const [q, setQ] = useState('');
  const [f, setF] = useState<Filter>('all');
  const s = q.trim().toLowerCase();

  const companies = clients.filter(c => c.kind === 'นิติบุคคล').length;
  const rows = clients.filter(r =>
    (f === 'all' || (f === 'co' && r.kind === 'นิติบุคคล') || (f === 'ps' && r.kind === 'บุคคลธรรมดา') || (f === 'due' && r.fc === 's-late')) &&
    (!s || r.name.toLowerCase().includes(s) || r.id.toLowerCase().includes(s)));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>รายชื่อลูกค้า</h1>
          <p>ลูกค้า {clients.length} ราย · นิติบุคคล {companies} ราย · บุคคลธรรมดา {clients.length - companies} ราย (ข้อมูลสมมติ)</p>
        </div>
        <Link className="btn" href={`${R.settings}?tab=clients&new=1`}>+ เพิ่มลูกค้าใหม่</Link>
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
            <thead><tr><th>รหัส</th><th style={{ minWidth: 200 }}>ชื่อลูกค้า</th><th>บริการที่ใช้</th><th>ผู้รับผิดชอบ</th><th>งานเดือน พ.ย.</th><th>ค่าบริการ</th><th style={{ minWidth: 170 }}></th></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td style={{ color: '#4F5866' }}>{r.id}</td>
                  <td><Link href={R.clientDetail} style={{ fontWeight: 700 }}>{r.name}</Link><div style={{ fontSize: 13, color: '#4F5866' }}>{clientTypeLabel(r)}</div></td>
                  <td style={{ minWidth: 220 }}>{r.services.map(x => <span key={x} className="svc">{x}</span>)}</td>
                  <td style={{ fontSize: 14 }}>{r.staff || 'ยังไม่กำหนดผู้ทำบัญชี'} · แอดมิน คุณมาลี</td>
                  <td><span className={`st ${r.wc}`}>{r.work}</span></td>
                  <td><span className={`st ${r.fc}`}>{r.fee}</span></td>
                  <td>
                    <div className="actions">
                      <Link className="btn w" href={R.clientDetail}>เปิด</Link>
                      <Link className="btn w" href={`${R.settings}?tab=clients&edit=${r.id}`}>แก้ไข</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && <p style={{ margin: 0, padding: 24, textAlign: 'center', fontSize: 17, color: '#4F5866' }}>ไม่พบลูกค้าที่ค้นหา ลองพิมพ์ชื่อสั้นลง</p>}
        <p style={{ margin: 0, padding: '12px 16px', fontSize: 14, color: '#4F5866' }}>แสดง {rows.length} จาก {clients.length} ราย</p>
      </section>
    </>
  );
}
