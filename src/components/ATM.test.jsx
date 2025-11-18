import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ATM from './ATM'

describe('ATM Component', () => {
  /**
   * STEG 1: Visa saldo
   * Test-drivet: Vi skriver testet först, sedan implementerar vi funktionen
   */
  describe('Steg 1: Visa saldo', () => {
    it('visar initialt saldo på 1000 kr', () => {
      render(<ATM />)
      expect(screen.getByText(/saldo: 1000 kr/i)).toBeInTheDocument()
    })
  })

  /**
   * STEG 2: Ta ut pengar
   * Detta test kommer att misslyckas tills vi implementerar uttag-funktionen
   */
  describe('Steg 2: Ta ut pengar', () => {
    it('kan ta ut pengar och uppdaterar saldot', async () => {
      const user = userEvent.setup()
      render(<ATM />)

      const input = screen.getByPlaceholderText(/belopp/i)
      const button = screen.getByRole('button', { name: /ta ut/i })

      await user.type(input, '200')
      await user.click(button)

      expect(screen.getByText(/saldo: 800 kr/i)).toBeInTheDocument()
    })

    it('visar felmeddelande om man försöker ta ut mer än saldot', async () => {
      const user = userEvent.setup()
      render(<ATM />)

      const input = screen.getByPlaceholderText(/belopp/i)
      const button = screen.getByRole('button', { name: /ta ut/i })

      await user.type(input, '2000')
      await user.click(button)

      expect(screen.getByText(/otillräckligt saldo/i)).toBeInTheDocument()
      expect(screen.getByText(/saldo: 1000 kr/i)).toBeInTheDocument()
    })

    it('visar felmeddelande om beloppet är 0 eller negativt', async () => {
      const user = userEvent.setup()
      render(<ATM />)

      const input = screen.getByPlaceholderText(/belopp/i)
      const button = screen.getByRole('button', { name: /ta ut/i })

      await user.type(input, '0')
      await user.click(button)

      expect(screen.getByText(/ogiltigt belopp/i)).toBeInTheDocument()
    })
  })

  /**
   * STEG 3: Sätt in pengar
   * Lägg till insättningsfunktion
   */
  describe('Steg 3: Sätt in pengar', () => {
    it('kan sätta in pengar och uppdaterar saldot', async () => {
      const user = userEvent.setup()
      render(<ATM />)

      const input = screen.getByPlaceholderText(/belopp/i)
      const button = screen.getByRole('button', { name: /sätt in/i })

      await user.type(input, '500')
      await user.click(button)

      expect(screen.getByText(/saldo: 1500 kr/i)).toBeInTheDocument()
    })
  })

  /**
   * STEG 4: Transaktionshistorik
   * Visa historik över alla transaktioner
   */
  describe('Steg 4: Transaktionshistorik', () => {
    it('visar transaktionshistorik', async () => {
      const user = userEvent.setup()
      render(<ATM />)

      const input = screen.getByPlaceholderText(/belopp/i)
      const withdrawButton = screen.getByRole('button', { name: /ta ut/i })
      const depositButton = screen.getByRole('button', { name: /sätt in/i })

      // Gör några transaktioner
      await user.type(input, '200')
      await user.click(withdrawButton)

      await user.clear(input)
      await user.type(input, '300')
      await user.click(depositButton)

      // Kontrollera att transaktionerna visas
      expect(screen.getByText(/uttag: 200 kr/i)).toBeInTheDocument()
      expect(screen.getByText(/insättning: 300 kr/i)).toBeInTheDocument()
    })
  })
})
