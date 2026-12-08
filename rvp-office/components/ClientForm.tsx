'use client';

import { useState } from 'react';
import Modal from './Modal';
import { IconCheck } from './Icons';
import { CLIENT_KINDS, SERVICES, YEAR_ENDS, type Client, type ClientKind } from '@/lib/data';

type Props = {
  initial: Client;
  isNew: boolean;
  others: Client[];
  /** รายชื่อผู้ทำบัญชีที่เลือกได้ */
  accountants: string[];
  onSave: (c: Client) => void;
  onClose: () => void;
};

/** ฟอร์มเพิ่ม / แก้ไขลูกค้า */
export default function ClientForm({ initial, isNew, others, accountants, onSave, onClose }: Props) {
  const [f, setF] = useState(initial);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = <K extends keyof Client>(k: K, v: Client[K]) => setF(prev => ({ ...prev, [k]: v }));
  const toggleService = (s: string) =>
    setF(prev => ({ ...prev, services: prev.services.includes(s) ? prev.services.filter(x => x !== s) : [...prev.services, s] }));

  // ถ้าผู้ทำบัญชีเดิมถูกลบไปแล้ว ยังให้เห็นชื่อเดิมในตัวเลือก
  const staffOptions = f.staff && !accountants.includes(f.staff) ? [...accountants, f.staff] : accountants;

  const save = () => {
    const e: Record<string, string> = {};
    const name = f.name.trim();
    if (!name) e.name = 'กรุณาใส่ชื่อลูกค้า';
    else if (others.some(o => o.name.trim() === name)) e.name = 'มีลูกค้าชื่อนี้อยู่แล้ว';
    if (f.services.length === 0) e.services = 'เลือกบริการอย่างน้อย 1 อย่าง';
    setErr(e);
    if (Object.keys(e).length) return;
    // คงลำดับบริการตามรายการหลัก
    onSave({ ...f, name, contact: f.contact.trim(), phone: f.phone.trim(), services: SERVICES.filter(s => f.services.includes(s)) });
  };

  return (
    <Modal
      title={isNew ? `เพิ่มลูกค้าใหม่ (${initial.id})` : `แก้ไขข้อมูลลูกค้า ${initial.id}`}
      onClose={onClose}
      footer={<>
        <button className="btn lg" onClick={save}>{isNew ? 'บันทึกลูกค้าใหม่' : 'บันทึกการแก้ไข'}</button>
        <button className="btn w lg" onClick={onClose}>ยกเลิก</button>
      </>}
    >
      <div className="field">
        <label className="lbl" htmlFor="cl-name">ชื่อลูกค้า</label>
        <input id="cl-name" className={err.name ? 'fld bad' : 'fld'} value={f.name} onChange={e => set('name', e.target.value)} placeholder="เช่น บจ. ตัวอย่าง จำกัด" />
        {err.name && <span className="field-err">{err.name}</span>}
      </div>

      <div className="field">
        <span className="lbl">ประเภท</span>
        <div className="field-row" style={{ gap: 10 }}>
          {CLIENT_KINDS.map(k => (
            <button key={k} type="button" className={f.kind === k ? 'ch on' : 'ch'} aria-pressed={f.kind === k} onClick={() => set('kind', k as ClientKind)}>{k}</button>
          ))}
        </div>
      </div>

      <div className="field-row">
        <label className="check" style={{ flex: '1 1 200px' }}>
          <input type="checkbox" checked={f.vat} onChange={e => set('vat', e.target.checked)} />
          จดทะเบียน VAT (ยื่น ภ.พ.30)
        </label>
        {f.kind === 'นิติบุคคล' && (
          <div className="field">
            <label className="lbl" htmlFor="cl-ye">วันสิ้นรอบบัญชี</label>
            <select id="cl-ye" className="fld" value={f.yearEnd} onChange={e => set('yearEnd', e.target.value)}>
              {YEAR_ENDS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="field">
        <span className="lbl">บริการที่ใช้</span>
        <div className="opt-grid">
          {SERVICES.map(s => {
            const on = f.services.includes(s);
            return (
              <button key={s} type="button" className={on ? 'opt on' : 'opt'} aria-pressed={on} onClick={() => toggleService(s)}>
                <span className="box"><IconCheck size={16} sw={3} /></span><span>{s}</span>
              </button>
            );
          })}
        </div>
        {err.services && <span className="field-err">{err.services}</span>}
      </div>

      <div className="field">
        <label className="lbl" htmlFor="cl-staff">ผู้ทำบัญชีที่ดูแล</label>
        <select id="cl-staff" className="fld" value={f.staff} onChange={e => set('staff', e.target.value)}>
          <option value="">ยังไม่กำหนด</option>
          {staffOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="field-row">
        <div className="field">
          <label className="lbl" htmlFor="cl-contact">ผู้ติดต่อ</label>
          <input id="cl-contact" className="fld" value={f.contact} onChange={e => set('contact', e.target.value)} placeholder="เช่น คุณสมหญิง ฝ่ายบัญชี" />
        </div>
        <div className="field">
          <label className="lbl" htmlFor="cl-phone">เบอร์โทร</label>
          <input id="cl-phone" type="tel" className="fld" value={f.phone} onChange={e => set('phone', e.target.value)} placeholder="เช่น 081-234-5678" />
        </div>
      </div>
    </Modal>
  );
}
