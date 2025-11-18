# Snabbstart - TDD Bankomat

En snabbguide för att komma igång med övningen.

## 1. Installation

```bash
npm install
```

## 2. Kör applikationen

```bash
npm run dev
```

Öppna webbläsaren på: http://localhost:5173

## 3. Kör testerna

```bash
npm test -- --run
```

Du kommer se:
- ✅ **1 test grönt** (visar saldo)
- ❌ **5 tester röda** (resten - detta är normalt!)

## 4. TDD-cykeln

### RED → GREEN → REFACTOR

**RED:** Testet misslyckas (det är meningen!)

```bash
npm test -- --run
```

**GREEN:** Skriv minsta möjliga kod för att få testet grönt

Öppna `src/components/ATM.jsx` och implementera funktionalitet.

**REFACTOR:** Förbättra koden medan testerna skyddar dig

Kör testerna ofta: `npm test`

## 5. Övningens steg

### Steg 1: Visa saldo ✅
Redan klar! Titta i `src/components/ATM.jsx`

### Steg 2: Ta ut pengar
**Vad ska du göra:**
- Lägg till input-fält för belopp
- Lägg till knapp "Ta ut"
- Implementera uttags-logik med validering
- Visa felmeddelanden

**Testa dig fram:**
```bash
npm test -- --run
```

Felen visar vad som saknas!

**Behöver du hjälp?**
Titta i `src/components/ATM-steg2.jsx` för lösning.

### Steg 3: Sätt in pengar
**Vad ska du göra:**
- Lägg till knapp "Sätt in"
- Implementera insättnings-logik

**Tips:** Mycket likt uttag!

**Lösning:** `src/components/ATM-steg3.jsx`

### Steg 4: Transaktionshistorik (Valfritt)
**Vad ska du göra:**
- Spara transaktioner i en array
- Visa historik på skärmen

**Lösning:** `src/components/ATM-steg4.jsx`

## 6. Viktiga filer

```
src/components/
├── ATM.jsx              # DIN arbetsyta - ändra här!
├── ATM.test.jsx         # Alla tester - LÄS denna!
├── ATM-steg2.jsx        # Lösning Steg 2
├── ATM-steg3.jsx        # Lösning Steg 3
└── ATM-steg4.jsx        # Lösning Steg 4
```

## 7. Användbara kommandon

```bash
# Installera dependencies
npm install

# Starta app
npm run dev

# Kör tester en gång
npm test -- --run

# Kör tester i watch-mode (uppdateras automatiskt)
npm test

# Kör tester med grafiskt UI
npm run test:ui
```

## 8. Hjälp, jag kör fast!

### Testet hittar inte mitt element?
Dubbelkolla spelling och att du använder rätt placeholder/text.

```jsx
// Testet letar efter:
screen.getByPlaceholderText(/belopp/i)

// Du behöver:
<input placeholder="Belopp" />
```

### Testet hittar inte min knapp?
Kontrollera knappens text:

```jsx
// Testet letar efter:
screen.getByRole('button', { name: /ta ut/i })

// Du behöver:
<button>Ta ut</button>
```

### Saldot uppdateras inte?
Glöm inte useState!

```jsx
const [balance, setBalance] = useState(1000)

// Senare:
setBalance(balance - amount)
```

### Vill se lösningen?
1. **Försök själv först!** (Det är så du lär dig)
2. Titta i lösningsfilen:
   ```bash
   # Titta på Steg 2 lösning
   cat src/components/ATM-steg2.jsx

   # Eller öppna i editor
   code src/components/ATM-steg2.jsx
   ```

## 9. Pro-tips

- 🔴 **Kör testerna ofta** - de visar vad som saknas
- 🟢 **Skriv minsta kod** - inte mer än vad testerna kräver
- 🔵 **Refaktorera sedan** - förbättra koden när testerna är gröna
- 📖 **Läs testerna** - de är dokumentation för vad koden ska göra

## 10. Komplett guide

För mer detaljer, se:
- **TDD-GUIDE.md** - Komplett guide med förklaringar
- **README.md** - Projektöversikt

---

**Lycka till! 🚀**

Kom ihåg: Det är OK att testerna är röda till en början. Det är hela poängen med TDD!
