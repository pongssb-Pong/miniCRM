'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type Cell, type StatusCls } from '@/lib/types';
import { IconCheck } from './Icons';
import StepRow from './StepRow';

type Bill = 'open' | 'paid' | 'late';
type Staff = 'all' | 'คุณสมชาย' | 'คุณวิภา';
type Client = { id: string; name: string; staff: string; vat: boolean; sso: boolean; partial: boolean };

// [id, ชื่อ, ผู้ทำบัญชี, จด VAT, มี สปส., ขั้นปัจจุบัน (0 = RV01 … 11 = จบ), ถูกส่งกลับแก้, เอกสารได้บางส่วน, ค่าบริการ]
const SEED: [string, string, string, number, number, number, number, number, Bill][] = [
  ['c1', 'บจ. ทองดี เทรดดิ้ง', 'คุณสมชาย', 1, 1, 2, 0, 0, 'open'],
  ['c2', 'บจ. ฟ้าใส ฟู้ดส์', 'คุณสมชาย', 1, 1, 4, 1, 0, 'paid'],
  ['c3', 'หจก. รุ่งเรืองการช่าง', 'คุณวิภา', 1, 1, 2, 0, 1, 'open'],
  ['c4', 'บจ. นาคา โลจิสติกส์', 'คุณสมชาย', 1, 1, 5, 0, 0, 'late'],
  ['c5', 'บจ. ใบเตย ดีไซน์', 'คุณวิภา', 1, 0, 2, 0, 1, 'late'],
  ['c6', 'บจ. สยามซอฟต์แวร์เฮาส์', 'คุณสมชาย', 1, 1, 3, 0, 0, 'open'],
  ['c7', 'บจ. แสงทอง การพิมพ์', 'คุณวิภา', 1, 1, 5, 0, 0, 'paid'],
  ['c8', 'บจ. เจริญยนต์ ออโต้', 'คุณสมชาย', 1, 1, 6, 0, 0, 'paid'],
  ['c9', 'นายวีระ ใจดี (บุคคลธรรมดา)', 'คุณวิภา', 0, 0, 7, 0, 0, 'paid'],
  ['c10', 'บจ. กรีนวัลเลย์ รีสอร์ท', 'คุณวิภา', 1, 1, 8, 0, 0, 'open'],
  ['c11', 'บจ. ทะเลทอง ซีฟู้ด', 'คุณสมชาย', 1, 1, 9, 0, 0, 'paid'],
  ['c12', 'บจ. วังน้ำเย็น ฟาร์ม', 'คุณวิภา', 1, 1, 11, 0, 0, 'paid'],
];

const BASE: Client[] = SEED.map(a => ({ id: a[0], name: a[1], staff: a[2], vat: !!a[3], sso: !!a[4], partial: !!a[7] }));

// [รหัส, ขั้นตอน, ใครทำ, ปุ่มเมื่อทำเสร็จ]
const STEPS: [string, string, string, string][] = [
  ['RV01', 'วางบิลค่าบริการรายเดือน', 'แอดมิน', 'วางบิลแล้ว'],
  ['RV02', 'ทวงเอกสาร ส่งเช็คลิสต์', 'แอดมิน', 'ส่งเช็คลิสต์แล้ว'],
  ['RV03', 'รับและลงทะเบียนเอกสาร', 'แอดมิน', 'เอกสารครบแล้ว'],
  ['RV04', 'บันทึกบัญชี', 'ผู้ทำบัญชี', 'บันทึกบัญชีเสร็จ'],
  ['RV05', 'ทำรายงานภาษีซื้อ-ขาย ร่างแบบ', 'ผู้ทำบัญชี', 'ส่งให้หัวหน้าทีมรีวิว'],
  ['RV06', 'รีวิวภาษี', 'หัวหน้าทีม', 'ผ่านรีวิว พร้อมยื่น'],
  ['RV07', 'ยื่น ภ.ง.ด.1, 3, 53 และ สปส.1-10', 'ผู้ทำบัญชี', 'ยื่นแล้ว'],
  ['RV08', 'ยื่น ภ.พ.30', 'ผู้ทำบัญชี', 'ยื่นแล้ว'],
  ['RV09', 'ส่งยอดภาษีและใบแจ้งยอดชำระให้ลูกค้า', 'แอดมิน', 'ส่งให้ลูกค้าแล้ว'],
  ['RV10', 'ติดตามหลักฐานการชำระภาษี', 'แอดมิน', 'ลูกค้าชำระภาษีแล้ว'],
  ['RV11', 'เก็บแฟ้ม คืนเอกสารต้นฉบับ', 'แอดมิน', 'ปิดแฟ้มแล้ว'],
];

const X = (t: string, c: StatusCls): Cell => ({ t, c });
const DASH = X('–', 's-dash');
const tax = (g: number, fix: boolean, filedAt: number): Cell =>
  g < 4 ? DASH : g === 4 ? (fix ? X('ต้องแก้ไข', 's-late') : X('กำลังร่าง', 's-do')) : g === 5 ? X('รอรีวิว', 's-wait') : g < filedAt ? X('พร้อมยื่น', 's-do') : X('ยื่นแล้ว', 's-ok');

const LEGEND: [StatusCls, string][] = [['s-ok', 'เสร็จ'], ['s-do', 'กำลังทำ / พร้อมยื่น'], ['s-wait', 'รอ'], ['s-late', 'ต้องแก้ / ค้าง'], ['s-none', 'ยังไม่เริ่ม']];
const COLS: [keyof ReturnType<typeof cellsOf>, string, string][] = [
  ['doc', 'เอกสาร', 'RV02–03'], ['book', 'บันทึกบัญชี', 'RV04'], ['pnd', 'ภ.ง.ด.1,3,53', 'RV05–07'], ['sso', 'สปส.', 'RV07'], ['vat', 'ภ.พ.30', 'RV08'],
  ['send', 'ส่งลูกค้า', 'RV09'], ['pay', 'ลูกค้าชำระภาษี', 'RV10'], ['file', 'ปิดแฟ้ม', 'RV11'], ['fee', 'ค่าบริการ', 'RV01/12'],
];

function cellsOf(b: Client, g: number, fix: boolean, bill: Bill) {
  return {
    doc: g <= 1 ? X('ยังไม่ทวง', 's-none') : g === 2 ? (b.partial ? X('ไม่ครบ', 's-late') : X('รอเอกสาร', 's-wait')) : X('ครบ', 's-ok'),
    book: g < 3 ? DASH : g === 3 ? X('กำลังทำ', 's-do') : X('เสร็จ', 's-ok'),
    pnd: tax(g, fix, 7),
    sso: b.sso ? tax(g, fix, 7) : X('ไม่มี', 's-none'),
    vat: b.vat ? tax(g, fix, 8) : X('ไม่มี', 's-none'),
    send: g < 8 ? DASH : g === 8 ? X('รอส่ง', 's-wait') : X('ส่งแล้ว', 's-ok'),
    pay: g < 9 ? DASH : g === 9 ? X('รอลูกค้าชำระ', 's-wait') : X('ชำระแล้ว', 's-ok'),
    file: g < 10 ? DASH : g === 10 ? X('รอปิดแฟ้ม', 's-wait') : X('ปิดแล้ว', 's-ok'),
    fee: bill === 'paid' ? X('ชำระแล้ว', 's-ok') : bill === 'late' ? X('ค้างชำระ', 's-late') : g >= 1 ? X('วางบิลแล้ว', 's-do') : X('ยังไม่วางบิล', 's-none'),
  };
}

const fromSeed = <T,>(f: (a: (typeof SEED)[number]) => T) => Object.fromEntries(SEED.map(a => [a[0], f(a)])) as Record<string, T>;

export default function MonthlyView() {
  const [stage, setStage] = useState(() => fromSeed(a => a[5]));
  const [fix, setFix] = useState(() => fromSeed(a => !!a[6]));
  const [bill, setBill] = useState(() => fromSeed(a => a[8]));
  const [sel, setSel] = useState('c4');
  const [staff, setStaff] = useState<Staff>('all');
  const [pending, setPending] = useState(false);
  const [msg, setMsg] = useState('');

  let list = BASE.filter(b => staff === 'all' || b.staff === staff);
  if (pending) list = list.filter(b => stage[b.id] < 11 || bill[b.id] !== 'paid');

  const sum = {
    doc: list.filter(b => stage[b.id] <= 2).length,
    rev: list.filter(b => stage[b.id] === 5).length,
    ready: list.filter(b => stage[b.id] === 6).length,
    filed: list.filter(b => stage[b.id] >= 7).length,
    fee: list.filter(b => bill[b.id] === 'late').length,
  };

  const cur = BASE.find(b => b.id === sel) ?? BASE[0];
  const g = stage[cur.id];
  const go = (n: number) => setStage(prev => ({ ...prev, [cur.id]: n }));
  const setFixFor = (v: boolean) => setFix(prev => ({ ...prev, [cur.id]: v }));
  // ขยับทุกรายที่ยังไม่ถึงขั้น min ให้มาอยู่ขั้น min
  const atLeast = (min: number) => setStage(prev => Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, Math.max(v, min)])));

  const bulkBill = () => { atLeast(1); setMsg('RV01 วางบิลค่าบริการเดือน ธ.ค. ให้ลูกค้า 67 ราย แล้ว ส่งทางกลุ่ม LINE และอีเมล'); };
  const bulkList = () => { atLeast(2); setMsg('RV02 ส่งเช็คลิสต์เอกสารเดือน พ.ย. ให้ลูกค้า 67 ราย แล้ว ระบบจะเตือนซ้ำวันที่ 5 และวันที่ 8'); };

  const b = bill[cur.id];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>ตารางงานรายเดือน</h1>
          <p>งานภาษีเดือน <b>พ.ย. 2569</b> · ทำในเดือน ธ.ค. · กดชื่อลูกค้าเพื่อทำขั้นตอนถัดไป</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button className="btn w" onClick={bulkBill}>RV01 วางบิลทุกราย</button>
          <button className="btn" onClick={bulkList}>RV02 ส่งเช็คลิสต์ทุกราย</button>
        </div>
      </div>

      {msg && (
        <div role="status" className="status-msg">
          <IconCheck sw={2.4} />
          <span style={{ flex: 1 }}>{msg}</span>
          <button onClick={() => setMsg('')} style={{ border: 0, background: 'none', font: 'inherit', color: '#17633F', cursor: 'pointer', minHeight: 36 }}>ปิด</button>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Sum label="เอกสารยังไม่ครบ" n={sum.doc} color="#7A4E00" />
        <Sum label="รอรีวิว" n={sum.rev} color="#7A4E00" />
        <Sum label="พร้อมยื่น" n={sum.ready} color="#104683" />
        <Sum label="ยื่น ภ.ง.ด./สปส. แล้ว" n={sum.filed} color="#17633F" />
        <Sum label="ค่าบริการค้างชำระ" n={sum.fee} color="#A3121C" />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 15, fontWeight: 600, marginRight: 4 }}>ผู้รับผิดชอบ:</span>
        {(['all', 'คุณสมชาย', 'คุณวิภา'] as Staff[]).map(s => (
          <button key={s} className={staff === s ? 'chip sm on' : 'chip sm'} onClick={() => setStaff(s)}>{s === 'all' ? 'ทั้งหมด' : s}</button>
        ))}
        <span style={{ width: 12 }} />
        <button className={pending ? 'chip sm on' : 'chip sm'} onClick={() => setPending(p => !p)} aria-pressed={pending}>เฉพาะรายที่งานยังไม่จบ</button>
        <span style={{ flex: 1 }} />
        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: 13 }}>
          {LEGEND.map(([c, t]) => <span key={c} className={`st ${c}`}>{t}</span>)}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <section className="card" style={{ flex: '999 1 640px', minWidth: 0, overflow: 'hidden' }}>
          <div className="scroll-x">
            <table className="t-tight">
              <thead>
                <tr>
                  <th style={{ minWidth: 190 }}>ลูกค้า</th>
                  {COLS.map(([k, t, rv]) => <th key={k}>{t}<br />{rv}</th>)}
                </tr>
              </thead>
              <tbody>
                {list.map(c => {
                  const cells = cellsOf(c, stage[c.id], fix[c.id], bill[c.id]);
                  return (
                    <tr key={c.id} className={c.id === sel ? 'sel' : ''}>
                      <td>
                        <button className="lnk" onClick={() => setSel(c.id)}>{c.name}</button>
                        <div style={{ fontSize: 13, color: '#4F5866' }}>{c.staff}</div>
                      </td>
                      {COLS.map(([k]) => <td key={k}><span className={`st ${cells[k].c}`}>{cells[k].t}</span></td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ margin: 0, padding: '12px 16px', fontSize: 14, color: '#4F5866' }}>แสดง {list.length} จาก 67 ราย (ข้อมูลสมมติ)</p>
        </section>

        <aside className="card" style={{ flex: '1 1 340px', padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontSize: 14, color: '#4F5866' }}>ขั้นตอนของลูกค้า · เดือน พ.ย.</div>
            <h2 style={{ margin: '2px 0 0', fontSize: 20 }}>{cur.name}</h2>
            <div style={{ fontSize: 14, color: '#4F5866' }}>ผู้ทำบัญชี {cur.staff} · <Link href={R.clientDetail}>ดูข้อมูลลูกค้า</Link></div>
          </div>

          {STEPS.map(([code, title, who, doneLabel], i) => {
            const isCur = i === g;
            let btn = doneLabel;
            let note = i < g ? 'เสร็จแล้ว' : isCur ? 'ขั้นตอนปัจจุบัน' : 'ยังไม่ถึง';
            if (i === 7 && !cur.vat) { btn = 'ไม่ได้จด VAT ข้ามขั้นนี้'; if (i < g) note = 'ไม่ต้องยื่น'; }
            if (i === 4 && isCur && fix[cur.id]) note = 'ถูกส่งกลับแก้ไข';
            if (i === 2 && isCur && cur.partial) note = 'ได้รับแล้วบางส่วน ยังไม่ครบ';
            return (
              <StepRow key={code} n={i < g ? '✓' : String(i + 1)} mk={i < g ? 'ok' : isCur ? 'cur' : 'todo'} code={code} title={title} who={who} note={note}>
                {isCur && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    <button className="btn wrap" onClick={() => { go(i + 1); if (i === 4) setFixFor(false); }}>{btn}</button>
                    {i === 5 && (
                      <button className="btn r wrap" onClick={() => { go(4); setFixFor(true); }}>ไม่ผ่าน ส่งกลับแก้ไข (RV05)</button>
                    )}
                    {(i === 2 || i === 9 || i === 10) && <Link className="btn w" href={R.intake}>เปิดฟอร์มเอกสาร</Link>}
                  </div>
                )}
              </StepRow>
            );
          })}

          <StepRow
            n={b === 'paid' ? '✓' : '12'} mk={b === 'paid' ? 'ok' : b === 'late' ? 'cur' : 'todo'}
            code="RV12" title="ติดตามรับชำระค่าบริการ ออกใบเสร็จ" who="แอดมิน"
            note={b === 'paid' ? 'ชำระแล้ว' : b === 'late' ? 'ค้างชำระ เกินเครดิต' : 'รอครบกำหนดตามเครดิต'}
          >
            {b !== 'paid' && g >= 1 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button className="btn wrap" onClick={() => setBill(prev => ({ ...prev, [cur.id]: 'paid' }))}>รับชำระแล้ว ออกใบเสร็จ</button>
              </div>
            )}
          </StepRow>

          <button className="btn w" onClick={() => { if (g > 0) go(g - 1); }} style={{ alignSelf: 'flex-start' }}>ย้อนกลับ 1 ขั้น</button>
        </aside>
      </div>
    </>
  );
}

function Sum({ label, n, color }: { label: string; n: number; color: string }) {
  return (
    <div className="card" style={{ flex: '1 1 150px', padding: '12px 16px' }}>
      <div style={{ fontSize: 14, color: '#4F5866' }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color }}>{n}</div>
    </div>
  );
}