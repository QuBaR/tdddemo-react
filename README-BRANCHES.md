# Git Branches - Snabbguide

## 📋 Översikt

Projektet använder git branches för att visa TDD-progressionen. Varje branch representerar ett steg i utvecklingen.

## 🌳 Tillgängliga Branches

| Branch | Tester ✅ | Beskrivning |
|--------|-----------|-------------|
| `master` | 1/6 | Startpunkt med dokumentation och minimal ATM.jsx |
| `steg-1` | 1/6 | Visa saldo (minimal implementation) |
| `steg-2` | 4/6 | Ta ut pengar med validering |
| `steg-2-refactored` | 4/6 | Refaktorerad steg-2 med bättre kod |
| `steg-3` | 5/6 | Lägg till insättningsfunktion |
| `steg-4` | 6/6 | Lägg till transaktionshistorik (alla tester gröna!) |
| `steg-final` | 6/6 | Polerad lösning med CSS och bästa praxis |

## 🚀 Snabbstart

### Byt till ett steg

```bash
git checkout steg-1
```

### Kör testerna

```bash
npm test -- --run
```

### Se koden

```bash
code src/components/ATM.jsx
```

### Kör applikationen

```bash
npm run dev
```

## 📚 Användningsfall

### 1. För Lärare - Classroom Demo

```bash
# Börja med steg-1
git checkout steg-1
npm test -- --run
# Visa: 1 test grönt, 5 röda

# Demonstrera progression
git checkout steg-2
npm test -- --run
# Visa: 4 tester gröna!

# Demonstrera refaktorering
git checkout steg-2-refactored
npm test -- --run
# Visa: Fortfarande 4 tester gröna (koden är bättre!)

# Fortsätt till nästa steg
git checkout steg-3
git checkout steg-4
git checkout steg-final
```

**Se detaljerad guide:** [BRANCH-GUIDE.md](BRANCH-GUIDE.md)

### 2. För Studenter - Lära sig TDD

**Alternativ A: Börja från steg-1, implementera själv**

```bash
# Checka ut steg-1
git checkout steg-1

# Skapa din egen branch
git checkout -b min-implementation

# Implementera funktionalitet
# ... kod ...

# Testa
npm test -- --run

# Jämför med lösningen när du är klar
git diff steg-2 -- src/components/ATM.jsx
```

**Alternativ B: Studera progressionen**

```bash
# Gå igenom varje steg
git checkout steg-1
# Läs koden, förstå implementationen

git checkout steg-2
# Se vad som ändrats

git checkout steg-2-refactored
# Se hur man refaktorerar

# osv...
```

### 3. Jämför olika steg

```bash
# Jämför steg-2 med steg-2-refactored
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx

# Jämför steg-1 med steg-final
git diff steg-1 steg-final -- src/components/ATM.jsx
```

## 🔍 Detaljerad Information om Varje Branch

### `master` - Startpunkt
- Minimal `ATM.jsx` (endast visa saldo)
- Komplett `ATM.test.jsx` med alla tester
- All dokumentation
- Lösningsfiler för referens

**Använd när:**
- Du skapar projektet första gången
- Du vill ha all dokumentation

### `steg-1` - Visa Saldo
```bash
git checkout steg-1
npm test -- --run
# ✅ 1 test grönt
# ❌ 5 tester röda
```

**Kod:**
- Minimal React-komponent
- Hårdkodat saldo: 1000 kr
- Ingen state

**Lär dig:**
- Hur man börjar med minsta möjliga implementation
- RED-fasen i TDD

### `steg-2` - Ta ut pengar
```bash
git checkout steg-2
npm test -- --run
# ✅ 4 tester gröna
# ❌ 2 tester röda
```

**Kod:**
- useState för balance, amount, error
- handleWithdraw funktion
- Input-fält och knapp
- Validering (ogiltigt belopp, otillräckligt saldo)

**Lär dig:**
- GREEN-fasen i TDD
- Validering och felhantering
- React hooks (useState)

### `steg-2-refactored` - Refaktorerad Steg 2
```bash
git checkout steg-2-refactored
npm test -- --run
# ✅ 4 tester gröna (samma som steg-2!)
```

**Kod:**
- Bättre variabelnamn (`inputAmount` istället för `amount`)
- Tydligare funktionsnamn (`validateAndWithdraw`)
- Inline styling för bättre UX
- Mer kommentarer

**Lär dig:**
- REFACTOR-fasen i TDD
- Hur man förbättrar kod utan att ändra funktionalitet
- Testerna skyddar dig!

### `steg-3` - Insättning
```bash
git checkout steg-3
npm test -- --run
# ✅ 5 tester gröna
# ❌ 1 test rött
```

**Kod:**
- Ny `handleDeposit` funktion
- Ny knapp "Sätt in"
- Återanvänd validering

**Lär dig:**
- Hur man bygger vidare på befintlig kod
- Kodåteranvändning

### `steg-4` - Transaktionshistorik
```bash
git checkout steg-4
npm test -- --run
# ✅ 6 tester gröna (ALLA!)
```

**Kod:**
- Ny state: `transactions` array
- Spara transaktioner i handleWithdraw/Deposit
- Rendera historik

**Lär dig:**
- State management med arrays
- Rendering av listor i React
- Alla tester gröna!

### `steg-final` - Polerad Lösning
```bash
git checkout steg-final
npm test -- --run
# ✅ 6 tester gröna
npm run dev
# Se den färdiga appen!
```

**Kod:**
- `validateAmount` - återanvänd valideringsfunktion
- `performTransaction` - återanvänd transaktionslogik
- CSS-klasser istället för inline styles
- Separerad `ATM.css`
- Clean code principles

**Lär dig:**
- Bästa praxis för React
- Separation of concerns
- Hur man polerar kod

## 🛠️ Användbara Kommandon

### Se vilken branch du är på
```bash
git branch
# * markerar aktuell branch
```

### Se alla branches
```bash
git branch -a
```

### Se commit-historik för alla branches
```bash
git log --oneline --graph --all --decorate
```

### Återställ ändringar (om du har ändrat kod)
```bash
# Återställ alla ändringar
git checkout -- .

# Eller byt branch (går inte om du har osparade ändringar)
git checkout steg-X
```

### Spara ändringar tillfälligt (stash)
```bash
# Om git klagar när du byter branch
git stash

# Byt branch
git checkout steg-X

# Återställ dina ändringar senare (optional)
git stash pop
```

## 🎯 Rekommenderat Workflow för Lärare

```bash
# 1. Förberedelse
git checkout steg-1

# 2. Introduktion (visa testerna)
npm test -- --run

# 3. Demonstrera steg-2
git checkout steg-2
code src/components/ATM.jsx
npm test -- --run

# 4. Demonstrera refaktorering
git checkout steg-2-refactored
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx
npm test -- --run

# 5. Låt studenter arbeta på steg-3
# De arbetar på sin egen branch eller master

# 6. Visa lösning när klara
git checkout steg-3

# 7. Visa färdig lösning
git checkout steg-final
npm run dev
```

## ❓ Felsökning

### "error: Your local changes would be overwritten by checkout"

```bash
# Lösning 1: Spara ändringar
git stash
git checkout steg-X

# Lösning 2: Ta bort ändringar (varning: går inte att ångra!)
git checkout -- .
git checkout steg-X
```

### "Testerna visar fel antal gröna/röda"

```bash
# Kontrollera vilken branch du är på
git branch

# Kör testerna igen
npm test -- --run
```

### "Jag vet inte vilket steg jag är på"

```bash
# Se aktuell branch
git branch

# Se senaste commit
git log -1 --oneline
```

## 📖 Mer Information

- **För fullständig guide:** [BRANCH-GUIDE.md](BRANCH-GUIDE.md)
- **För lärarinstruktioner:** [LARARE-INSTRUKTIONER.md](LARARE-INSTRUKTIONER.md)
- **För TDD-guide:** [TDD-GUIDE.md](TDD-GUIDE.md)
- **För snabbstart:** [SNABBSTART.md](SNABBSTART.md)

---

**Lycka till med TDD-övningen! 🚀**
