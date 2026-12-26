import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { request, CATEGORIES } from './api';

const money = (n) => '₹' + n.toFixed(2);
const COLORS = ['#f97316','#3b82f6','#ec4899','#22c55e','#a855f7','#94a3b8'];

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [message, setMessage] = useState('Loading...');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  useEffect(() => {
    request()
      .then((data) => { setExpenses(data); setMessage(''); })
      .catch((err) => setMessage('Error: ' + err.message));
  }, []);

  async function remove(id) {
    if (!window.confirm('Delete this expense?')) return;
    try {
      const data = await request(`/${id}`, { method: 'DELETE' });
      setExpenses(expenses.filter((x) => x.id !== id));
      setMessage(data.message);
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  }

  const total = expenses.reduce((sum, x) => sum + x.amount, 0);
  const highest = expenses.reduce((max, x) => Math.max(max, x.amount), 0);
  const byCategory = expenses.reduce((acc, x) => {
    acc[x.category] = (acc[x.category] || 0) + x.amount;
    return acc;
  }, {});

  const chartData = Object.entries(byCategory).map(([name, value]) => (
    { name, value, fill: COLORS[CATEGORIES.indexOf(name)] }
  ));

  const text = search.toLowerCase();
  const filtered = expenses.filter((x) =>
    (x.title + ' ' + (x.description || '')).toLowerCase().includes(text) &&
    (category === 'All' || x.category === category) &&
    (!from || x.expense_date >= from) &&
    (!to || x.expense_date <= to)
  );

  return (
    <div>
      <h2>Dashboard</h2>
      {message && <p>{message}</p>}

      <div className="cards">
        <div className="card">Total Expenses<h3>{money(total)}</h3></div>
        <div className="card">Transactions<h3>{expenses.length}</h3></div>
        <div className="card">Highest Expense<h3>{money(highest)}</h3></div>
      </div>

      <h3>Spending by Category</h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={100}
            label={({ value, percent }) => `${money(value)} (${(percent * 100).toFixed(1)}%)`} />
          <Tooltip formatter={(value) => money(value)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      <h3>Recent Transactions</h3>
      {expenses.slice(0, 5).map((x) => (
        <p key={x.id}>{x.expense_date} - {x.title} - {money(x.amount)}</p>
      ))}

      <h3>Category Summary</h3>
      {Object.entries(byCategory).map(([name, sum]) => (
        <p key={name}>{name}: {money(sum)}</p>
      ))}

      <h3>All Expenses</h3>
      <div className="filters">
        <input placeholder="Search title or description" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th><th>Amount</th><th>Category</th><th>Payment Mode</th>
            <th>Date</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((x) => (
            <tr key={x.id}>
              <td>{x.title}</td><td>{money(x.amount)}</td><td>{x.category}</td>
              <td>{x.payment_mode}</td><td>{x.expense_date}</td><td>{x.description}</td>
              <td>
                <Link to="/edit" state={{ expense: x }}>Edit</Link>{' '}
                <button onClick={() => remove(x.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <p>No matching expenses.</p>}
    </div>
  );
}