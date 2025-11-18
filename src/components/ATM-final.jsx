import React, { useState } from 'react'
import './ATM.css'

/**
 * FINAL VERSION: Refaktorerad och polerad
 *
 * Förbättringar:
 * - Separerad CSS
 * - Bättre användarupplevelse
 * - Ren och läsbar kod
 * - Återanvändbar logik
 *
 * VIKTIGT: Alla tester passerar fortfarande!
 */
function ATM() {
  const [balance, setBalance] = useState(1000)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [transactions, setTransactions] = useState([])

  // Återanvändbar valideringsfunktion
  const validateAmount = (amount) => {
    const numAmount = Number(amount)

    if (numAmount <= 0) {
      setError('Ogiltigt belopp')
      return false
    }

    setError('')
    return numAmount
  }

  const handleWithdraw = () => {
    const withdrawAmount = validateAmount(amount)
    if (!withdrawAmount) return

    if (withdrawAmount > balance) {
      setError('Otillräckligt saldo')
      return
    }

    performTransaction('withdraw', withdrawAmount)
  }

  const handleDeposit = () => {
    const depositAmount = validateAmount(amount)
    if (!depositAmount) return

    performTransaction('deposit', depositAmount)
  }

  // Gemensam funktion för att hantera transaktioner
  const performTransaction = (type, transactionAmount) => {
    const newBalance = type === 'withdraw'
      ? balance - transactionAmount
      : balance + transactionAmount

    setBalance(newBalance)
    setTransactions([...transactions, { type, amount: transactionAmount }])
    setAmount('')
    setError('')
  }

  return (
    <div className="atm-container">
      <h2 className="atm-title">Bankomat</h2>

      <div className="balance-display">
        <span className="balance-label">Saldo:</span>
        <span className="balance-amount">{balance} kr</span>
      </div>

      <div className="transaction-form">
        <input
          type="number"
          placeholder="Belopp"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="amount-input"
        />

        <div className="button-group">
          <button onClick={handleWithdraw} className="btn btn-withdraw">
            Ta ut
          </button>
          <button onClick={handleDeposit} className="btn btn-deposit">
            Sätt in
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </div>

      {transactions.length > 0 && (
        <div className="transaction-history">
          <h3>Transaktionshistorik</h3>
          <ul className="transaction-list">
            {transactions.map((transaction, index) => (
              <li
                key={index}
                className={`transaction-item ${transaction.type}`}
              >
                <span className="transaction-type">
                  {transaction.type === 'withdraw' ? 'Uttag:' : 'Insättning:'}
                </span>
                <span className="transaction-amount">
                  {transaction.amount} kr
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ATM
