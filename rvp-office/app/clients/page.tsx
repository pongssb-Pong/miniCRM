import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import ClientsView from '@/components/ClientsView';

export const metadata: Metadata = { title: 'รายชื่อลูกค้า' };

export default function ClientsPage() {
  return (
    <AppShell role="owner" active="clients">
      <ClientsView />
    </AppShell>
  );
}
