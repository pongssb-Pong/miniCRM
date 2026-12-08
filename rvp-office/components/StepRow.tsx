import type { ReactNode } from 'react';

/** หนึ่งแถวในแผงขั้นตอน: วงกลมสถานะ + รหัส RV + ชื่อขั้น + ใครทำ + ปุ่มของขั้นปัจจุบัน */
export default function StepRow({ n, mk, code, title, who, note, children }: {
  n: string; mk: 'ok' | 'cur' | 'todo'; code: string; title: string; who: string; note: string; children?: ReactNode;
}) {
  return (
    <div className="step">
      <span className={`mk ${mk}`}>{n}</span>
      <div className="step-body">
        <div><b>{code}</b> {title}<div className="step-sub">{who} · {note}</div></div>
        {children}
      </div>
    </div>
  );
}
