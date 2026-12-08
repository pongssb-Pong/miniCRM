'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type StatusCls } from '@/lib/types';
import { IconCheck } from './Icons';

type Dir = 'in' | 'out';
// [ขั้นตอน, ชื่อเอกสาร, รายการในเช็คลิสต์, สถานะเมื่อครบ, สถานะเมื่อไม่ครบ]
type DocStep = [string, string, string[], string, string];
type LogEntry = { time: string; dir: string; ch: string; c: string; client: string; what: string; res: string; cls: StatusCls };

const IN: DocStep[] = [
  ['RV03', 'เอกสารรายเดือน (ภาษีซื้อ-ขาย Statement ใบสำคัญจ่าย)', ['ใบกำกับภาษีซื้อ', 'ใบกำกับภาษีขาย', 'Statement ธนาคาร', 'ใบสำคัญจ่าย', 'รายการเงินเดือน (สปส.)'], 'เอกสารครบ', 'เอกสารไม่ครบ'],
  ['RV10', 'หลักฐานการชำระภาษีรายเดือน', ['หลักฐานชำระ ภ.ง.ด.1', 'หลักฐานชำระ ภ.ง.ด.3, 53', 'หลักฐานชำระ สปส.1-10', 'หลักฐานชำระ ภ.พ.30'], 'ลูกค้าชำระภาษีแล้ว', 'ชำระบางแบบ'],
  ['RV13', 'เอกสารสิ้นปี', ['Statement เดือน ธ.ค.', 'ยอดสินค้าคงเหลือ', 'สัญญาและเอกสารสำคัญ'], 'ได้เอกสารสิ้นปีครบ', 'รอเอกสารสิ้นปี'],
  ['RV17', 'เอกสารเพิ่มที่ CPA ขอ', ['หนังสือยืนยันยอดธนาคาร', 'รายละเอียดลูกหนี้คงค้าง', 'สัญญาเช่า'], 'ได้รับเอกสารเพิ่ม', 'รอเอกสารเพิ่ม'],
  ['RV19', 'งบที่ลูกค้าเซ็น และรายงานการประชุม', ['งบการเงินที่กรรมการเซ็น', 'รายงานการประชุมผู้ถือหุ้น'], 'ลูกค้าเซ็นงบแล้ว', 'รอลูกค้าเซ็น'],
  ['RV22', 'หลักฐานชำระ ภ.ง.ด.50 และค่าบริการ', ['หลักฐานชำระ ภ.ง.ด.50', 'หลักฐานชำระค่าบริการงวดสุดท้าย'], 'ปิดงานประจำปี', 'รอชำระ'],
];
const OUT: DocStep[] = [
  ['RV01', 'ใบแจ้งหนี้ค่าบริการรายเดือน', ['ใบแจ้งหนี้ค่าบริการ'], 'วางบิลแล้ว', 'ยังไม่วางบิล'],
  ['RV02', 'เช็คลิสต์เอกสารที่ลูกค้าต้องส่ง', ['เช็คลิสต์เอกสารเดือนนี้'], 'รอเอกสาร', 'ยังไม่ส่ง'],
  ['RV09', 'สรุปยอดภาษีและใบแจ้งยอดชำระ', ['สรุปยอดภาษี', 'ใบแจ้งยอดชำระ ภ.ง.ด./สปส. (ภายใน 15 ธ.ค.)', 'ใบแจ้งยอดชำระ ภ.พ.30 (ภายใน 23 ธ.ค.)'], 'รอลูกค้าชำระภาษี', 'ส่งบางส่วน'],
  ['RV11', 'คืนเอกสารต้นฉบับ', ['ใบกำกับภาษีต้นฉบับ', 'ใบสำคัญจ่าย', 'เอกสารอื่น ๆ'], 'ปิดแฟ้มแล้ว', 'คืนบางส่วน'],
  ['RV12', 'ใบเสร็จรับเงินค่าบริการ', ['ใบเสร็จรับเงิน'], 'ชำระค่าบริการแล้ว', 'ยังไม่ส่ง'],
  ['RV13', 'ใบแจ้งหนี้ค่าปิดงบงวดแรก และรายการเอกสารสิ้นปี', ['ใบแจ้งหนี้ค่าปิดงบและสอบบัญชี', 'รายการเอกสารสิ้นปี'], 'รอเอกสารสิ้นปี', 'ส่งบางส่วน'],
  ['RV17', 'รายการเอกสารที่ CPA ขอเพิ่ม', ['รายการเอกสารที่ขอเพิ่ม'], 'รอเอกสารเพิ่ม', 'ยังไม่ส่ง'],
  ['RV19', 'งบการเงินให้ลูกค้าเซ็น', ['งบการเงินและรายงานผู้สอบบัญชี', 'แบบรายงานการประชุมผู้ถือหุ้น'], 'รอลูกค้าเซ็น', 'ส่งบางส่วน'],
  ['RV21', 'แบบ ภ.ง.ด.50 และใบแจ้งยอดชำระ', ['แบบ ภ.ง.ด.50', 'ใบแจ้งยอดชำระ'], 'ยื่น ภ.ง.ด.50 แล้ว', 'ส่งบางส่วน'],
];

const CLIENTS = ['บจ. ทองดี เทรดดิ้ง', 'บจ. ฟ้าใส ฟู้ดส์', 'หจก. รุ่งเรืองการช่าง', 'บจ. นาคา โลจิสติกส์', 'บจ. ใบเตย ดีไซน์', 'บจ. สยามซอฟต์แวร์เฮาส์', 'บจ. พรทิพย์ เคมีภัณฑ์', 'บจ. ภูผา คอนสตรัคชั่น', 'บจ. ทะเลทอง ซีฟู้ด'];
const CHANNELS = ['LINE', 'อีเมล', 'ไปรษณีย์', 'แมสเซนเจอร์', 'ลูกค้ามาส่งเอง'];

const LOG_SEED: LogEntry[] = [
  { time: '09:12', dir: 'รับเข้า', ch: 'LINE', c: 'RV03', client: 'บจ. ทองดี เทรดดิ้ง', what: 'Statement ธนาคาร (1 จาก 5 รายการ)', res: 'เอกสารไม่ครบ', cls: 's-wait' },
  { time: '08:40', dir: 'ส่งออก', ch: 'แมสเซนเจอร์', c: 'RV11', client: 'บจ. ฟ้าใส ฟู้ดส์', what: 'คืนเอกสารต้นฉบับเดือน ต.ค.', res: 'ปิดแฟ้มแล้ว', cls: 's-ok' },
  { time: '08:15', dir: 'รับเข้า', ch: 'LINE', c: 'RV10', client: 'บจ. ทะเลทอง ซีฟู้ด', what: 'หลักฐานชำระ ภ.ง.ด.3, 53', res: 'ลูกค้าชำระภาษีแล้ว', cls: 's-ok' },
];

const nowHHMM = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

export default function IntakeForm() {
  const [dir, setDir] = useState<Dir>('in');
  const [client, setClient] = useState(CLIENTS[0]);
  const [step, setStep] = useState('RV03');
  const [ch, setCh] = useState('LINE');
  const [checks, setChecks] = useState<Record<number, boolean>>({});
  const [date, setDate] = useState('2026-12-07');
  const [note, setNote] = useState('');
  const [file, setFile] = useState(false);
  const [saved, setSaved] = useState(false);
  const [lastMsg, setLastMsg] = useState('');
  const [err, setErr] = useState('');
  const [log, setLog] = useState<LogEntry[]>(LOG_SEED);

  const L = dir === 'in' ? IN : OUT;
  const cur = L.find(x => x[0] === step) ?? L[0];
  const got = cur[2].filter((_, i) => checks[i]).length;
  const total = cur[2].length;
  const result = got === 0 ? 'ยังไม่ได้ติ๊ก' : got === total ? cur[3] : cur[4];
  const resCls: StatusCls = got === 0 ? 's-do' : got === total ? 's-ok' : 's-wait';

  const fresh = () => { setChecks({}); setSaved(false); setErr(''); };
  const pickDir = (d: Dir) => { setDir(d); setStep(d === 'in' ? 'RV03' : 'RV09'); fresh(); };

  const save = () => {
    if (!got) { setErr('กรุณาติ๊กเอกสารอย่างน้อย 1 รายการในข้อ 5'); return; }
    const what = cur[2].filter((_, i) => checks[i]).join(', ') + ` (${got} จาก ${total} รายการ)`;
    setLog(prev => [{ time: nowHHMM(), dir: dir === 'in' ? 'รับเข้า' : 'ส่งออก', ch, c: cur[0], client, what, res: result, cls: resCls }, ...prev]);
    setChecks({}); setNote(''); setFile(false); setErr(''); setSaved(true);
    setLastMsg(`${client} · ${cur[0]} · สถานะเป็น “${result}”`);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>รับ-ส่งเอกสาร</h1>
          <p>บันทึกทุกครั้งที่มีเอกสารเข้าหรือออก ทำตามข้อ 1 ถึง 5 แล้วกดบันทึก</p>
        </div>
      </div>

      {saved && (
        <div role="status" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 12, background: '#E2F3E9', color: '#17633F' }}>
          <IconCheck size={26} sw={2.4} />
          <span style={{ flex: '1 1 300px', fontSize: 17 }}><b>บันทึกแล้ว</b> · {lastMsg}</span>
          <Link href={R.monthly} style={{ color: '#17633F', fontWeight: 700 }}>ดูในตารางงาน</Link>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <section className="card" style={{ flex: '999 1 560px', minWidth: 0, padding: 22, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="q-title"><span className="num">1</span>เอกสารเข้า หรือ ออก?</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button className={dir === 'in' ? 'big on' : 'big'} onClick={() => pickDir('in')} aria-pressed={dir === 'in'}>รับเอกสารเข้า (จากลูกค้า)</button>
              <button className={dir === 'out' ? 'big on' : 'big'} onClick={() => pickDir('out')} aria-pressed={dir === 'out'}>ส่งเอกสารออก (ให้ลูกค้า)</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="q-title"><span className="num">2</span><label htmlFor="cl">ลูกค้า</label></div>
            <select id="cl" className="fld" value={client} onChange={e => { setClient(e.target.value); setSaved(false); }}>
              {CLIENTS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="q-title"><span className="num">3</span>เป็นเอกสารของขั้นตอนไหน</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 8 }}>
              {L.map(x => (
                <button key={x[0]} className={x[0] === cur[0] ? 'opt on' : 'opt'} onClick={() => { setStep(x[0]); fresh(); }} aria-pressed={x[0] === cur[0]}>
                  <b style={{ color: '#104683' }}>{x[0]}</b><span>{x[1]}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="q-title"><span className="num">4</span>ช่องทาง</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CHANNELS.map(t => <button key={t} className={ch === t ? 'ch on' : 'ch'} onClick={() => setCh(t)} aria-pressed={ch === t}>{t}</button>)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="q-title"><span className="num">5</span>ติ๊กเอกสารที่{dir === 'in' ? 'ได้รับ' : 'ส่ง'}จริง</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {cur[2].map((t, i) => {
                const on = !!checks[i];
                return (
                  <button key={t} className={on ? 'opt on' : 'opt'} onClick={() => { setChecks(c => ({ ...c, [i]: !c[i] })); setSaved(false); }} aria-pressed={on}>
                    <span className="box"><IconCheck size={16} sw={3} /></span>
                    <span>{t}</span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', fontSize: 16 }}>
              <span>ครบ <b>{got}</b> จาก {total} รายการ</span>
              <span>สถานะหลังบันทึก:</span><span className={`st ${resCls}`}>{result}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label className="lbl" htmlFor="dt">วันที่</label>
              <input id="dt" className="fld" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="lbl">ไฟล์สแกน (เก็บเข้า Google Drive)</span>
              <button className="btn w lg" onClick={() => setFile(f => !f)}>{file ? 'แนบแล้ว: scan_เอกสาร.pdf (กดเพื่อลบ)' : 'เลือกไฟล์สแกน'}</button>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label className="lbl" htmlFor="nt">หมายเหตุ (ถ้ามี)</label>
            <textarea id="nt" className="fld" rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="เช่น ยังขาด Statement บัญชีที่ 2" style={{ padding: '10px 12px', minHeight: 72 }} />
          </div>
          {err && <div role="alert" style={{ color: '#A3121C', fontWeight: 600 }}>{err}</div>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn lg" onClick={save} style={{ minWidth: 200 }}>บันทึก</button>
            <button className="btn w lg" onClick={() => { fresh(); setNote(''); setFile(false); }}>ล้างฟอร์ม</button>
          </div>
        </section>

        <aside className="card" style={{ flex: '1 1 320px', padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 19 }}>บันทึกวันนี้</h2>
          {log.map((l, i) => (
            <div key={log.length - i} style={{ padding: '10px 0', borderBottom: '1px solid #E6EAF0', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 14, color: '#4F5866' }}><span>{l.time} · {l.dir} · {l.ch}</span><b style={{ color: '#104683' }}>{l.c}</b></div>
              <div style={{ fontWeight: 600 }}>{l.client}</div>
              <div style={{ fontSize: 14, color: '#4F5866' }}>{l.what}</div>
              <span className={`st ${l.cls}`} style={{ alignSelf: 'flex-start' }}>{l.res}</span>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
