import React, { useState } from 'react'

/**
 * STEG 4: Transaktionshistorik
 *
 * Ny funktionalitet:
 * - Spara alla transaktioner i en array
 * - Visa transaktionshistorik
 *
 * Nytt koncept: State management med array
 */
function ATM() {
  const [balance, setBalance] = useState(1000)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  // NY STATE: Array för att lagra transaktioner
  const [transactions, setTransactions] = useState([])

  const handleWithdraw = () => {
    const withdrawAmount = Number(amount)

    if (withdrawAmount <= 0) {
      setError('Ogiltigt belopp')
      return
    }

    if (withdrawAmount > balance) {
      setError('Otillräckligt saldo')
      return
    }

    setBalance(balance - withdrawAmount)
    // LÄGG TILL TRANSAKTION
    setTransactions([...transactions, { type: 'withdraw', amount: withdrawAmount }])
    setAmount('')
    setError('')
  }

  const handleDeposit = () => {
    const depositAmount = Number(amount)

    if (depositAmount <= 0) {
      setError('Ogiltigt belopp')
      return
    }

    setBalance(balance + depositAmount)
    // LÄGG TILL TRANSAKTION
    setTransactions([...transactions, { type: 'deposit', amount: depositAmount }])
    setAmount('')
    setError('')
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bankomat</h2>

      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
        Saldo: {balance} kr
      </p>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="number"
          placeholder="Belopp"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            padding: '10px',
            fontSize: '16px',
            width: '200px'
          }}
        />
      </div>

      <button
        onClick={handleWithdraw}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          marginRight: '10px',
          cursor: 'pointer'
        }}
      >
        Ta ut
      </button>

      <button
        onClick={handleDeposit}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Sätt in
      </button>

      {error && (
        <p style={{ color: 'red', marginTop: '10px' }}>
          {error}
        </p>
      )}

      {/* NY SEKTION: Transaktionshistorik */}
      {transactions.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3>Transaktionshistorik</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {transactions.map((transaction, index) => (
              <li key={index} style={{ padding: '5px 0' }}>
                {transaction.type === 'withdraw'
                  ? `Uttag: ${transaction.amount} kr`
                  : `Insättning: ${transaction.amount} kr`
                }
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ATM
