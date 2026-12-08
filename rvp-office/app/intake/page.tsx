import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import IntakeForm from '@/components/IntakeForm';

export const metadata: Metadata = { title: 'รับ-ส่งเอกสาร' };

export default function IntakePage() {
  return (
    <AppShell role="admin" active="intake">
      <IntakeForm />
    </AppShell>
  );
}
