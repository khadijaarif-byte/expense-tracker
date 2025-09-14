import React, { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";

const STORAGE_KEY = "my_expenses_v1";

export default function App() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => [item, ...prev]);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const total = items.reduce((s, it) => s + Number(it.amount), 0);

  return (
    <div className="tracker-root">
      <header className="tracker-header">
        <h1>Expense Tracker</h1>
        <div className="total">Total: ${total.toFixed(2)}</div>
      </header>
     



      <main className="tracker-main">
        <AddExpense onAdd={addItem} />
        <ExpenseList items={items} onDelete={deleteItem} />
      </main>

      <footer className="tracker-footer">
        
      </footer>
    </div>
  );
}
