const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/expenses';

export const CATEGORIES = ['Food','Travel','Shopping','Bills','Entertainment','Others'];
export const MODES = ['Cash','UPI','Debit/Credit Card','Net Banking'];

export async function request(path = '', options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}