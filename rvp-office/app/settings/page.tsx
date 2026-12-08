import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import SettingsView from '@/components/SettingsView';

export const metadata: Metadata = { title: 'ตั้งค่าผู้ใช้และสิทธิ์' };

export default function SettingsPage() {
  return (
    <AppShell role="owner" active="settings">
      <SettingsView />
    </AppShell>
  );
}
