import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import "./Tracker.css";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Tracker = () => {
  const [transactions, setTransactions] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const totalIncome = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const handleSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!desc || !type || !category || isNaN(amt)) return;

    setTransactions([...transactions, { desc, amount: amt, type, category }]);
    setDesc("");
    setAmount("");
    setType("");
    setCategory("");
  };

  const data = {
    labels: ["Income", "Expenses"],
    datasets: [{
      label: "Amount (₹)",
      data: [totalIncome, totalExpenses],
      backgroundColor: ["#4caf50", "#f44336"]
    }]
  };

  const categories = [...new Set(transactions.map(t => t.category))];
  const categoryData = categories.map(cat =>
    transactions.filter(t => t.category === cat).reduce((acc, t) => acc + t.amount, 0)
  );

  const categoryChart = {
    labels: categories,
    datasets: [{
      label: "Category-wise Expenses/Income",
      data: categoryData,
      backgroundColor: categories.map((_, index) => index % 2 === 0 ? "#3f51b5" : "#ff9800")
    }]
  };

  return (
    <div className="tracker-container">
      <h2>Finance Tracker</h2>
      
      <section className="form-section">
        <h3>Add Transaction</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" required />
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" required />
          <select value={type} onChange={e => setType(e.target.value)} required>
            <option value="">Select Type</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={category} onChange={e => setCategory(e.target.value)} required>
            <option value="">Select Category</option>
            <option value="food">Food 🍔</option>
            <option value="transport">Transport 🚗</option>
            <option value="shopping">Shopping 🛍</option>
            <option value="bills">Bills 💡</option>
            <option value="entertainment">Entertainment 🎬</option>
            <option value="other">Other 📌</option>
          </select>
          <button type="submit">Add</button>
        </form>
      </section>

      <section className="summary-section">
        <h3>Summary</h3>
        <p><strong>Total Income:</strong> ₹{totalIncome}</p>
        <p><strong>Total Expenses:</strong> ₹{totalExpenses}</p>
        <p><strong>Balance:</strong> ₹{balance}</p>
      </section>

      <section className="graph-section">
        <h3>Income vs Expenses</h3>
        <Bar data={data} />

        {categories.length > 0 && (
          <>
            <h3>Category-wise Breakdown</h3>
            <Bar data={categoryChart} />
          </>
        )}
      </section>
    </div>
  );
};

export default Tracker;
