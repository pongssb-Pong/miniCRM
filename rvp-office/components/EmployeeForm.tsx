'use client';

import { useState } from 'react';
import Modal from './Modal';
import { EMPLOYEE_ROLES, type Employee, type EmployeeRole } from '@/lib/data';

type Props = {
  initial: Employee;
  isNew: boolean;
  others: Employee[];
  onSave: (e: Employee) => void;
  onClose: () => void;
};

/** ฟอร์มเพิ่ม / แก้ไขพนักงาน */
export default function EmployeeForm({ initial, isNew, others, onSave, onClose }: Props) {
  const [f, setF] = useState(initial);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = <K extends keyof Employee>(k: K, v: Employee[K]) => setF(prev => ({ ...prev, [k]: v }));

  const save = () => {
    const e: Record<string, string> = {};
    const name = f.name.trim();
    const email = f.email.trim().toLowerCase();
    if (!name) e.name = 'กรุณาใส่ชื่อพนักงาน';
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'อีเมลไม่ถูกต้อง เช่น somchai@example.com';
    else if (others.some(o => o.email.toLowerCase() === email)) e.email = 'อีเมลนี้มีพนักงานคนอื่นใช้แล้ว';
    setErr(e);
    if (Object.keys(e).length) return;
    onSave({ ...f, name, email, clients: f.clients.trim() });
  };

  return (
    <Modal
      title={isNew ? 'เพิ่มพนักงาน' : `แก้ไขข้อมูล ${initial.name}`}
      onClose={onClose}
      footer={<>
        <button className="btn lg" onClick={save}>{isNew ? 'บันทึกพนักงานใหม่' : 'บันทึกการแก้ไข'}</button>
        <button className="btn w lg" onClick={onClose}>ยกเลิก</button>
      </>}
    >
      <div className="field">
        <label className="lbl" htmlFor="emp-name">ชื่อที่ใช้เรียก</label>
        <input id="emp-name" className={err.name ? 'fld bad' : 'fld'} value={f.name} onChange={e => set('name', e.target.value)} placeholder="เช่น คุณสมชาย" />
        {err.name && <span className="field-err">{err.name}</span>}
      </div>
      <div className="field-row">
        <div className="field">
          <label className="lbl" htmlFor="emp-role">ตำแหน่ง</label>
          <select id="emp-role" className="fld" value={f.role} onChange={e => set('role', e.target.value as EmployeeRole)}>
            {EMPLOYEE_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="field">
          <label className="lbl" htmlFor="emp-email">อีเมลเข้าระบบ</label>
          <input id="emp-email" type="email" className={err.email ? 'fld bad' : 'fld'} value={f.email} onChange={e => set('email', e.target.value)} placeholder="name@example.com" />
          {err.email && <span className="field-err">{err.email}</span>}
        </div>
      </div>
      <div className="field">
        <label className="lbl" htmlFor="emp-clients">ลูกค้าที่ดูแล (ถ้ามี)</label>
        <input id="emp-clients" className="fld" value={f.clients} onChange={e => set('clients', e.target.value)} placeholder="เช่น 34 ราย หรือ งานรับ-ส่งเอกสาร" />
      </div>
      <label className="check">
        <input type="checkbox" checked={f.active} onChange={e => set('active', e.target.checked)} />
        เปิดใช้งาน (เข้าระบบได้)
      </label>
    </Modal>
  );
}
