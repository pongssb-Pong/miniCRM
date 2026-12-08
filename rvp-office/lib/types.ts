export type Role = 'owner' | 'admin' | 'acc' | 'lead' | 'cpa';
export type HomeRole = Exclude<Role, 'owner'>;
export type NavKey = 'home' | 'dash' | 'monthly' | 'yearend' | 'intake' | 'clients' | 'settings';

/** คลาสสถานะ: s-ok เสร็จ · s-do กำลังทำ/พร้อมยื่น · s-wait รอ · s-late ต้องแก้/ค้าง · s-none ยังไม่เริ่ม */
export type StatusCls = 's-ok' | 's-do' | 's-wait' | 's-late' | 's-none' | 's-dash';
export type Cell = { t: string; c: StatusCls };

export const HOME_ROLES: HomeRole[] = ['admin', 'acc', 'lead', 'cpa'];

/** เส้นทางของแต่ละหน้า (แทน href="*.dc.html" ในต้นแบบ) */
export const R = {
  main: '/',
  dashboard: '/dashboard',
  home: (r: HomeRole) => `/home/${r}`,
  monthly: '/monthly',
  yearEnd: '/year-end',
  intake: '/intake',
  clients: '/clients',
  clientDetail: '/clients/detail',
  settings: '/settings',
} as const;
