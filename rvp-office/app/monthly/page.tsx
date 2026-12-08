import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import MonthlyView from '@/components/MonthlyView';

export const metadata: Metadata = { title: 'ตารางงานรายเดือน' };

export default function MonthlyPage() {
  return (
    <AppShell role="owner" active="monthly">
      <MonthlyView />
    </AppShell>
  );
}
