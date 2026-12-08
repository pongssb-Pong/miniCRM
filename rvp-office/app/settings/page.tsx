import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import SettingsView, { type SettingsTab } from '@/components/SettingsView';

export const metadata: Metadata = { title: 'ตั้งค่า' };

type Props = { searchParams: Promise<{ tab?: string; new?: string; edit?: string }> };

// ?tab=clients&new=1 เปิดฟอร์มเพิ่มลูกค้า · ?tab=clients&edit=C004 เปิดฟอร์มแก้ไขลูกค้า C004
export default async function SettingsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const tab: SettingsTab = sp.tab === 'clients' || sp.tab === 'perm' ? sp.tab : 'emp';
  return (
    <AppShell role="owner" active="settings">
      <SettingsView initialTab={tab} openNew={sp.new === '1'} editId={sp.edit} />
    </AppShell>
  );
}
