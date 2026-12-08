'use client';

import { useState } from 'react';

type Tab = 'users' | 'perm';
type User = { name: string; role: string; email: string; clients: string; active: boolean };

const ROLE_OPTIONS = ['เจ้าของสำนักงาน', 'ผู้สอบบัญชี (CPA)', 'หัวหน้าทีม', 'ผู้ทำบัญชี', 'แอดมิน / แมสเซนเจอร์'];

// [สิทธิ์, คำอธิบาย, [เจ้าของ, CPA, หัวหน้าทีม, ผู้ทำบัญชี, แอดมิน]]
const PERMS: [string, string, number[]][] = [
  ['ดูแดชบอร์ดเจ้าของ', 'ภาพรวมทุกเช้า', [1, 0, 1, 0, 0]],
  ['ดูข้อมูลลูกค้าทั้งหมด', 'ไม่ใช่เฉพาะลูกค้าที่ตัวเองดูแล', [1, 1, 1, 0, 1]],
  ['เพิ่ม / แก้ไขข้อมูลลูกค้า', 'ผู้ติดต่อ บริการ ผู้รับผิดชอบ', [1, 0, 1, 0, 1]],
  ['บันทึกรับ-ส่งเอกสาร', 'RV02, RV03, RV09–RV11, RV13, RV17, RV19, RV22', [1, 0, 1, 1, 1]],
  ['วางบิลและรับชำระค่าบริการ', 'RV01, RV12, RV13, RV22', [1, 0, 0, 0, 1]],
  ['บันทึกบัญชีและร่างแบบภาษี / ปิดงบ', 'RV04, RV05, RV14', [1, 0, 1, 1, 0]],
  ['ยื่นแบบภาษีและงบการเงิน', 'RV07, RV08, RV20, RV21', [1, 0, 1, 1, 0]],
  ['รีวิวภาษีและอนุมัติงบ', 'RV06, RV15', [1, 0, 1, 0, 0]],
  ['ตรวจสอบบัญชีและลงนามงบ', 'RV16, RV18', [0, 1, 0, 0, 0]],
  ['ดูยอดค่าบริการค้างชำระ', 'รายงานการเงินของสำนักงาน', [1, 0, 0, 0, 1]],
  ['ตั้งค่าผู้ใช้และสิทธิ์', 'หน้านี้', [1, 0, 0, 0, 0]],
];

const USERS: User[] = [
  ['คุณรัชนี', 'เจ้าของสำนักงาน', 'ratchanee@example.com', 'ทั้งหมด 67'],
  ['คุณประเสริฐ', 'ผู้สอบบัญชี (CPA)', 'prasert@example.com', 'งานสอบบัญชี 62'],
  ['คุณอรุณ', 'หัวหน้าทีม', 'arun@example.com', 'ทั้งหมด 67'],
  ['คุณสมชาย', 'ผู้ทำบัญชี', 'somchai@example.com', '34'],
  ['คุณวิภา', 'ผู้ทำบัญชี', 'wipa@example.com', '33'],
  ['คุณมาลี', 'แอดมิน / แมสเซนเจอร์', 'malee@example.com', 'ทั้งหมด 67'],
  ['คุณเอก', 'แอดมิน / แมสเซนเจอร์', 'ake@example.com', 'งานรับ-ส่งเอกสาร'],
].map(u => ({ name: u[0], role: u[1], email: u[2], clients: u[3], active: true }));

export default function SettingsView() {
  const [tab, setTab] = useState<Tab>('users');
  const [saved, setSaved] = useState(false);
  const [users, setUsers] = useState(USERS);
  const [perm, setPerm] = useState<boolean[][]>(() => PERMS.map(p => p[2].map(v => !!v)));

  const updateUser = (i: number, patch: (u: User) => Partial<User>) => {
    setUsers(prev => prev.map((u, j) => (j === i ? { ...u, ...patch(u) } : u)));
    setSaved(false);
  };
  const togglePerm = (i: number, j: number) => {
    setPerm(prev => prev.map((row, a) => (a === i ? row.map((v, b) => (b === j ? !v : v)) : row)));
    setSaved(false);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>ตั้งค่าผู้ใช้และสิทธิ์</h1>
          <p>เฉพาะเจ้าของสำนักงานเท่านั้นที่เห็นหน้านี้</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn w">+ เพิ่มผู้ใช้</button>
          <button className="btn" onClick={() => setSaved(true)}>บันทึกการเปลี่ยนแปลง</button>
        </div>
      </div>
      {saved && <div role="status" className="status-msg">บันทึกแล้ว เมนูทางซ้ายของพนักงานจะเปลี่ยนตามสิทธิ์ใหม่เมื่อเข้าระบบครั้งถัดไป</div>}

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'users'} className={tab === 'users' ? 'tb on' : 'tb'} onClick={() => setTab('users')}>ผู้ใช้งาน ({users.length})</button>
        <button role="tab" aria-selected={tab === 'perm'} className={tab === 'perm' ? 'tb on' : 'tb'} onClick={() => setTab('perm')}>สิทธิ์ตามตำแหน่ง</button>
      </div>

      {tab === 'users' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="scroll-x"><table>
            <thead><tr><th>ชื่อ</th><th>ตำแหน่ง</th><th>อีเมลเข้าระบบ</th><th>ลูกค้าที่ดูแล</th><th>เปิดใช้งาน</th></tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u.email}>
                  <td><b>{u.name}</b></td>
                  <td>
                    <select className="fld sm" value={u.role} onChange={e => { const role = e.target.value; updateUser(i, () => ({ role })); }} aria-label={`ตำแหน่งของ ${u.name}`}>
                      {ROLE_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td style={{ fontSize: 14 }}>{u.email}</td>
                  <td>{u.clients}</td>
                  <td>
                    <button className={u.active ? 'sw on' : 'sw'} onClick={() => updateUser(i, cur => ({ active: !cur.active }))} aria-label={`เปิดใช้งาน ${u.name}`} aria-pressed={u.active}><span /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>
      )}

      {tab === 'perm' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <p style={{ margin: 0, padding: '14px 16px', fontSize: 15, color: '#4F5866' }}>กดที่ช่องเพื่อเปิดหรือปิดสิทธิ์ · ตั้งตามผู้รับผิดชอบแต่ละขั้นใน FlowChart</p>
          <div className="scroll-x"><table>
            <thead><tr><th style={{ minWidth: 260 }}>สิทธิ์</th><th>เจ้าของ</th><th>CPA</th><th>หัวหน้าทีม</th><th>ผู้ทำบัญชี</th><th>แอดมิน</th></tr></thead>
            <tbody>
              {PERMS.map(([t, rv], i) => (
                <tr key={t}>
                  <td><div style={{ fontWeight: 600 }}>{t}</div><div style={{ fontSize: 13, color: '#4F5866' }}>{rv}</div></td>
                  {perm[i].map((on, j) => (
                    <td key={j}><button className={on ? 'pm on' : 'pm'} onClick={() => togglePerm(i, j)} aria-pressed={on}>{on ? '✓ ได้' : 'ไม่ได้'}</button></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>
      )}
    </>
  );
}
