import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AppShell from '@/components/AppShell';
import HomeBody from '@/components/HomeBody';
import { HOME_ROLES, type HomeRole } from '@/lib/types';

const LABEL: Record<HomeRole, string> = {
  admin: 'แอดมิน / แมสเซนเจอร์',
  acc: 'ผู้ทำบัญชี',
  lead: 'หัวหน้าทีม',
  cpa: 'ผู้สอบบัญชี (CPA)',
};

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return HOME_ROLES.map(role => ({ role }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role } = await params;
  return { title: `หน้าแรก · ${LABEL[role as HomeRole] ?? ''}` };
}

export default async function HomePage({ params }: Props) {
  const { role } = await params;
  if (!HOME_ROLES.includes(role as HomeRole)) notFound();
  const r = role as HomeRole;
  return (
    <AppShell role={r} active="home" bare>
      <HomeBody role={r} />
    </AppShell>
  );
}
