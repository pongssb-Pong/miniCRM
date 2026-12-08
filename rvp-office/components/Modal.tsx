'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** หน้าต่างซ้อนสำหรับฟอร์มและการยืนยัน · กด Esc หรือพื้นหลังเพื่อปิด */
export default function Modal({ title, onClose, children, footer, narrow = false }: { title: string; onClose: () => void; children: ReactNode; footer: ReactNode; narrow?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  // เก็บ onClose ล่าสุดไว้ใน ref เพื่อให้ effect ด้านล่างรันครั้งเดียว (ไม่ย้ายโฟกัสทุกครั้งที่พิมพ์)
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current(); };
    document.addEventListener('keydown', onKey);
    // โฟกัสช่องแรกในฟอร์ม (หรือปุ่มแรก) ให้พิมพ์ได้ทันที
    const first = box.current?.querySelector<HTMLElement>('input, select, textarea, button:not(.modal-x)');
    first?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, []);

  return (
    <div className="modal-back" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={narrow ? 'modal narrow' : 'modal'} role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={box}>
        <div className="modal-head">
          <h2 id="modal-title">{title}</h2>
          <button className="modal-x" aria-label="ปิด" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-foot">{footer}</div>
      </div>
    </div>
  );
}
