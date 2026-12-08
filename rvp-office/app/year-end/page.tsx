import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import YearEndView from '@/components/YearEndView';

export const metadata: Metadata = { title: 'ปิดงบและสอบบัญชี' };

export default function YearEndPage() {
  return (
    <AppShell role="owner" active="yearend">
      <YearEndView />
    </AppShell>
  );
}
