'use client';

import Link from 'next/link';
import { useState } from 'react';
import { R, type NavKey, type Role } from '@/lib/types';
import { IconBell, IconCalendar, IconDash, IconFileCheck, IconHome, IconInbox, IconLogout, IconSettings, IconUsers } from './Icons';

type NotiKind = 'doc' | 'rev' | 'due';
type Noti = { k: NotiKind; tag: string; title: string; sub: string; time: string; href: string };

const ROLE_INFO: Record<Role, { label: string; person: string; home: string }> = {
  owner: { label: 'เจ้าของสำนักงาน', person: 'คุณรัชนี (สมมติ)', home: R.dashboard },
  admin: { label: 'แอดมิน / แมสเซนเจอร์', person: 'คุณมาลี (สมมติ)', home: R.home('admin') },
  acc: { label: 'ผู้ทำบัญชี', person: 'คุณสมชาย (สมมติ)', home: R.home('acc') },
  lead: { label: 'หัวหน้าทีม', person: 'คุณอรุณ (สมมติ)', home: R.home('lead') },
  cpa: { label: 'ผู้สอบบัญชี (CPA)', person: 'คุณประเสริฐ (สมมติ)', home: R.home('cpa') },
};

// ตัวอย่างการแจ้งเตือน (ระบบจริงจะมาจากปฏิทินแจ้งเตือนอัตโนมัติ)
const NOTIS: Noti[] = [
  { k: 'doc', tag: 'เอกสารเข้า', title: 'Statement ธนาคาร เดือน พ.ย.', sub: 'บจ. ทองดี เทรดดิ้ง · ทาง LINE · RV03', time: '10 นาทีที่แล้ว', href: R.intake },
  { k: 'due', tag: 'ใกล้วันยื่นภาษี', title: 'อีก 8 วัน ครบกำหนด ภ.ง.ด.1, 3, 53 และ สปส. (15 ธ.ค.)', sub: '61 รายยังไม่ยื่น · RV07', time: 'วันนี้ 08:00', href: R.monthly },
  { k: 'rev', tag: 'งานรอรีวิว', title: 'ร่าง ภ.พ.30 และ ภ.ง.ด.53 เดือน พ.ย.', sub: 'บจ. นาคา โลจิสติกส์ · ส่งโดยคุณสมชาย · RV06', time: '35 นาทีที่แล้ว', href: R.monthly },
  { k: 'doc', tag: 'เอกสารเข้า', title: 'ใบกำกับภาษีซื้อ 18 ใบ', sub: 'หจก. รุ่งเรืองการช่าง · ทางอีเมล · RV03', time: '1 ชม.ที่แล้ว', href: R.intake },
  { k: 'rev', tag: 'งานรอรีวิว', title: 'ร่างงบการเงิน รอบ 30 ก.ย. 69 รออนุมัติ', sub: 'บจ. ศรีสยาม พลาสติก · RV15', time: 'เมื่อวาน', href: R.yearEnd },
  { k: 'doc', tag: 'เอกสารเข้า', title: 'วันนี้ครบเป้ารับเอกสาร (RV03)', sub: '14 รายยังไม่ส่งเอกสารเดือน พ.ย.', time: 'วันนี้ 08:00', href: R.monthly },
  { k: 'due', tag: 'ใกล้วันยื่นภาษี', title: 'อีก 16 วัน ครบกำหนด ภ.พ.30 (23 ธ.ค.)', sub: '55 รายยังไม่ยื่น · RV08', time: 'วันนี้ 08:00', href: R.monthly },
];

const TAG_CLS: Record<NotiKind, string> = { doc: 't-doc', rev: 't-rev', due: 't-due' };
const FILTERS: [NotiKind | 'all', string][] = [['all', 'ทั้งหมด'], ['doc', 'เอกสารเข้า'], ['rev', 'งานรอรีวิว'], ['due', 'ใกล้วันยื่นภาษี']];

export default function Nav({ role = 'owner', active = 'home' }: { role?: Role; active?: NavKey }) {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const [filter, setFilter] = useState<NotiKind | 'all'>('all');

  const info = ROLE_INFO[role];
  const items = NOTIS.filter(n => filter === 'all' || n.k === filter);
  const unread = read ? 0 : NOTIS.length;
  const on = (k: NavKey) => (active === k || (role === 'owner' && active === 'home' && k === 'dash') ? 'nv on' : 'nv');

  return (
    <div className="nav">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 6px' }}>
        <div style={{ flex: '0 0 44px', height: 44, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#104683', fontSize: 14, borderBottom: '4px solid #DA1921' }}>RVP</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 18 }}>RVP Office</div>
          <div style={{ fontSize: 12 }}>อาร์วีพี แอ็คเค้าท์ แอนด์ ซิสเต็ม</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.12)', borderRadius: 12, padding: '10px 10px 10px 12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12 }}>เข้าใช้ในตำแหน่ง</div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{info.label}</div>
          <div style={{ fontSize: 13 }}>{info.person}</div>
        </div>
        <button aria-label="การแจ้งเตือน" aria-expanded={open} onClick={() => setOpen(o => !o)} style={{ position: 'relative', flex: '0 0 48px', height: 48, borderRadius: 12, border: 0, background: '#fff', color: '#104683', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconBell size={24} />
          {unread > 0 && (
            <span style={{ position: 'absolute', top: -6, right: -6, background: '#DA1921', color: '#fff', fontSize: 13, fontWeight: 700, minWidth: 24, height: 24, padding: '0 4px', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #104683' }}>{unread}</span>
          )}
        </button>
      </div>

      {open && (
        <div style={{ position: 'absolute', top: 150, left: 14, width: 380, maxWidth: 'calc(100vw - 28px)', zIndex: 30, background: '#fff', color: '#14213D', borderRadius: 14, boxShadow: '0 12px 40px rgba(20,33,61,.28)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 14px 8px' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>การแจ้งเตือน</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setRead(true)} style={{ minHeight: 36, padding: '0 10px', border: 0, background: 'none', color: '#104683', font: 'inherit', fontWeight: 600, cursor: 'pointer' }}>อ่านทั้งหมด</button>
              <button aria-label="ปิด" onClick={() => setOpen(false)} style={{ width: 36, height: 36, border: 0, background: '#F1F3F7', borderRadius: 8, cursor: 'pointer', color: '#14213D', font: 'inherit', fontSize: 18 }}>×</button>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '0 14px 10px' }}>
            {FILTERS.map(([k, label]) => (
              <button key={k} className={filter === k ? 'fc on' : 'fc'} onClick={() => setFilter(k)}>{label}</button>
            ))}
          </div>
          <div style={{ maxHeight: 420, overflow: 'auto', borderTop: '1px solid #E6EAF0' }}>
            {items.map((n, i) => (
              <Link key={i} className={read ? 'nt' : 'nt u'} href={n.href}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className={`tg ${TAG_CLS[n.k]}`}>{n.tag}</span>
                  <span style={{ fontSize: 13, color: '#4F5866' }}>{n.time}</span>
                </span>
                <span style={{ display: 'block', fontWeight: 600, fontSize: 15, marginTop: 6 }}>{n.title}</span>
                <span style={{ display: 'block', fontSize: 14, color: '#4F5866' }}>{n.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <nav aria-label="เมนูหลัก" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {role !== 'owner' && <Link className={on('home')} href={info.home}><IconHome />หน้าแรกของฉัน</Link>}
        {(role === 'owner' || role === 'lead') && <Link className={on('dash')} href={R.dashboard}><IconDash />แดชบอร์ดเจ้าของ</Link>}
        <Link className={on('monthly')} href={R.monthly}><IconCalendar />ตารางงานรายเดือน</Link>
        <Link className={on('yearend')} href={R.yearEnd}><IconFileCheck />ปิดงบและสอบบัญชี</Link>
        <Link className={on('intake')} href={R.intake}><IconInbox />รับ-ส่งเอกสาร</Link>
        <Link className={on('clients')} href={R.clients}><IconUsers />รายชื่อลูกค้า</Link>
        {role === 'owner' && <Link className={on('settings')} href={R.settings}><IconSettings />ตั้งค่าผู้ใช้และสิทธิ์</Link>}
      </nav>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.25)', paddingTop: 10 }}>
        <Link className="nv" href={R.main}><IconLogout />เปลี่ยนตำแหน่ง / ออก</Link>
      </div>
    </div>
  );
}
