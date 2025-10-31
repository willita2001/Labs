import { useState } from 'react'
import './App.css'

function App() {
  const [expense, setExpense] = useState("")
  const [balance, setbalance] = useState(0)
  const [initialAmount, setinitialAmount] = useState(5000)
  const [isProfit, setisProfit] = useState("true")
  const [allTransactions, setallTransactions] = useState([])
  const [currentDate, setcurrentDate] = useState(`${new Date().getFullYear()}-${(new Date().getMonth() + 1) < 10 ? "0" + (new Date().getMonth() + 1) : (new Date().getMonth() + 1)}-${(new Date().getDate()) < 10 ? "0" + (new Date().getDate()) : (new Date().getDate())}`)

  const allProfits = allTransactions.filter((transaction) => transaction.isProfit).reduce((acc, transaction) => acc + Number(transaction.balance), 0);
  const allExpenses = allTransactions.filter((transaction) => !transaction.isProfit).reduce((acc, transaction) => acc + Number(transaction.balance), 0);

  const onAddTransaction = (e) => {
    e.preventDefault();
    let transaction = {
      expense: expense,
      balance: balance,
      isProfit: isProfit == "true" ? true : false,
      date: `${new Date().getFullYear()}-${(new Date().getMonth() + 1) < 10 ? "0" + (new Date().getMonth() + 1) : (new Date().getMonth() + 1)}-${(new Date().getDate()) < 10 ? "0" + (new Date().getDate()) : (new Date().getDate())}`
    }
    setallTransactions([...allTransactions, transaction])
  }

  return (
    <>
      <h1>Expense Manager App</h1>
      <div>Balance: <span>{initialAmount}</span></div>
      <div>
        <input type="text" placeholder='Enter Expense Name' value={expense} onChange={(e) => { setExpense(e.target.value) }} />
        <input type="number" placeholder='Enter Expense Amount' value={balance} onChange={(e) => { setbalance(e.target.value) }} />
        <select onChange={(e) => { setisProfit(e.target.value) }} value={isProfit} >
          <option value={"true"}>Profit</option>
          <option value={"false"}>Loss</option>
        </select>
        <button onClick={onAddTransaction}> Add {isProfit == "true" ? "Profit" : "Expense"}</button>
      </div>
      <div><input type='date' onChange={(e) => setcurrentDate(e.target.value)} /></div>
      <h3>{currentDate}</h3>
      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {
            allTransactions.filter((transaction) => transaction.date == currentDate).length == 0 ? <div>No Transactions Found on this date.</div> :
              allTransactions.filter((transaction) => transaction.date == currentDate).map((transaction, index) => (
                <span key={index}>{transaction.expense} - <span style={{ color: transaction.isProfit ? "green" : "red" }}>{transaction.balance}</span></span>
              )
              )
          }
        </div>
      </div>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div>Total Transactions: {allTransactions.length}</div>
        <div>Profit: {allProfits}</div>
        <div>Expenses: {allExpenses}</div>
      </div>

    </>
  )
}

export default App
