import React, { useState } from 'react'

/**
 * STEG 2: Ta ut pengar
 *
 * MINSTA MÖJLIGA KOD för att få testerna gröna
 *
 * Ny funktionalitet:
 * - Input-fält för belopp
 * - Knapp för uttag
 * - Validering av belopp
 * - Uppdatering av saldo
 */
function ATM() {
  const [balance, setBalance] = useState(1000)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  const handleWithdraw = () => {
    const withdrawAmount = Number(amount)

    // Validering: Kontrollera ogiltigt belopp
    if (withdrawAmount <= 0) {
      setError('Ogiltigt belopp')
      return
    }

    // Validering: Kontrollera om saldo räcker
    if (withdrawAmount > balance) {
      setError('Otillräckligt saldo')
      return
    }

    // Uppdatera saldo
    setBalance(balance - withdrawAmount)
    setAmount('')
    setError('')
  }

  return (
    <div>
      <h2>Bankomat</h2>
      <p>Saldo: {balance} kr</p>

      <input
        type="number"
        placeholder="Belopp"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleWithdraw}>Ta ut</button>

      {error && <p>{error}</p>}
    </div>
  )
}

export default ATM
