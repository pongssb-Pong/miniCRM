import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import ClientDetailView from '@/components/ClientDetailView';

export const metadata: Metadata = { title: 'รายละเอียดลูกค้า' };

// ต้นแบบมีรายละเอียดลูกค้าตัวอย่างรายเดียว (C001) ทุกลิงก์จึงมาที่หน้านี้
export default function ClientDetailPage() {
  return (
    <AppShell role="owner" active="clients">
      <ClientDetailView />
    </AppShell>
  );
}
