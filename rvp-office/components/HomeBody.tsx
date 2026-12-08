'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type HomeRole, type StatusCls } from '@/lib/types';
import { IconAlert } from './Icons';

type Tab = 'today' | 'late' | 'review';
type Task = { tab: Tab; code: string; title: string; client: string; due: string; status: string; cls: StatusCls; act: string; href: string; late?: boolean };
type RoleData = { person: string; roleLabel: string; mainHref: string; mainLabel: string; reviewHint: string; steps: [string, string][]; tasks: Task[] };

const T = (tab: Tab, code: string, title: string, client: string, due: string, status: string, cls: StatusCls, act: string, href: string, late = false): Task =>
  ({ tab, code, title, client, due, status, cls, act, href, late });

const D: Record<HomeRole, RoleData> = {
  admin: {
    person: 'คุณมาลี', roleLabel: 'แอดมิน / แมสเซนเจอร์', mainHref: R.intake, mainLabel: '+ บันทึกรับ-ส่งเอกสาร', reviewHint: 'เอกสารเข้าใหม่ รอเทียบเช็คลิสต์',
    steps: [['RV01', 'วางบิลค่าบริการรายเดือน'], ['RV02', 'ทวงเอกสาร ส่งเช็คลิสต์'], ['RV03', 'รับและลงทะเบียนเอกสาร'], ['RV09', 'ส่งยอดภาษีให้ลูกค้า'], ['RV10', 'ติดตามหลักฐานชำระภาษี'], ['RV11', 'เก็บแฟ้ม คืนเอกสาร'], ['RV12', 'ติดตามค่าบริการ'], ['RV13', 'วางบิลปิดงบ ขอเอกสารสิ้นปี'], ['RV17', 'ขอเอกสารเพิ่มตาม CPA'], ['RV19', 'ส่งงบให้ลูกค้าเซ็น'], ['RV22', 'ติดตามชำระ ปิดแฟ้มประจำปี']],
    tasks: [
      T('today', 'RV03', 'รับและลงทะเบียนเอกสาร เดือน พ.ย.', 'บจ. ทองดี เทรดดิ้ง', 'เป้าวันนี้ 7 ธ.ค.', 'รอเอกสาร', 's-wait', 'บันทึกรับเอกสาร', R.intake),
      T('today', 'RV03', 'รับเอกสารเพิ่ม (ยังขาด Statement)', 'หจก. รุ่งเรืองการช่าง', 'เป้าวันนี้ 7 ธ.ค.', 'เอกสารไม่ครบ', 's-wait', 'บันทึกรับเอกสาร', R.intake),
      T('today', 'RV02', 'เตือนส่งเอกสารครั้งที่ 2 ทาง LINE', 'ลูกค้า 14 รายที่ยังไม่ส่ง', 'วันนี้', 'รอเอกสาร', 's-wait', 'เปิดรายชื่อ', R.monthly),
      T('today', 'RV12', 'ติดตามค่าบริการเดือน ธ.ค.', 'บจ. สยามซอฟต์แวร์เฮาส์', 'ครบเครดิต 10 ธ.ค.', 'วางบิลแล้ว', 's-do', 'เปิดลูกค้า', R.clientDetail),
      T('today', 'RV19', 'ส่งงบให้ลูกค้าเซ็นและนัดประชุม', 'บจ. ภูผา คอนสตรัคชั่น', 'วันนี้', 'รอลูกค้าเซ็น', 's-wait', 'เปิดงานปิดงบ', R.yearEnd),
      T('late', 'RV12', 'ค่าบริการ ต.ค. ค้างชำระ 37 วัน แจ้งเจ้าของแล้ว', 'บจ. นาคา โลจิสติกส์', 'เลยมา 37 วัน', 'ค้างชำระ', 's-late', 'เปิดลูกค้า', R.clientDetail, true),
      T('late', 'RV17', 'ขอเอกสารเพิ่มตามรายการที่ CPA ขอ', 'บจ. พรทิพย์ เคมีภัณฑ์', 'ครบ 5 วันทำการ 4 ธ.ค.', 'รอเอกสารเพิ่ม', 's-late', 'เปิดงานปิดงบ', R.yearEnd, true),
      T('late', 'RV11', 'คืนเอกสารต้นฉบับเดือน ต.ค.', 'บจ. ฟ้าใส ฟู้ดส์', 'เป้า 30 พ.ย.', 'ยังไม่คืน', 's-late', 'บันทึกส่งเอกสาร', R.intake, true),
      T('review', 'RV03', 'Statement ธนาคาร พ.ย. เข้าทาง LINE', 'บจ. ทองดี เทรดดิ้ง', 'เข้ามา 10 นาทีที่แล้ว', 'รอตรวจรับ', 's-wait', 'ตรวจกับเช็คลิสต์', R.intake),
      T('review', 'RV03', 'ใบกำกับภาษีซื้อ 18 ใบ เข้าทางอีเมล', 'หจก. รุ่งเรืองการช่าง', 'เข้ามา 1 ชม.ที่แล้ว', 'รอตรวจรับ', 's-wait', 'ตรวจกับเช็คลิสต์', R.intake),
      T('review', 'RV10', 'หลักฐานชำระภาษี ภ.ง.ด.3, 53', 'บจ. ทะเลทอง ซีฟู้ด', 'เข้ามาเมื่อวาน', 'รอตรวจรับ', 's-wait', 'ตรวจหลักฐาน', R.intake),
    ],
  },
  acc: {
    person: 'คุณสมชาย', roleLabel: 'ผู้ทำบัญชี', mainHref: R.monthly, mainLabel: 'เปิดตารางงานรายเดือน', reviewHint: 'ส่งให้หัวหน้าทีมรีวิวแล้ว',
    steps: [['RV04', 'บันทึกบัญชี'], ['RV05', 'ทำรายงานภาษีและร่างแบบ'], ['RV07', 'ยื่น ภ.ง.ด.1, 3, 53 และ สปส.'], ['RV08', 'ยื่น ภ.พ.30'], ['RV14', 'ปิดงบ ทำงบทดลอง'], ['RV20', 'ยื่นงบการเงิน DBD'], ['RV21', 'ยื่น ภ.ง.ด.50']],
    tasks: [
      T('today', 'RV05', 'แก้ร่าง ภ.พ.30 ตามที่หัวหน้าทีมส่งกลับ', 'บจ. ฟ้าใส ฟู้ดส์', 'เป้า 11 ธ.ค.', 'ต้องแก้ไข', 's-late', 'เปิดงาน', R.monthly),
      T('today', 'RV04', 'บันทึกบัญชี เดือน พ.ย.', 'บจ. สยามซอฟต์แวร์เฮาส์', 'เป้า 10 ธ.ค.', 'กำลังทำ', 's-do', 'เปิดงาน', R.monthly),
      T('today', 'RV04', 'บันทึกบัญชี เดือน พ.ย.', 'บจ. ดาวเหนือ การเกษตร', 'เป้า 10 ธ.ค.', 'กำลังทำ', 's-do', 'เปิดงาน', R.monthly),
      T('today', 'RV07', 'ยื่น ภ.ง.ด.3, 53 และ สปส.', 'บจ. เจริญยนต์ ออโต้', 'เป้า 13 ธ.ค.', 'พร้อมยื่น', 's-do', 'เปิดงาน', R.monthly),
      T('late', 'RV14', 'ปิดงบ ทำงบทดลอง รอบ 30 ก.ย. 69', 'บจ. มณีรัตน์ จิวเวลรี่', 'เป้า 30 พ.ย.', 'กำลังปิดงบ', 's-late', 'เปิดงานปิดงบ', R.yearEnd, true),
      T('late', 'RV04', 'บันทึกบัญชีเดือน ต.ค. (ค้างจากเดือนก่อน)', 'บจ. ใบเตย ดีไซน์', 'เป้า 10 พ.ย.', 'เอกสารไม่ครบ', 's-late', 'เปิดงาน', R.monthly, true),
      T('review', 'RV06', 'ร่าง ภ.พ.30 และ ภ.ง.ด.53 เดือน พ.ย.', 'บจ. นาคา โลจิสติกส์', 'ส่งรีวิว 6 ธ.ค.', 'รอรีวิว', 's-wait', 'ดูสถานะ', R.monthly),
      T('review', 'RV15', 'ร่างงบการเงิน รอบ 30 ก.ย. 69', 'บจ. ศรีสยาม พลาสติก', 'ส่งอนุมัติ 5 ธ.ค.', 'รออนุมัติงบ', 's-wait', 'ดูสถานะ', R.yearEnd),
    ],
  },
  lead: {
    person: 'คุณอรุณ', roleLabel: 'หัวหน้าทีม', mainHref: R.monthly, mainLabel: 'เปิดตารางงานรายเดือน', reviewHint: 'ผู้ทำบัญชีส่งมาให้รีวิว / อนุมัติ',
    steps: [['RV06', 'รีวิวภาษี ผ่าน หรือ ส่งกลับแก้ RV05'], ['RV15', 'ตรวจและอนุมัติงบ หรือ ส่งกลับ RV14']],
    tasks: [
      T('today', 'RV06', 'รีวิวร่าง ภ.พ.30 และ ภ.ง.ด.53', 'บจ. นาคา โลจิสติกส์', 'เป้า 12 ธ.ค.', 'รอรีวิว', 's-wait', 'เปิดรีวิว', R.monthly),
      T('today', 'RV06', 'รีวิวร่างแบบภาษีเดือน พ.ย.', 'บจ. แสงทอง การพิมพ์', 'เป้า 12 ธ.ค.', 'รอรีวิว', 's-wait', 'เปิดรีวิว', R.monthly),
      T('today', 'RV15', 'ตรวจและอนุมัติงบ รอบ 30 ก.ย. 69', 'บจ. ศรีสยาม พลาสติก', 'เป้า 15 ธ.ค.', 'รออนุมัติงบ', 's-wait', 'เปิดงบ', R.yearEnd),
      T('today', 'RV03', 'ตามลูกค้าที่เอกสารไม่ครบ (แจ้งเตือนวันที่ 8)', 'ลูกค้า 6 ราย', 'พรุ่งนี้ 8 ธ.ค.', 'เอกสารไม่ครบ', 's-wait', 'เปิดรายชื่อ', R.monthly),
      T('late', 'RV15', 'อนุมัติงบ รอบ 30 ก.ย. 69', 'บจ. โชคชัย อะโกร', 'เป้า 30 พ.ย.', 'รออนุมัติงบ', 's-late', 'เปิดงบ', R.yearEnd, true),
      T('late', 'RV04', 'งานบันทึกบัญชีของทีมที่เลยเป้า', 'ผู้ทำบัญชี 2 คน · 3 ราย', 'เป้า 10 พ.ย.', 'เลยกำหนด', 's-late', 'ดูงานทีม', R.monthly, true),
      T('review', 'RV06', 'ร่าง ภ.พ.30 และ ภ.ง.ด.53', 'บจ. นาคา โลจิสติกส์ · จากคุณสมชาย', 'ส่งมา 6 ธ.ค.', 'รอรีวิว', 's-wait', 'เปิดรีวิว', R.monthly),
      T('review', 'RV06', 'ร่างแบบภาษีเดือน พ.ย.', 'บจ. แสงทอง การพิมพ์ · จากคุณวิภา', 'ส่งมา 6 ธ.ค.', 'รอรีวิว', 's-wait', 'เปิดรีวิว', R.monthly),
      T('review', 'RV15', 'ร่างงบการเงิน', 'บจ. ศรีสยาม พลาสติก · จากคุณสมชาย', 'ส่งมา 5 ธ.ค.', 'รออนุมัติงบ', 's-wait', 'เปิดงบ', R.yearEnd),
      T('review', 'RV15', 'ร่างงบการเงิน', 'บจ. โชคชัย อะโกร · จากคุณวิภา', 'ส่งมา 28 พ.ย.', 'รออนุมัติงบ', 's-late', 'เปิดงบ', R.yearEnd, true),
    ],
  },
  cpa: {
    person: 'คุณประเสริฐ', roleLabel: 'ผู้สอบบัญชี (CPA)', mainHref: R.yearEnd, mainLabel: 'เปิดงานปิดงบและสอบบัญชี', reviewHint: 'งบอนุมัติแล้ว รอเริ่มตรวจสอบ',
    steps: [['RV16', 'ตรวจสอบบัญชี ขอเอกสารเพิ่ม หรือ แจ้งรายการปรับปรุง'], ['RV18', 'ลงนามรายงานผู้สอบบัญชี']],
    tasks: [
      T('today', 'RV16', 'ตรวจสอบบัญชี รอบ 30 ก.ย. 69', 'บจ. เจริญยนต์ ออโต้', 'คิว ธ.ค.', 'กำลังตรวจสอบ', 's-do', 'เปิดงาน', R.yearEnd),
      T('today', 'RV18', 'ลงนามรายงานผู้สอบบัญชี', 'บจ. กรีนวัลเลย์ รีสอร์ท', 'เป้า 10 ธ.ค.', 'รอ CPA ลงนาม', 's-wait', 'เปิดงาน', R.yearEnd),
      T('late', 'RV16', 'ตรวจสอบค้าง รอเอกสารเพิ่มจากลูกค้า', 'บจ. พรทิพย์ เคมีภัณฑ์', 'เป้า 30 พ.ย.', 'รอเอกสารเพิ่ม', 's-late', 'เปิดงาน', R.yearEnd, true),
      T('review', 'RV16', 'งบอนุมัติแล้ว รอเริ่มตรวจสอบ', 'บจ. วังน้ำเย็น ฟาร์ม', 'อนุมัติ 4 ธ.ค.', 'รอตรวจสอบ', 's-wait', 'เริ่มตรวจ', R.yearEnd),
      T('review', 'RV16', 'ได้รับเอกสารเพิ่มแล้ว ตรวจต่อ', 'บจ. เจริญยนต์ ออโต้', 'เข้ามา 5 ธ.ค.', 'รอตรวจต่อ', 's-wait', 'เปิดงาน', R.yearEnd),
    ],
  },
};

const TITLES: Record<Tab, string> = { today: 'งานของฉันวันนี้', late: 'งานเลยกำหนด', review: 'งานรอตรวจ' };

export default function HomeBody({ role }: { role: HomeRole }) {
  const [tab, setTab] = useState<Tab>('today');
  const [done, setDone] = useState<Record<number, boolean>>({});
  const d = D[role];

  const all = d.tasks.map((x, i) => ({ ...x, i, isDone: !!done[i] }));
  const count = (t: Tab) => all.filter(x => x.tab === t && !x.isDone).length;
  const tabBtn = (t: Tab) => (tab === t ? 'tab on' : 'tab');

  return (
    <div style={{ width: '100%', padding: '28px 32px 48px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="page-head">
        <div>
          <h1>สวัสดี {d.person}</h1>
          <p>วันจันทร์ที่ 7 ธันวาคม 2569 · {d.roleLabel}</p>
        </div>
        <Link className="btn w" href={d.mainHref}>{d.mainLabel}</Link>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 12, background: '#FDE5E6', color: '#7D0E15' }}>
        <IconAlert size={24} />
        <span style={{ flex: '1 1 300px', fontSize: 16 }}><b>ใกล้วันยื่นภาษี:</b> ภ.ง.ด.1, 3, 53 และ สปส. ครบกำหนด 15 ธ.ค. (อีก 8 วัน) · ภ.พ.30 ครบกำหนด 23 ธ.ค. (อีก 16 วัน)</span>
        <Link href={R.monthly} style={{ color: '#7D0E15', fontWeight: 700 }}>ดูตารางงาน</Link>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        <button className={tabBtn('today')} onClick={() => setTab('today')} style={{ borderTopColor: '#104683' }}>
          <span style={{ fontSize: 17, fontWeight: 600 }}>งานของฉันวันนี้</span>
          <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15 }}>{count('today')}</span>
          <span style={{ fontSize: 14, color: '#4F5866' }}>ครบกำหนดวันนี้หรือต้องทำต่อวันนี้</span>
        </button>
        <button className={tabBtn('late')} onClick={() => setTab('late')} style={{ borderTopColor: '#DA1921' }}>
          <span style={{ fontSize: 17, fontWeight: 600 }}>งานเลยกำหนด</span>
          <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15, color: '#A3121C' }}>{count('late')}</span>
          <span style={{ fontSize: 14, color: '#4F5866' }}>เลยวันเป้าหมายแล้ว ทำก่อน</span>
        </button>
        <button className={tabBtn('review')} onClick={() => setTab('review')} style={{ borderTopColor: '#C98A00' }}>
          <span style={{ fontSize: 17, fontWeight: 600 }}>งานรอตรวจ</span>
          <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15 }}>{count('review')}</span>
          <span style={{ fontSize: 14, color: '#4F5866' }}>{d.reviewHint}</span>
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <section className="card" style={{ flex: '999 1 520px', minWidth: 0, overflow: 'hidden' }}>
          <h2 style={{ margin: 0, padding: '16px 18px', fontSize: 20, borderBottom: '1px solid #E6EAF0' }}>{TITLES[tab]}</h2>
          {all.filter(x => x.tab === tab).map(x => (
            <div key={x.i} className={x.isDone ? 'row dn' : 'row'}>
              <span className="code">{x.code}</span>
              <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 17 }}>{x.title}</div>
                <div style={{ fontSize: 15, color: '#4F5866' }}>{x.client} · <span className={x.late ? 'due-late' : ''}>{x.due}</span></div>
              </div>
              <span className={`st ${x.isDone ? 's-ok' : x.cls}`}>{x.isDone ? 'เสร็จแล้ว' : x.status}</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Link className="btn" href={x.href}>{x.act}</Link>
                <button className="btn w" onClick={() => setDone(prev => ({ ...prev, [x.i]: !prev[x.i] }))}>{x.isDone ? 'ยกเลิก' : 'ทำเสร็จ'}</button>
              </div>
            </div>
          ))}
        </section>
        <aside className="card" style={{ flex: '1 1 260px', padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>ขั้นตอนที่ฉันรับผิดชอบ</h2>
          <p style={{ margin: 0, fontSize: 14, color: '#4F5866' }}>ตาม FlowChart ของสำนักงาน</p>
          {d.steps.map(([c, t]) => (
            <div key={c} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 15 }}><span className="code">{c}</span><span>{t}</span></div>
          ))}
        </aside>
      </div>
    </div>
  );
}
