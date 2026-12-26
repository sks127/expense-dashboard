import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

const CATEGORIES = ['Food','Travel','Shopping','Bills','Entertainment','Others'];
const MODES = ['Cash','UPI','Debit/Credit Card','Net Banking'];

function validate(b) {
  const title = String(b.title ?? '').trim();
  if (!title || title.length > 100) return 'Title is required (max 100 characters)';
  if (!(Number(b.amount) > 0)) return 'Amount must be greater than 0';
  if (!CATEGORIES.includes(b.category)) return 'Invalid category';
  if (!MODES.includes(b.payment_mode)) return 'Invalid payment mode';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.expense_date)) return 'Valid date is required';
  if (String(b.description ?? '').length > 255) return 'Description is too long';
  return null;
}

const values = (b) => [b.title.trim(), b.amount, b.category,
  b.payment_mode, b.expense_date, b.description || ''];

app.get('/api/expenses', async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM expenses ORDER BY expense_date DESC, id DESC');
  res.json(rows);
});

app.post('/api/expenses', async (req, res) => {
  const error = validate(req.body ?? {});
  if (error) return res.status(400).json({ message: error });
  const [result] = await db.query(
    'INSERT INTO expenses (title, amount, category, payment_mode, expense_date, description) VALUES (?, ?, ?, ?, ?, ?)',
    values(req.body));
  res.status(201).json({ id: result.insertId, message: 'Expense added' });
});

app.put('/api/expenses/:id', async (req, res) => {
  const error = validate(req.body ?? {});
  if (error) return res.status(400).json({ message: error });
  const [result] = await db.query(
    'UPDATE expenses SET title=?, amount=?, category=?, payment_mode=?, expense_date=?, description=? WHERE id=?',
    [...values(req.body), req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Expense updated' });
});

app.delete('/api/expenses/:id', async (req, res) => {
  const [result] = await db.query(
    'DELETE FROM expenses WHERE id=?', [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Expense deleted' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));