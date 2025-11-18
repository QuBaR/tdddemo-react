# Git Branch Guide - TDD Demo

Denna guide visar hur du använder git branches för att demonstrera TDD-processen steg för steg i klassrummet.

## Översikt av Branches

Projektet har flera branches som visar TDD-progressionen:

```
master              (startpunkt med dokumentation)
├── steg-1          (✅ 1 test grönt - visa saldo)
├── steg-2          (✅ 4 tester gröna - uttag)
├── steg-2-refactored (✅ 4 tester gröna - refaktorerad kod)
├── steg-3          (✅ 5 tester gröna - insättning)
├── steg-4          (✅ 6 tester gröna - transaktionshistorik)
└── steg-final      (✅ 6 tester gröna - polerad lösning)
```

## Snabbstart för Demonstration

### 1. Förberedelse innan lektionen

```bash
# Kontrollera att alla branches finns
git branch

# Du ska se:
# * master
#   steg-1
#   steg-2
#   steg-2-refactored
#   steg-3
#   steg-4
#   steg-final
```

### 2. Demonstrationssteg

#### Steg 1: Visa saldo (RED → GREEN)

```bash
# Byt till steg-1
git checkout steg-1

# Kör testerna
npm test -- --run
```

**Förväntad output:** ✅ 1 test grönt, ❌ 5 tester röda

**Visa koden:**
- Öppna `src/components/ATM.jsx` - minimal implementation
- Öppna `src/components/ATM.test.jsx` - visa alla tester

**Förklara:**
- "Vi har 1 test grönt - det är minsta möjliga kod"
- "5 tester är röda - det är bra! Vi implementerar steg för steg"

---

#### Steg 2: Ta ut pengar (GREEN)

```bash
# Byt till steg-2
git checkout steg-2

# Kör testerna
npm test -- --run
```

**Förväntad output:** ✅ 4 tester gröna, ❌ 2 tester röda

**Visa koden:**
- Öppna `src/components/ATM.jsx`
- Peka på ny funktionalitet:
  - useState för balance, amount, error
  - handleWithdraw funktion
  - Input-fält och knapp
  - Validering

**Förklara:**
- "Nu har vi lagt till uttag med validering"
- "Fler tester är gröna! Men koden kunde vara bättre..."

---

#### Steg 2 Refactored: Förbättra koden (REFACTOR)

```bash
# Byt till refaktorerad version
git checkout steg-2-refactored

# Kör testerna igen
npm test -- --run
```

**Förväntad output:** ✅ 4 tester gröna (samma som innan!)

**Visa koden:**
- Öppna `src/components/ATM.jsx`
- Jämför med steg-2:
  - Tydligare variabelnamn (`inputAmount` vs `amount`)
  - Bättre funktionsnamn (`validateAndWithdraw`)
  - Inline styling för bättre UX

**Förklara:**
- "Vi har förbättrat koden UTAN att ändra funktionaliteten"
- "Testerna skyddar oss - de är fortfarande gröna!"
- "Detta är REFACTOR-fasen i TDD"

---

#### Steg 3: Sätt in pengar (GREEN)

```bash
# Byt till steg-3
git checkout steg-3

# Kör testerna
npm test -- --run
```

**Förväntad output:** ✅ 5 tester gröna, ❌ 1 test rött

**Visa koden:**
- Öppna `src/components/ATM.jsx`
- Peka på:
  - Ny `handleDeposit` funktion
  - Ny knapp "Sätt in"

**Förklara:**
- "Lägg märke till att logiken är mycket lik handleWithdraw"
- "Detta är ett tillfälle för refaktorering!"

---

#### Steg 4: Transaktionshistorik (GREEN)

```bash
# Byt till steg-4
git checkout steg-4

# Kör testerna
npm test -- --run
```

**Förväntad output:** ✅ 6 tester gröna (ALLA!)

**Visa koden:**
- Öppna `src/components/ATM.jsx`
- Peka på:
  - Ny state: `transactions` array
  - Uppdatering av transactions i handleWithdraw/Deposit
  - Rendering av historik

**Kör appen:**
```bash
npm run dev
```

**Förklara:**
- "Alla tester är gröna!"
- "Men koden kunde vara ännu bättre..."

---

#### Steg Final: Polerad lösning (REFACTOR)

```bash
# Byt till final version
git checkout steg-final

# Kör testerna
npm test -- --run
```

**Förväntad output:** ✅ 6 tester gröna (fortfarande!)

**Visa koden:**
- Öppna `src/components/ATM.jsx`
- Peka på förbättringar:
  - `validateAmount` - återanvänd validering
  - `performTransaction` - återanvänd transaktionslogik
  - CSS-klasser istället för inline styles
  - `ATM.css` - separerad styling

**Kör appen:**
```bash
npm run dev
```

**Förklara:**
- "Mycket renare kod"
- "Bättre separation of concerns"
- "Testerna garanterar att allt fortfarande fungerar"

---

## Kommandon för Live Demonstration

### Scenario 1: Linear demonstration (rekommenderad för första gången)

```bash
# Starta från början
git checkout steg-1
npm test -- --run

# Nästa steg
git checkout steg-2
npm test -- --run

# Visa refaktorering
git checkout steg-2-refactored
npm test -- --run

# Fortsätt...
git checkout steg-3
npm test -- --run

git checkout steg-4
npm test -- --run

git checkout steg-final
npm test -- --run
npm run dev
```

### Scenario 2: Jämföra före/efter refaktorering

```bash
# Öppna två terminaler sida vid sida

# Terminal 1: Före refaktorering
git checkout steg-2
code src/components/ATM.jsx

# Terminal 2: Efter refaktorering
git checkout steg-2-refactored
code src/components/ATM.jsx

# Visa skillnader
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx
```

### Scenario 3: Visa git log för att se progressionen

```bash
git log --oneline --graph --all --decorate
```

Output visar commit-historiken för alla branches.

---

## Tips för Klassrumsdemonstration

### Innan lektionen
1. Kör igenom alla branches och verifiera att testerna fungerar
2. Öppna `LARARE-INSTRUKTIONER.md` för detaljerad lektionsplan
3. Ha både editor och terminal synlig för klassen

### Under demonstrationen
1. **Visa testerna först** - öppna `ATM.test.jsx` och förklara vad varje test gör
2. **Kör testerna** - låt eleverna se röda tester
3. **Byt branch** - `git checkout steg-X`
4. **Kör testerna igen** - visa att fler tester blir gröna
5. **Visa koden** - förklara vad som ändrats
6. **Upprepa** för nästa steg

### Vanliga frågor från elever

**F: "Varför använder vi branches?"**
S: "Så att jag kan visa varje steg isolerat. I verkligheten skulle du arbeta på en branch och merge till master."

**F: "Måste vi använda branches när vi kodar?"**
S: "I team, ja! Det gör det lättare att samarbeta och granska kod innan merge."

**F: "Hur vet jag vilket steg jag är på?"**
S: "Kör `git branch` för att se aktuell branch (markerad med *)"

---

## Studentarbete med Branches

Om du vill att studenter arbetar själva:

### Alternativ 1: Studenter börjar från steg-1
```bash
# Studenten checkar ut steg-1
git checkout steg-1

# Skapar sin egen branch
git checkout -b mitt-steg-2

# Implementerar själva
# ... kod ...

# Testar
npm test -- --run

# När klar, kan de jämföra med lösningen
git diff steg-2 -- src/components/ATM.jsx
```

### Alternativ 2: Studenter börjar från master
```bash
# Studenten arbetar på master
git checkout master

# Implementerar från scratch
# Kan kikka på steg-X branches när de kör fast
```

---

## Återställa till Startläge

Om du har ändrat kod och vill återställa:

```bash
# Återställ alla ändringar på aktuell branch
git checkout -- .

# Eller byt till annan branch
git checkout steg-1
```

---

## Felsökning

### Problem: "error: Your local changes would be overwritten by checkout"

**Lösning:**
```bash
# Spara ändringar tillfälligt
git stash

# Byt branch
git checkout steg-X

# Återställ ändringar (om du vill)
git stash pop
```

### Problem: "npm test visar fel antal tester"

**Lösning:**
```bash
# Kontrollera vilken branch du är på
git branch

# Kontrollera att node_modules är installerade
npm install

# Kör testerna igen
npm test -- --run
```

### Problem: "Vilken branch ska jag börja från?"

**Svar:**
- **För demonstration:** Börja från `steg-1`
- **För utveckling:** Börja från `master` (har minimal ATM.jsx)
- **För att se färdig lösning:** Gå till `steg-final`

---

## Sammanfattning av Branches

| Branch | Tester Gröna | Beskrivning | Användning |
|--------|--------------|-------------|------------|
| `master` | 1 | Startpunkt, dokumentation | Lärarens utgångspunkt |
| `steg-1` | 1 | Visa saldo | Demonstrera RED-fasen |
| `steg-2` | 4 | Uttag med validering | Demonstrera GREEN-fasen |
| `steg-2-refactored` | 4 | Refaktorerad steg-2 | Demonstrera REFACTOR-fasen |
| `steg-3` | 5 | Insättning | Studentarbete |
| `steg-4` | 6 | Transaktionshistorik | Avancerat studentarbete |
| `steg-final` | 6 | Polerad lösning | Visa bästa praxis |

---

## Nästa Steg

Efter demonstration:
1. Låt studenter klona projektet
2. Uppmana dem att försöka implementera själva från `steg-1`
3. De kan använda `steg-X` branches som referens
4. Diskutera skillnader i lösningar

**Lycka till med demonstrationen! 🚀**
