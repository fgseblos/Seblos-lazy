import { useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [search, setSearch] = useState("");

  const addExpense = () => {
    if (!item || !amount) return;

    const newExpense = {
      id: Date.now(),
      item,
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);

    setItem("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const filteredExpenses = expenses.filter((expense) =>
    expense.item.toLowerCase().includes(search.toLowerCase())
  );

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const foodTotal = expenses
    .filter((e) => e.category === "Food")
    .reduce((sum, e) => sum + e.amount, 0);

  const transportTotal = expenses
    .filter((e) => e.category === "Transport")
    .reduce((sum, e) => sum + e.amount, 0);

  const billsTotal = expenses
    .filter((e) => e.category === "Bills")
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">

      <header className="header">
        <h1>💰 Lazy Expense Tracker</h1>
        
        <p>
          Save time by tracking your expenses quickly.
        </p>
      </header>

      <section className="dashboard">

        <div className="card">
          <h3>Total Expenses</h3>
          <h2>₱{total.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Food</h3>
          <h2>₱{foodTotal.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Transport</h3>
          <h2>₱{transportTotal.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Bills</h3>
          <h2>₱{billsTotal.toFixed(2)}</h2>
        </div>

      </section>

      <section className="add-expense">

        <h2>Add Expense</h2>

        <input
          type="text"
          placeholder="Expense Name"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Transport</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Others</option>
        </select>

        <button onClick={addExpense}>
          Add Expense
        </button>

      </section>

      <section className="search-section">

        <input
          type="text"
          placeholder="Search expense..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </section>

      <section className="expense-list">

        <h2>Expense History</h2>

        {filteredExpenses.length === 0 ? (
          <p>No expenses found.</p>
        ) : (
          filteredExpenses.map((expense) => (
            <div className="expense-card" key={expense.id}>

              <div>
                <h3>{expense.item}</h3>
                <p>{expense.category}</p>
                <small>{expense.date}</small>
              </div>

              <div>
                <h3>₱{expense.amount}</h3>

                <button
                  className="delete-btn"
                  onClick={() => deleteExpense(expense.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default App;