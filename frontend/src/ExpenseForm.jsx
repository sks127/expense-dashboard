import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { request, CATEGORIES, MODES } from './api';

const empty = { title: '', amount: '', category: 'Food',
  payment_mode: 'Cash', expense_date: '', description: '' };

export default function ExpenseForm() {
  const editing = useLocation().state?.expense;
  const navigate = useNavigate();
  const [form, setForm] = useState(editing || empty);
  const [message, setMessage] = useState('');

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setMessage('Title is required');
    if (!(Number(form.amount) > 0)) return setMessage('Amount must be greater than 0');
    if (!form.expense_date) return setMessage('Date is required');
    try {
      const data = await request(editing ? `/${editing.id}` : '', {
        method: editing ? 'PUT' : 'POST',
        body: JSON.stringify(form)
      });
      if (editing) return navigate('/dashboard');
      setForm(empty);
      setMessage(data.message);
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>{editing ? 'Edit' : 'Add'} Expense</h2>
      <input name="title" placeholder="Title" maxLength="100" value={form.title} onChange={change} />
      <input name="amount" type="number" step="0.01" placeholder="Amount (INR)" value={form.amount} onChange={change} />
      <select name="category" value={form.category} onChange={change}>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="payment_mode" value={form.payment_mode} onChange={change}>
        {MODES.map((m) => <option key={m}>{m}</option>)}
      </select>
      <input name="expense_date" type="date" value={form.expense_date} onChange={change} />
      <textarea name="description" placeholder="Description" maxLength="255" value={form.description || ''} onChange={change} />
      <button>{editing ? 'Update' : 'Add'}</button>
      {message && <p>{message}</p>}
    </form>
  );
}