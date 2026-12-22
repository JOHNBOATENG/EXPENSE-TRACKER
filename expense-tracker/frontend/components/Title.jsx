import { useState, useEffect } from "react";

function Title() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);

  const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/expenses`;

  useEffect(() => {
    async function getExpenses(){
      try{
      const res = await fetch(API_URL);
      if(!res.ok) throw new Error("Unable to fetch response");
      const data = await res.json();
      setExpenses(data);
      }catch(err){
        console.error(err);
      }
    }

    getExpenses();

  }, [])

   async function handleAdd() {
    if (title.trim() === "" || amount === "" || category === "") {
      alert("Please enter a title, amount and category");
      return;
    }

    const newExpense = {
      title: title.trim(),
      amount: Number(amount),
      category: category,
      date: date,
    };

    try{
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(newExpense)
      });

      if(!res.ok) throw new Error("Failed to add expenses");

      const savedExpenses = await res.json();
      setExpenses((prevExpenses) => [savedExpenses, ...prevExpenses]);

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
    }catch(err){
      alert("Could not save backend expenses. Is the backend running?")
    }
  }

  async function removeExpense(id) {
    try{
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      })

      if(!res.ok) throw new Error("Failed to delete expenses");

    setExpenses((expenses) => expenses.filter((expense) => expense._id !== id));
    }catch(err){
      console.error(err);
      alert("Unable to delete expenses. Is the backend running?");
    }
  }
  
  const expenseNum = expenses.length;
  const total = expenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0);

  return (
    <div className="bg-zinc-900 text-white min-h-screen py-10 px-4">
      <div className="flex justify-center">
        <div className="flex flex-col gap-4 w-full max-w-md">
          <div className="text-center">
            <h1 className="text-blue-400 text-4xl font-semibold">Expense Tracker</h1>
            <p className="text-zinc-400 mt-1">Keep track of where your money goes</p>
          </div>

          <div className="flex flex-col rounded-lg p-4 bg-blue-400 text-white shadow-md">
            <p>Total Spent</p>
            <p className="text-3xl font-bold">GH₵ {total.toFixed(2)}</p>
            <p>
              {expenseNum} {expenseNum === 1 ? "expense" : "expenses"}
            </p>
          </div>

          <div className="flex flex-col rounded-lg p-4 gap-3 bg-black border">
            <p className="text-lg font-semibold">Add Expense</p>

            <div className="flex flex-col gap-1">
              <label>Title</label>
              <input
                placeholder="Enter expense..."
                type="text"
                className="border p-1 rounded-md"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>

            <div className="flex flex-row gap-2">
              <div className="flex flex-col gap-1 w-full min-w-0">
                <label>Category</label>
                <select
                  className="w-full min-w-0 border rounded-md p-1 bg-black"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option value="">Category</option>
                  <option value="FOOD">Food</option>
                  <option value="TRANSPORT">Transport</option>
                  <option value="BILLS">Bills</option>
                  <option value="ENTERTAINMENT">Entertainment</option>
                  <option value="OTHERS">Others</option>
                </select>
              </div>

              <div className="flex flex-col gap-1 w-full min-w-0">
                <label>Amount</label>
                <input
                  type="number"
                  placeholder="Enter amount..."
                  className="w-full min-w-0 border rounded-md p-1"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label>Date</label>
              <input
                className="border w-full rounded-md p-1"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </div>

            <button
              className="bg-blue-400 text-white p-2 rounded-lg font-semibold hover:bg-blue-500 cursor-pointer"
              onClick={handleAdd}
            >
              Add Expense
            </button>
          </div>

          {expenses.length === 0 ? (
            <p className="rounded-lg border p-4 text-center text-zinc-400">
              <i>No expense available</i>
            </p>
          ) : (
            <ul className="rounded-lg border divide-y divide-zinc-700">
              {expenses.map((expense) => (
                <li
                  key={expense._id}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="font-medium truncate">{expense.title}</p>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <span className="rounded-md bg-green-600 px-2 py-0.5 text-xs text-white">
                        {expense.category}
                      </span>
                      <span>{expense.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <p className="font-semibold">GH₵ {Number(expense.amount ?? 0).toFixed(2)}</p>
                    <button
                      className="rounded-lg bg-red-400 px-3 py-1 text-sm text-white hover:bg-red-500 cursor-pointer"
                      onClick={() => removeExpense(expense._id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Title;