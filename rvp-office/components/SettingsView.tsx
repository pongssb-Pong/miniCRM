'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ClientForm from './ClientForm';
import EmployeeForm from './EmployeeForm';
import Modal from './Modal';
import { clientTypeLabel, nextClientId, nextEmployeeId, type Client, type Employee } from '@/lib/data';
import { useClients, useEmployees, usePerms } from '@/lib/store';
import { R } from '@/lib/types';

export type SettingsTab = 'emp' | 'clients' | 'perm';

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
  ['ตั้งค่าพนักงาน ลูกค้า และสิทธิ์', 'หน้านี้', [1, 0, 0, 0, 0]],
];
const PERM_SEED = PERMS.map(p => p[2].map(v => !!v));

const BLANK_EMP: Omit<Employee, 'id'> = { name: '', role: 'ผู้ทำบัญชี', email: '', clients: '', active: true };
const BLANK_CLIENT: Omit<Client, 'id'> = {
  name: '', kind: 'นิติบุคคล', vat: true, yearEnd: '31 ธ.ค.', services: ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.'], staff: '', contact: '', phone: '',
  work: 'ยังไม่เริ่ม', wc: 's-none', fee: 'ยังไม่วางบิล', fc: 's-none',
};

type Editing =
  | { kind: 'emp'; item: Employee; isNew: boolean }
  | { kind: 'client'; item: Client; isNew: boolean };
type Confirm =
  | { kind: 'emp'; item: Employee }
  | { kind: 'client'; item: Client }
  | { kind: 'reset' };

export default function SettingsView({ initialTab = 'emp', openNew = false, editId }: { initialTab?: SettingsTab; openNew?: boolean; editId?: string }) {
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const [employees, setEmployees, resetEmployees, empLoaded] = useEmployees();
  const [clients, setClients, resetClients, clientsLoaded] = useClients();
  const [perm, setPerm, resetPerm] = usePerms(PERM_SEED);
  const [editing, setEditing] = useState<Editing | null>(null);
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [msg, setMsg] = useState('');

  // เปิดฟอร์มตามลิงก์ที่ส่งมา (เช่น ปุ่ม "+ เพิ่มลูกค้าใหม่" ในหน้ารายชื่อลูกค้า) หลังโหลดข้อมูลที่เก็บไว้แล้ว
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || !clientsLoaded || !empLoaded) return;
    opened.current = true;
    if (initialTab === 'clients' && editId) {
      const c = clients.find(x => x.id === editId);
      if (c) setEditing({ kind: 'client', item: c, isNew: false });
    } else if (openNew) {
      openAdd(initialTab === 'clients' ? 'client' : 'emp');
    }
  });

  const accountants = employees.filter(e => e.role === 'ผู้ทำบัญชี' && e.active).map(e => e.name);
  const clientCount = (name: string) => clients.filter(c => c.staff === name).length;

  function openAdd(kind: 'emp' | 'client') {
    setMsg('');
    if (kind === 'emp') setEditing({ kind, isNew: true, item: { ...BLANK_EMP, id: nextEmployeeId(employees) } });
    else setEditing({ kind, isNew: true, item: { ...BLANK_CLIENT, id: nextClientId(clients) } });
  }

  const saveEmployee = (e: Employee, isNew: boolean) => {
    const old = employees.find(x => x.id === e.id);
    setEmployees(prev => (isNew ? [...prev, e] : prev.map(x => (x.id === e.id ? e : x))));
    // เปลี่ยนชื่อพนักงาน: ให้ลูกค้าที่ดูแลอยู่ใช้ชื่อใหม่ตาม
    if (old && old.name !== e.name) setClients(prev => prev.map(c => (c.staff === old.name ? { ...c, staff: e.name } : c)));
    setEditing(null);
    setMsg(isNew ? `เพิ่มพนักงาน ${e.name} แล้ว` : `บันทึกข้อมูล ${e.name} แล้ว`);
  };

  const saveClient = (c: Client, isNew: boolean) => {
    setClients(prev => (isNew ? [...prev, c] : prev.map(x => (x.id === c.id ? c : x))));
    setEditing(null);
    setMsg(isNew ? `เพิ่มลูกค้า ${c.id} ${c.name} แล้ว` : `บันทึกข้อมูลลูกค้า ${c.name} แล้ว`);
  };

  const toggleActive = (id: string) => {
    setEmployees(prev => prev.map(e => (e.id === id ? { ...e, active: !e.active } : e)));
    setMsg('');
  };
  const togglePerm = (i: number, j: number) => {
    setPerm(prev => prev.map((row, a) => (a === i ? row.map((v, b) => (b === j ? !v : v)) : row)));
  };

  // ห้ามลบเจ้าของสำนักงานคนสุดท้าย ไม่อย่างนั้นจะไม่มีใครเข้าหน้านี้ได้
  const isLastOwner = (e: Employee) => e.role === 'เจ้าของสำนักงาน' && employees.filter(x => x.role === 'เจ้าของสำนักงาน').length === 1;

  const doDelete = () => {
    if (!confirm) return;
    if (confirm.kind === 'emp') {
      const e = confirm.item;
      setEmployees(prev => prev.filter(x => x.id !== e.id));
      setClients(prev => prev.map(c => (c.staff === e.name ? { ...c, staff: '' } : c)));
      setMsg(`ลบพนักงาน ${e.name} แล้ว`);
    } else if (confirm.kind === 'client') {
      const c = confirm.item;
      setClients(prev => prev.filter(x => x.id !== c.id));
      setMsg(`ลบลูกค้า ${c.name} แล้ว`);
    } else {
      resetEmployees(); resetClients(); resetPerm();
      setMsg('คืนข้อมูลตัวอย่างแล้ว');
    }
    setConfirm(null);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>ตั้งค่า</h1>
          <p>เพิ่ม ลบ แก้ไขข้อมูลพนักงานและลูกค้า และกำหนดสิทธิ์ · เฉพาะเจ้าของสำนักงานเท่านั้นที่เห็นหน้านี้</p>
        </div>
        <div className="actions">
          {tab === 'emp' && <button className="btn" onClick={() => openAdd('emp')}>+ เพิ่มพนักงาน</button>}
          {tab === 'clients' && <button className="btn" onClick={() => openAdd('client')}>+ เพิ่มลูกค้าใหม่</button>}
        </div>
      </div>

      {msg && (
        <div role="status" className="status-msg">
          <span style={{ flex: 1 }}>{msg} · บันทึกในเครื่องนี้เรียบร้อย</span>
          <button onClick={() => setMsg('')} style={{ border: 0, background: 'none', font: 'inherit', color: '#17633F', cursor: 'pointer', minHeight: 36 }}>ปิด</button>
        </div>
      )}

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'emp'} className={tab === 'emp' ? 'tb on' : 'tb'} onClick={() => setTab('emp')}>พนักงาน ({employees.length})</button>
        <button role="tab" aria-selected={tab === 'clients'} className={tab === 'clients' ? 'tb on' : 'tb'} onClick={() => setTab('clients')}>ลูกค้า ({clients.length})</button>
        <button role="tab" aria-selected={tab === 'perm'} className={tab === 'perm' ? 'tb on' : 'tb'} onClick={() => setTab('perm')}>สิทธิ์ตามตำแหน่ง</button>
      </div>

      {tab === 'emp' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="scroll-x"><table>
            <thead><tr><th>ชื่อ</th><th>ตำแหน่ง</th><th>อีเมลเข้าระบบ</th><th>ลูกค้าที่ดูแล</th><th>เปิดใช้งาน</th><th style={{ minWidth: 190 }}>จัดการ</th></tr></thead>
            <tbody>
              {employees.map(u => (
                <tr key={u.id} className={u.active ? '' : 'inactive'}>
                  <td><b>{u.name}</b></td>
                  <td>{u.role}</td>
                  <td style={{ fontSize: 14 }}>{u.email}</td>
                  <td>{u.clients || '–'}</td>
                  <td>
                    <button className={u.active ? 'sw on' : 'sw'} onClick={() => toggleActive(u.id)} aria-label={`เปิดใช้งาน ${u.name}`} aria-pressed={u.active}><span /></button>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn w" onClick={() => { setMsg(''); setEditing({ kind: 'emp', item: u, isNew: false }); }}>แก้ไข</button>
                      <button className="btn r" onClick={() => setConfirm({ kind: 'emp', item: u })}>ลบ</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
          {employees.length === 0 && <p style={{ margin: 0, padding: 24, textAlign: 'center', color: '#4F5866' }}>ยังไม่มีพนักงาน กด “+ เพิ่มพนักงาน”</p>}
        </section>
      )}

      {tab === 'clients' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="scroll-x"><table>
            <thead><tr><th>รหัส</th><th style={{ minWidth: 200 }}>ชื่อลูกค้า</th><th>บริการที่ใช้</th><th>ผู้ทำบัญชี</th><th>ผู้ติดต่อ</th><th style={{ minWidth: 190 }}>จัดการ</th></tr></thead>
            <tbody>
              {clients.map(c => (
                <tr key={c.id}>
                  <td style={{ color: '#4F5866' }}>{c.id}</td>
                  <td><b>{c.name}</b><div style={{ fontSize: 13, color: '#4F5866' }}>{clientTypeLabel(c)}</div></td>
                  <td style={{ minWidth: 200 }}>{c.services.map(s => <span key={s} className="svc">{s}</span>)}</td>
                  <td>{c.staff || <span className="st s-wait">ยังไม่กำหนด</span>}</td>
                  <td style={{ fontSize: 14 }}>{c.contact || '–'}{c.phone && <div style={{ color: '#4F5866' }}>{c.phone}</div>}</td>
                  <td>
                    <div className="actions">
                      <button className="btn w" onClick={() => { setMsg(''); setEditing({ kind: 'client', item: c, isNew: false }); }}>แก้ไข</button>
                      <button className="btn r" onClick={() => setConfirm({ kind: 'client', item: c })}>ลบ</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
          {clients.length === 0 && <p style={{ margin: 0, padding: 24, textAlign: 'center', color: '#4F5866' }}>ยังไม่มีลูกค้า กด “+ เพิ่มลูกค้าใหม่”</p>}
          <p style={{ margin: 0, padding: '12px 16px', fontSize: 14, color: '#4F5866' }}>ดูสถานะงานของลูกค้าได้ที่ <Link href={R.clients}>รายชื่อลูกค้า</Link></p>
        </section>
      )}

      {tab === 'perm' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <p style={{ margin: 0, padding: '14px 16px', fontSize: 15, color: '#4F5866' }}>กดที่ช่องเพื่อเปิดหรือปิดสิทธิ์ ระบบบันทึกให้ทันที · ตั้งตามผู้รับผิดชอบแต่ละขั้นใน FlowChart</p>
          <div className="scroll-x"><table>
            <thead><tr><th style={{ minWidth: 260 }}>สิทธิ์</th><th>เจ้าของ</th><th>CPA</th><th>หัวหน้าทีม</th><th>ผู้ทำบัญชี</th><th>แอดมิน</th></tr></thead>
            <tbody>
              {PERMS.map(([t, rv], i) => (
                <tr key={t}>
                  <td><div style={{ fontWeight: 600 }}>{t}</div><div style={{ fontSize: 13, color: '#4F5866' }}>{rv}</div></td>
                  {(perm[i] ?? PERM_SEED[i]).map((on, j) => (
                    <td key={j}><button className={on ? 'pm on' : 'pm'} onClick={() => togglePerm(i, j)} aria-pressed={on}>{on ? '✓ ได้' : 'ไม่ได้'}</button></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>
      )}

      <div className="card" style={{ padding: '14px 18px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', background: '#F7F9FC' }}>
        <span style={{ flex: '1 1 320px', fontSize: 15, color: '#4F5866' }}>
          ตอนนี้ข้อมูลเก็บไว้ในเบราว์เซอร์ของเครื่องนี้เท่านั้น (ยังไม่มีฐานข้อมูลกลาง) เครื่องอื่นจะไม่เห็นการเปลี่ยนแปลง
        </span>
        <button className="btn w" onClick={() => setConfirm({ kind: 'reset' })}>คืนข้อมูลตัวอย่าง</button>
      </div>

      {editing?.kind === 'emp' && (
        <EmployeeForm
          initial={editing.item} isNew={editing.isNew}
          others={employees.filter(e => e.id !== editing.item.id)}
          onSave={e => saveEmployee(e, editing.isNew)} onClose={() => setEditing(null)}
        />
      )}
      {editing?.kind === 'client' && (
        <ClientForm
          initial={editing.item} isNew={editing.isNew}
          others={clients.filter(c => c.id !== editing.item.id)}
          accountants={accountants}
          onSave={c => saveClient(c, editing.isNew)} onClose={() => setEditing(null)}
        />
      )}

      {confirm && <ConfirmDelete confirm={confirm} blocked={confirm.kind === 'emp' && isLastOwner(confirm.item)} clientCount={confirm.kind === 'emp' ? clientCount(confirm.item.name) : 0} onYes={doDelete} onClose={() => setConfirm(null)} />}
    </>
  );
}

function ConfirmDelete({ confirm, blocked, clientCount, onYes, onClose }: { confirm: Confirm; blocked: boolean; clientCount: number; onYes: () => void; onClose: () => void }) {
  if (blocked) {
    return (
      <Modal narrow title="ลบไม่ได้" onClose={onClose} footer={<button className="btn lg" onClick={onClose}>เข้าใจแล้ว</button>}>
        <p style={{ margin: 0, fontSize: 17 }}>ต้องมีเจ้าของสำนักงานอย่างน้อย 1 คน เพิ่มเจ้าของคนใหม่ก่อน แล้วจึงลบคนนี้ได้</p>
      </Modal>
    );
  }
  const title = confirm.kind === 'emp' ? `ลบพนักงาน ${confirm.item.name}?` : confirm.kind === 'client' ? `ลบลูกค้า ${confirm.item.name}?` : 'คืนข้อมูลตัวอย่าง?';
  const yes = confirm.kind === 'emp' ? 'ลบพนักงาน' : confirm.kind === 'client' ? 'ลบลูกค้า' : 'คืนข้อมูลตัวอย่าง';
  return (
    <Modal narrow title={title} onClose={onClose} footer={<>
      <button className="btn w lg" onClick={onClose}>ยกเลิก</button>
      <button className="btn r lg" onClick={onYes}>{yes}</button>
    </>}>
      <p style={{ margin: 0, fontSize: 17 }}>
        {confirm.kind === 'emp' && <>ชื่อนี้จะหายจากรายชื่อพนักงาน{clientCount > 0 && <> และลูกค้า <b>{clientCount} ราย</b> ที่ดูแลอยู่จะกลายเป็น “ยังไม่กำหนดผู้ทำบัญชี”</>} · ถ้าแค่พักงาน ให้ปิดสวิตช์ “เปิดใช้งาน” แทน</>}
        {confirm.kind === 'client' && <>ลูกค้า {confirm.item.id} จะหายจากรายชื่อ และกู้คืนไม่ได้ (นอกจากกด “คืนข้อมูลตัวอย่าง” ซึ่งจะล้างทุกอย่างที่แก้ไว้)</>}
        {confirm.kind === 'reset' && <>พนักงาน ลูกค้า และสิทธิ์ทั้งหมดจะกลับเป็นข้อมูลตัวอย่างตอนเริ่มต้น สิ่งที่เพิ่มหรือแก้ไว้ในเครื่องนี้จะหายทั้งหมด</>}
      </p>
    </Modal>
  );
}
