'use client';

import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { SEED_CLIENTS, SEED_EMPLOYEES, type Client, type Employee } from './data';

/**
 * เก็บรายการไว้ในเบราว์เซอร์ (localStorage) ชั่วคราวจนกว่าจะมีฐานข้อมูลจริง
 * รีเฟรชแล้วข้อมูลยังอยู่ แต่แต่ละเครื่อง/เบราว์เซอร์มีข้อมูลของตัวเอง
 * รอบแรกแสดงข้อมูลตัวอย่างก่อน (ให้ตรงกับที่ server render) แล้วค่อยโหลดของที่เก็บไว้
 */
export function useStoredList<T>(key: string, seed: T[]): [T[], Dispatch<SetStateAction<T[]>>, () => void, boolean] {
  const [list, setList] = useState<T[]>(seed);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setList(JSON.parse(raw) as T[]);
    } catch {
      // ข้อมูลเสียหรือเบราว์เซอร์ไม่ให้ใช้ localStorage: ใช้ข้อมูลตัวอย่างต่อไป
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* เต็มหรือถูกปิด */ }
  }, [key, list, loaded]);

  const reset = useCallback(() => {
    try { localStorage.removeItem(key); } catch { /* ไม่เป็นไร */ }
    setList(seed);
  }, [key, seed]);

  return [list, setList, reset, loaded];
}

const KEY_EMPLOYEES = 'rvp.employees.v1';
const KEY_CLIENTS = 'rvp.clients.v1';
const KEY_PERMS = 'rvp.perms.v1';

export const useEmployees = () => useStoredList<Employee>(KEY_EMPLOYEES, SEED_EMPLOYEES);
export const useClients = () => useStoredList<Client>(KEY_CLIENTS, SEED_CLIENTS);
export const usePerms = (seed: boolean[][]) => useStoredList<boolean[]>(KEY_PERMS, seed);
