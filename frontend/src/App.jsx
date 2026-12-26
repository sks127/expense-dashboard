import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ExpenseForm from './ExpenseForm';
import Dashboard from './Dashboard';
export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Add Expense</Link> | <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ExpenseForm key="add" />} />
        <Route path="/edit" element={<ExpenseForm key="edit" />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}