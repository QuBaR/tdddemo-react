import React, { useState } from 'react'

/**
 * STEG 2: REFAKTORERAD VERSION
 *
 * Förbättringar:
 * - Tydligare funktionsnamn
 * - Bättre kommentarer
 * - Enklare att läsa
 *
 * Observera: Testerna är SAMMA - de skyddar oss när vi refaktorerar!
 */
function ATM() {
  const [balance, setBalance] = useState(1000)
  const [inputAmount, setInputAmount] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const validateAndWithdraw = () => {
    const amountToWithdraw = Number(inputAmount)

    // Rensa tidigare fel
    setErrorMessage('')

    // Validering 1: Är beloppet positivt?
    if (amountToWithdraw <= 0) {
      setErrorMessage('Ogiltigt belopp')
      return
    }

    // Validering 2: Räcker saldot?
    if (amountToWithdraw > balance) {
      setErrorMessage('Otillräckligt saldo')
      return
    }

    // Allt OK - genomför uttag
    const newBalance = balance - amountToWithdraw
    setBalance(newBalance)
    setInputAmount('')
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bankomat</h2>

      <div style={{ margin: '20px 0' }}>
        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
          Saldo: {balance} kr
        </p>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="number"
          placeholder="Belopp"
          value={inputAmount}
          onChange={(e) => setInputAmount(e.target.value)}
          style={{
            padding: '10px',
            fontSize: '16px',
            width: '200px'
          }}
        />
      </div>

      <button
        onClick={validateAndWithdraw}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Ta ut
      </button>

      {errorMessage && (
        <p style={{ color: 'red', marginTop: '10px' }}>
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default ATM
