import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { R } from '@/lib/types';
import { IconCalc, IconCheckSquare, IconDash, IconFileCheck, IconInbox } from '@/components/Icons';

export const metadata: Metadata = { title: 'เลือกตำแหน่ง' };

const ROLES: { href: string; icon: ReactNode; red?: boolean; title: string; sub: string }[] = [
  { href: R.dashboard, icon: <IconDash size={28} />, red: true, title: 'เจ้าของสำนักงาน', sub: 'คุณรัชนี · แดชบอร์ดภาพรวมทุกเช้า' },
  { href: R.home('admin'), icon: <IconInbox size={28} />, title: 'แอดมิน / แมสเซนเจอร์', sub: 'คุณมาลี · วางบิล รับ-ส่งเอกสาร ติดตามลูกค้า' },
  { href: R.home('acc'), icon: <IconCalc size={28} />, title: 'ผู้ทำบัญชี', sub: 'คุณสมชาย · บันทึกบัญชี ร่างและยื่นแบบภาษี' },
  { href: R.home('lead'), icon: <IconCheckSquare size={28} />, title: 'หัวหน้าทีม', sub: 'คุณอรุณ · รีวิวภาษีและอนุมัติงบ' },
  { href: R.home('cpa'), icon: <IconFileCheck size={28} />, title: 'ผู้สอบบัญชี (CPA)', sub: 'คุณประเสริฐ · ตรวจสอบบัญชีและลงนามงบ' },
];

export default function MainPage() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: '100vh' }}>
      <div style={{ flex: '1 1 380px', background: '#104683', color: '#fff', padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: '#fff', color: '#104683', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 20, borderBottom: '6px solid #DA1921' }}>RVP</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>RVP Office</div>
            <div style={{ fontSize: 15 }}>ระบบงานสำนักงานบัญชีและสอบบัญชี</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 460 }}>
          <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 700 }}>สำนักงาน อาร์วีพี แอ็คเค้าท์ แอนด์ ซิสเต็ม</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.7 }}>ดูงานของคุณวันนี้ ลูกค้ารายไหนถึงขั้นไหน และวันยื่นภาษีที่ใกล้ถึง ได้ในที่เดียว</p>
          <div style={{ height: 6, width: 72, background: '#DA1921', borderRadius: 3 }} />
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>ต้นแบบนี้ใช้ข้อมูลสมมติทั้งหมด · โลโก้ “RVP” เป็นโลโก้ชั่วคราว</p>
      </div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '56px 48px', display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
        <div style={{ maxWidth: 640, width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 30 }}>เลือกตำแหน่งของคุณ</h2>
          <p style={{ margin: '0 0 8px', fontSize: 17, color: '#4F5866' }}>กดที่ตำแหน่งเพื่อเข้าสู่หน้าแรกของคุณ (ระบบจริงจะเข้าด้วยชื่อผู้ใช้และรหัสผ่าน)</p>
          {ROLES.map(r => (
            <Link key={r.href} className="role" href={r.href}>
              <span className="ic" style={r.red ? { background: '#FDE5E6', color: '#A3121C' } : undefined}>{r.icon}</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: 20, fontWeight: 700 }}>{r.title}</span>
                <span style={{ display: 'block', fontSize: 15, color: '#4F5866' }}>{r.sub}</span>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
