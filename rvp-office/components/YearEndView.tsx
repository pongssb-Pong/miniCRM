'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R } from '@/lib/types';
import StepRow from './StepRow';

type Period = 'sep' | 'dec';
type Kind = 'wait' | 'do';

// [id, ชื่อ, ผู้ทำบัญชี, ขั้นปัจจุบัน (0 = RV13 … 10 = จบ), ขั้นที่เลยกำหนด (-1 = ไม่เลย)]
const SEED: [string, string, string, number, number][] = [
  ['y1', 'บจ. เจริญยนต์ ออโต้', 'คุณสมชาย', 3, -1],
  ['y2', 'บจ. พรทิพย์ เคมีภัณฑ์', 'คุณวิภา', 4, 4],
  ['y3', 'บจ. มณีรัตน์ จิวเวลรี่', 'คุณสมชาย', 1, 1],
  ['y4', 'บจ. ศรีสยาม พลาสติก', 'คุณสมชาย', 2, -1],
  ['y5', 'บจ. โชคชัย อะโกร', 'คุณวิภา', 2, 2],
  ['y6', 'บจ. วังน้ำเย็น ฟาร์ม', 'คุณวิภา', 3, -1],
  ['y7', 'บจ. กรีนวัลเลย์ รีสอร์ท', 'คุณวิภา', 5, -1],
  ['y8', 'บจ. ภูผา คอนสตรัคชั่น', 'คุณสมชาย', 6, -1],
];
const BASE = SEED.map(a => ({ id: a[0], name: a[1], staff: a[2], lateAt: a[4] }));

// [รหัส, ขั้นตอน, ชื่อสั้น, ใครทำ, สถานะ, ชนิดสี, กำหนด (รอบ 30 ก.ย. 69)]
const Y: [string, string, string, string, string, Kind, string][] = [
  ['RV13', 'วางบิลงวดแรก และขอเอกสารสิ้นปี', 'วางบิล/ขอเอกสาร', 'แอดมิน', 'รอเอกสารสิ้นปี', 'wait', '15 ต.ค. 69'],
  ['RV14', 'ปิดงบ ปรับปรุงรายการ ทำงบทดลอง', 'ปิดงบ', 'ผู้ทำบัญชี', 'กำลังปิดงบ', 'do', '30 พ.ย. 69'],
  ['RV15', 'ตรวจและอนุมัติงบ', 'อนุมัติงบ', 'หัวหน้าทีม', 'รออนุมัติงบ', 'wait', '15 ธ.ค. 69'],
  ['RV16', 'ตรวจสอบบัญชี', 'ตรวจสอบ', 'CPA', 'กำลังตรวจสอบ', 'do', '31 ธ.ค. 69'],
  ['RV17', 'ขอเอกสารเพิ่มจากลูกค้าตามที่ CPA ขอ', 'เอกสารเพิ่ม', 'แอดมิน', 'รอเอกสารเพิ่ม', 'wait', 'ลูกค้าตอบใน 5 วันทำการ'],
  ['RV18', 'ลงนามรายงานผู้สอบบัญชี', 'CPA ลงนาม', 'CPA', 'รอ CPA ลงนาม', 'wait', '10 ม.ค. 70'],
  ['RV19', 'ส่งงบให้ลูกค้าเซ็น จัดประชุมผู้ถือหุ้น', 'ลูกค้าเซ็น', 'แอดมิน', 'รอลูกค้าเซ็น', 'wait', '15 ม.ค. 70 · ประชุมภายใน 31 ม.ค.'],
  ['RV20', 'ยื่นงบการเงิน DBD e-Filing', 'ยื่น DBD', 'ผู้ทำบัญชี', 'รอยื่นงบ DBD', 'do', 'ภายใน 1 เดือนหลังประชุม'],
  ['RV21', 'ยื่น ภ.ง.ด.50 ส่งยอดภาษีให้ลูกค้า', 'ยื่น ภ.ง.ด.50', 'ผู้ทำบัญชี', 'รอยื่น ภ.ง.ด.50', 'do', '27 ก.พ. 70'],
  ['RV22', 'ติดตามชำระภาษีและค่าบริการงวดสุดท้าย เก็บแฟ้ม', 'ปิดแฟ้ม', 'แอดมิน', 'รอปิดงาน', 'do', '31 มี.ค. 70'],
];

// ปุ่มของแต่ละขั้น: [ข้อความ, ไปขั้น, คลาสปุ่ม] ตามทางแยกใน FlowChart
const ACTS: Record<number, [string, number, string?][]> = {
  0: [['ได้รับเอกสารสิ้นปีครบแล้ว', 1]],
  1: [['ส่งร่างงบให้หัวหน้าทีม', 2]],
  2: [['อนุมัติงบ ส่งให้ CPA', 3], ['ไม่อนุมัติ ส่งกลับแก้ (RV14)', 1, 'btn r']],
  3: [['ตรวจเสร็จ ไม่มีรายการปรับปรุง', 5], ['ต้องการเอกสารเพิ่ม (RV17)', 4, 'btn w'], ['มีรายการปรับปรุง ส่งกลับ (RV14)', 1, 'btn r']],
  4: [['ได้รับเอกสารเพิ่มแล้ว ส่งกลับให้ CPA', 3]],
  5: [['ลงนามรายงานผู้สอบบัญชีแล้ว', 6]],
  6: [['ลูกค้าเซ็นงบและประชุมแล้ว', 7]],
  7: [['ยื่นงบ DBD แล้ว', 8]],
  8: [['ยื่น ภ.ง.ด.50 แล้ว ส่งยอดให้ลูกค้า', 9]],
  9: [['ปิดงานประจำปี', 10]],
};

const DEC_PLAN: [string, string, string][] = [
  ['RV13 ขอเอกสารสิ้นปี', '15 ม.ค.', ''],
  ['RV14 ปิดงบ ทำงบทดลอง', '15 ก.พ.', ''],
  ['RV15 อนุมัติงบ', '28 ก.พ.', ''],
  ['RV16–RV17 ตรวจสอบบัญชี', 'มี.ค. ตามคิว', ''],
  ['RV18 CPA ลงนาม', '10 เม.ย.', ''],
  ['RV19 ลูกค้าเซ็น / ประชุม', '15 เม.ย.', '30 เม.ย.'],
  ['RV20 ยื่นงบ DBD', '15 พ.ค.', '1 เดือนหลังประชุม'],
  ['RV21 ยื่น ภ.ง.ด.50', '20 พ.ค.', '30 พ.ค. (+8 วันออนไลน์)'],
  ['RV22 ปิดงานประจำปี', '30 มิ.ย.', ''],
];

const CPA_QUEUE = [
  { t: 'ก.พ. 2570', n: 12, w: 23, c: '#104683' },
  { t: 'มี.ค. 2570', n: 26, w: 50, c: '#104683' },
  { t: 'เม.ย. 2570 (ต้องเสร็จก่อน 10 เม.ย.)', n: 14, w: 27, c: '#DA1921' },
];

export default function YearEndView() {
  const [stage, setStage] = useState<Record<string, number>>(() => Object.fromEntries(SEED.map(a => [a[0], a[3]])));
  const [sel, setSel] = useState('y1');
  const [period, setPeriod] = useState<Period>('sep');
  const [decStarted, setDecStarted] = useState(false);

  const cur = BASE.find(b => b.id === sel) ?? BASE[0];
  const g = stage[cur.id];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>งานปิดงบและสอบบัญชี</h1>
          <p>ขั้นตอน RV13–RV22 ของลูกค้านิติบุคคลแต่ละราย แยกตามวันสิ้นรอบบัญชี</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <button className={period === 'sep' ? 'tb-pill on' : 'tb-pill'} onClick={() => setPeriod('sep')}>รอบสิ้นสุด 30 ก.ย. 2569 · 8 ราย (กำลังทำ)</button>
        <button className={period === 'dec' ? 'tb-pill on' : 'tb-pill'} onClick={() => setPeriod('dec')}>รอบสิ้นสุด 31 ธ.ค. 2569 · 52 ราย (เริ่ม ม.ค. 70)</button>
      </div>

      {period === 'sep' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))', gap: 10 }}>
            {Y.map((y, i) => {
              const n = BASE.filter(b => stage[b.id] === i).length;
              return (
                <div key={y[0]} className={n ? 'card pq on' : 'card pq'} style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#104683' }}>{y[0]}</div>
                  <div style={{ fontSize: 13, color: '#4F5866', minHeight: 36 }}>{y[2]}</div>
                  <div style={{ fontSize: 24, fontWeight: 700 }}>{n}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 15 }}>
            <span className="st s-late">กฎหมาย: ประชุมผู้ถือหุ้นอนุมัติงบภายใน 31 ม.ค. 2570</span>
            <span className="st s-late">ยื่นงบ DBD ภายใน 1 เดือนหลังวันประชุม</span>
            <span className="st s-late">ภ.ง.ด.50 ภายใน 27 ก.พ. 2570 (150 วัน)</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
            <section className="card" style={{ flex: '999 1 600px', minWidth: 0, overflow: 'hidden' }}>
              <div className="scroll-x">
                <table className="t-mid">
                  <thead><tr><th style={{ minWidth: 180 }}>ลูกค้า</th><th style={{ minWidth: 170 }}>ความคืบหน้า</th><th>ขั้นปัจจุบัน</th><th>สถานะ</th><th>กำหนดถัดไป</th></tr></thead>
                  <tbody>
                    {BASE.map(b => {
                      const s = stage[b.id];
                      const late = s === b.lateAt;
                      const done = s >= 10;
                      const y = Y[Math.min(s, 9)];
                      return (
                        <tr key={b.id} className={b.id === sel ? 'sel' : ''}>
                          <td><button className="lnk" onClick={() => setSel(b.id)}>{b.name}</button><div style={{ fontSize: 13, color: '#4F5866' }}>{b.staff}</div></td>
                          <td>
                            <div style={{ display: 'flex', gap: 3 }} aria-hidden="true">
                              {Y.map((_, i) => <span key={i} className={`dot ${i < s ? 'ok' : i === s ? (late ? 'late' : 'cur') : ''}`} />)}
                            </div>
                            <div style={{ fontSize: 13, color: '#4F5866', marginTop: 4 }}>ขั้นที่ {Math.min(s + 1, 10)} จาก 10</div>
                          </td>
                          <td><b>{done ? 'เสร็จ' : y[0]}</b> {done ? 'ปิดงานประจำปีแล้ว' : y[2]}</td>
                          <td><span className={`st ${done ? 's-ok' : late ? 's-late' : 's-' + y[5]}`}>{done ? 'ปิดงานประจำปี' : late ? 'เลยกำหนด · ' + y[4] : y[4]}</span></td>
                          <td style={{ fontSize: 14 }}>{done ? '–' : (late ? 'เลยเป้า ' : '') + y[6]}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="card" style={{ flex: '1 1 340px', padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <div style={{ fontSize: 14, color: '#4F5866' }}>ขั้นตอนปิดงบ · รอบ 30 ก.ย. 69</div>
                <h2 style={{ margin: '2px 0 0', fontSize: 20 }}>{cur.name}</h2>
                <div style={{ fontSize: 14, color: '#4F5866' }}>ผู้ทำบัญชี {cur.staff} · หัวหน้าทีม คุณอรุณ · CPA คุณประเสริฐ</div>
              </div>
              {Y.map((y, i) => (
                <StepRow key={y[0]} n={i < g ? '✓' : String(i + 1)} mk={i < g ? 'ok' : i === g ? 'cur' : 'todo'} code={y[0]} title={y[1]} who={y[3]} note={i < g ? 'เสร็จแล้ว' : i === g ? y[4] : 'ยังไม่ถึง'}>
                  {i === g && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {(ACTS[i] ?? []).map(([label, to, cls]) => (
                        <button key={label} className={`${cls ?? 'btn'} wrap`} onClick={() => setStage(prev => ({ ...prev, [cur.id]: to }))}>{label}</button>
                      ))}
                      {(i === 0 || i === 4 || i === 6) && <Link className="btn w" href={R.intake}>เปิดฟอร์มรับ-ส่งเอกสาร</Link>}
                    </div>
                  )}
                </StepRow>
              ))}
            </aside>
          </div>
        </div>
      )}

      {period === 'dec' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
          <section className="card" style={{ flex: '1 1 420px', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 20 }}>เริ่มงานปิดงบ 52 ราย</h2>
            <p style={{ margin: 0, fontSize: 15, color: '#4F5866' }}>วันที่ 1 ม.ค. 2570 ระบบจะสร้างงาน RV13 ให้ลูกค้าทุกรายที่สิ้นรอบ 31 ธ.ค. อัตโนมัติ หรือกดเริ่มเองได้</p>
            <button className="btn wrap" onClick={() => setDecStarted(true)} style={{ alignSelf: 'flex-start' }}>RV13 วางบิลงวดแรก + ขอเอกสารสิ้นปี (52 ราย)</button>
            {decStarted && (
              <div role="status" style={{ padding: '12px 14px', borderRadius: 10, background: '#E2F3E9', color: '#17633F', fontWeight: 600 }}>ส่งใบแจ้งหนี้และรายการเอกสารสิ้นปีให้ลูกค้า 52 ราย แล้ว ระบบจะเตือนลูกค้าที่ยังไม่ส่งในวันที่ 31 ม.ค.</div>
            )}
            <table>
              <thead><tr><th>ขั้นตอน</th><th>เป้าของสำนักงาน</th><th>กฎหมาย</th></tr></thead>
              <tbody>
                {DEC_PLAN.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}
              </tbody>
            </table>
          </section>
          <section className="card" style={{ flex: '1 1 360px', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 20 }}>วางคิวตรวจสอบของ CPA ล่วงหน้า</h2>
            <p style={{ margin: 0, fontSize: 15, color: '#4F5866' }}>เริ่มกับลูกค้าที่ส่งเอกสารพร้อมก่อน เพื่อไม่ให้งานไปกองช่วง มี.ค.–เม.ย.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {CPA_QUEUE.map(q => (
                <div key={q.t}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{q.t}</span><b>{q.n} ราย</b></div>
                  <div className="bar"><div style={{ width: `${q.w}%`, background: q.c }} /></div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
