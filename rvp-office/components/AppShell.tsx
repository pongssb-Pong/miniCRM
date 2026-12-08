import type { ReactNode } from 'react';
import Nav from './Nav';
import type { NavKey, Role } from '@/lib/types';

/** โครงทุกหน้า: เมนูซ้าย + เนื้อหา (จอแคบเมนูขึ้นไปอยู่ด้านบน) */
export default function AppShell({ role, active, children, bare = false }: { role: Role; active: NavKey; children: ReactNode; bare?: boolean }) {
  return (
    <div className="shell">
      <div className="shell-nav"><Nav role={role} active={active} /></div>
      {bare ? <main style={{ flex: '999 1 560px', minWidth: 0 }}>{children}</main> : <main className="shell-main">{children}</main>}
    </div>
  );
}
