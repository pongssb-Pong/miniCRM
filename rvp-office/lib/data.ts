import type { StatusCls } from './types';

/** ข้อมูลตัวอย่าง (สมมติ) ของพนักงานและลูกค้า ใช้เป็นค่าเริ่มต้นจนกว่าจะมีฐานข้อมูลจริง */

export const EMPLOYEE_ROLES = ['เจ้าของสำนักงาน', 'ผู้สอบบัญชี (CPA)', 'หัวหน้าทีม', 'ผู้ทำบัญชี', 'แอดมิน / แมสเซนเจอร์'] as const;
export type EmployeeRole = (typeof EMPLOYEE_ROLES)[number];

export type Employee = {
  id: string;
  name: string;
  role: EmployeeRole;
  email: string;
  /** ข้อความสั้น ๆ ว่าดูแลลูกค้ากลุ่มไหน */
  clients: string;
  active: boolean;
};

export const SEED_EMPLOYEES: Employee[] = [
  { id: 'E1', name: 'คุณรัชนี', role: 'เจ้าของสำนักงาน', email: 'ratchanee@example.com', clients: 'ทั้งหมด 67', active: true },
  { id: 'E2', name: 'คุณประเสริฐ', role: 'ผู้สอบบัญชี (CPA)', email: 'prasert@example.com', clients: 'งานสอบบัญชี 62', active: true },
  { id: 'E3', name: 'คุณอรุณ', role: 'หัวหน้าทีม', email: 'arun@example.com', clients: 'ทั้งหมด 67', active: true },
  { id: 'E4', name: 'คุณสมชาย', role: 'ผู้ทำบัญชี', email: 'somchai@example.com', clients: '34', active: true },
  { id: 'E5', name: 'คุณวิภา', role: 'ผู้ทำบัญชี', email: 'wipa@example.com', clients: '33', active: true },
  { id: 'E6', name: 'คุณมาลี', role: 'แอดมิน / แมสเซนเจอร์', email: 'malee@example.com', clients: 'ทั้งหมด 67', active: true },
  { id: 'E7', name: 'คุณเอก', role: 'แอดมิน / แมสเซนเจอร์', email: 'ake@example.com', clients: 'งานรับ-ส่งเอกสาร', active: true },
];

export const CLIENT_KINDS = ['นิติบุคคล', 'บุคคลธรรมดา'] as const;
export type ClientKind = (typeof CLIENT_KINDS)[number];
export const YEAR_ENDS = ['31 ธ.ค.', '30 ก.ย.', '30 มิ.ย.', '31 มี.ค.'];
export const SERVICES = ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.', 'สปส.', 'สอบบัญชี', 'ภ.ง.ด.90/94'];

export type Client = {
  id: string;
  name: string;
  kind: ClientKind;
  vat: boolean;
  yearEnd: string;
  services: string[];
  /** ชื่อผู้ทำบัญชีที่ดูแล ('' = ยังไม่กำหนด) */
  staff: string;
  contact: string;
  phone: string;
  /** สถานะงานเดือนล่าสุดและค่าบริการ (จะมาจากตารางงานเมื่อมีฐานข้อมูล) */
  work: string;
  wc: StatusCls;
  fee: string;
  fc: StatusCls;
};

const FULL = ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.', 'สปส.', 'สอบบัญชี'];
const co = (id: string, name: string, staff: string, work: string, wc: StatusCls, fee: string, fc: StatusCls, extra: Partial<Client> = {}): Client => ({
  id, name, kind: 'นิติบุคคล', vat: true, yearEnd: '31 ธ.ค.', services: FULL, staff, contact: '', phone: '', work, wc, fee, fc, ...extra,
});

export const SEED_CLIENTS: Client[] = [
  co('C001', 'บจ. ทองดี เทรดดิ้ง', 'คุณสมชาย', 'รอเอกสาร', 's-wait', 'วางบิลแล้ว', 's-do', { contact: 'คุณสมหญิง (สมมติ)', phone: '081-000-0001' }),
  co('C002', 'บจ. ฟ้าใส ฟู้ดส์', 'คุณสมชาย', 'ต้องแก้ไข', 's-late', 'ชำระแล้ว', 's-ok'),
  co('C003', 'หจก. รุ่งเรืองการช่าง', 'คุณวิภา', 'เอกสารไม่ครบ', 's-wait', 'วางบิลแล้ว', 's-do', { services: ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.', 'สปส.'] }),
  co('C004', 'บจ. นาคา โลจิสติกส์', 'คุณสมชาย', 'รอรีวิว', 's-wait', 'ค้าง 37 วัน', 's-late'),
  co('C005', 'บจ. ใบเตย ดีไซน์', 'คุณวิภา', 'เอกสารไม่ครบ', 's-late', 'ค้าง 12 วัน', 's-late', { services: ['ทำบัญชี', 'ภ.พ.30', 'ภ.ง.ด.'] }),
  co('C006', 'บจ. สยามซอฟต์แวร์เฮาส์', 'คุณสมชาย', 'กำลังทำ', 's-do', 'วางบิลแล้ว', 's-do'),
  co('C007', 'บจ. แสงทอง การพิมพ์', 'คุณวิภา', 'รอรีวิว', 's-wait', 'ชำระแล้ว', 's-ok'),
  co('C008', 'บจ. เจริญยนต์ ออโต้', 'คุณสมชาย', 'พร้อมยื่น', 's-do', 'ชำระแล้ว', 's-ok', { vat: false, yearEnd: '30 ก.ย.' }),
  co('C009', 'นายวีระ ใจดี', 'คุณวิภา', 'ยื่นแล้ว', 's-ok', 'ชำระแล้ว', 's-ok', { kind: 'บุคคลธรรมดา', vat: false, services: ['ทำบัญชี', 'ภ.ง.ด.', 'ภ.ง.ด.90/94'] }),
  co('C010', 'บจ. ทะเลทอง ซีฟู้ด', 'คุณสมชาย', 'รอลูกค้าชำระภาษี', 's-wait', 'ชำระแล้ว', 's-ok'),
];

/** คำอธิบายประเภทลูกค้าในบรรทัดเดียว เช่น "นิติบุคคล · จด VAT" */
export function clientTypeLabel(c: Client) {
  const parts: string[] = [c.kind];
  if (c.vat) parts.push('จด VAT');
  if (c.kind === 'นิติบุคคล' && c.yearEnd !== '31 ธ.ค.') parts.push('รอบบัญชี ' + c.yearEnd);
  return parts.join(' · ');
}

/** รหัสลูกค้าถัดไป เช่น C011 */
export function nextClientId(list: Client[]) {
  const max = list.reduce((m, c) => Math.max(m, Number(c.id.replace(/\D/g, '')) || 0), 0);
  return 'C' + String(max + 1).padStart(3, '0');
}

export function nextEmployeeId(list: Employee[]) {
  const max = list.reduce((m, e) => Math.max(m, Number(e.id.replace(/\D/g, '')) || 0), 0);
  return 'E' + (max + 1);
}
