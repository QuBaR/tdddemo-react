import React, { useState } from 'react'

/**
 * STEG 3: Sätt in pengar
 *
 * Ny funktionalitet:
 * - Knapp för insättning
 * - Logik för att öka saldo
 *
 * Notera: Vi återanvänder samma input-fält!
 */
function ATM() {
  const [balance, setBalance] = useState(1000)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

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
    setAmount('')
    setError('')
  }

  // NY FUNKTION: Sätt in pengar
  const handleDeposit = () => {
    const depositAmount = Number(amount)

    if (depositAmount <= 0) {
      setError('Ogiltigt belopp')
      return
    }

    setBalance(balance + depositAmount)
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

      {/* NY KNAPP: Sätt in */}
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
    </div>
  )
}

export default ATM
