# Instruktioner för Lärare

## Översikt

Detta TDD-demo projekt är redo att användas i klassrummet för att undervisa Test-Driven Development med React.

## Förberedelser innan lektionen

### 1. Klona projektet till studenternas datorer

```bash
cd C:\path\to\student\folder
git clone [repository-url]
cd tdddemo-react
npm install
```

**OBS:** Se till att alla studenter har Node.js installerat (version 18 eller senare).

### 2. Förstå Git Branches (VIKTIGT!)

Detta projekt använder git branches för att visa TDD-progressionen:

```bash
# Se alla branches
git branch -a

# Du ska se:
# * master (startpunkt)
#   steg-1 (1 test grönt)
#   steg-2 (4 tester gröna)
#   steg-2-refactored (refaktorerad)
#   steg-3 (5 tester gröna)
#   steg-4 (6 tester gröna - alla!)
#   steg-final (polerad lösning)
```

**För detaljerad branch-guide, se:** `BRANCH-GUIDE.md`

### 3. Testa att allt fungerar

```bash
# Byt till steg-1 för att börja
git checkout steg-1

# Kör testerna
npm test -- --run
```

Du bör se:
- **1 test passar** (visar saldo)
- **5 tester misslyckas** (uttag, insättning, historik)

Detta är förväntat! Det är RED-fasen i TDD.

## Lektionsupplägg (90-120 minuter)

### Del 1: Introduktion (15 min)

**Vad du ska täcka:**
1. Förklara TDD-konceptet
   - Test först, kod sedan
   - RED → GREEN → REFACTOR cykeln
   - Värdet av "minsta möjliga kod"

2. Visa projektstrukturen
   - Öppna `src/components/ATM.test.jsx` - visa alla tester
   - Öppna `src/components/ATM.jsx` - visa minimal implementation
   - Förklara att testerna är "önskemål" om vad koden ska göra

3. Live demo: Kör testerna
   ```bash
   npm test -- --run
   ```
   - Visa att 1 test är grönt (Steg 1: visa saldo)
   - Visa att 5 tester är röda (de andra stegen)
   - **Viktigt:** Förklara att detta är normalt i TDD!

### Del 2: Live Coding - Steg 2 (30 min)

**Mål:** Demonstrera TDD-cykeln med git branches

**ALTERNATIV A: Använd branches (Rekommenderat!)**

```bash
# Starta från steg-1
git checkout steg-1
npm test -- --run
# Visa: 1 test grönt, 5 röda

# Byt till steg-2
git checkout steg-2
npm test -- --run
# Visa: 4 tester gröna!

# Visa koden
code src/components/ATM.jsx
```

**Fördelar:**
- Snabbt och enkelt
- Inga stavfel under demo
- Fokus på koncepten, inte syntax

**ALTERNATIV B: Live coding (traditionellt)**

**Process:**

1. **RED - Visa felen** (5 min)
   ```bash
   npm test -- --run
   ```
   - Fokusera på första felet i Steg 2:
     ```
     Unable to find an element with the placeholder text of: /belopp/i
     ```
   - Förklara: "Testet letar efter ett input-fält, men det finns inte"

2. **GREEN - Implementera steg för steg** (20 min)

   **Steg 2.1:** Lägg till input-fält
   ```jsx
   // I ATM.jsx, inuti return():
   <input type="number" placeholder="Belopp" />
   ```
   - Kör testerna igen - nytt fel!
   - "Nu hittar den inte knappen 'Ta ut'"

   **Steg 2.2:** Lägg till state och knapp
   ```jsx
   const [balance, setBalance] = useState(1000)
   const [amount, setAmount] = useState('')

   // ... i return():
   <input
     type="number"
     placeholder="Belopp"
     value={amount}
     onChange={(e) => setAmount(e.target.value)}
   />
   <button onClick={() => {}}>Ta ut</button>
   ```
   - Kör testerna - fortfarande fel!
   - "Nu väntar testet att saldot ska ändras när vi klickar"

   **Steg 2.3:** Implementera uttag-logik
   ```jsx
   const handleWithdraw = () => {
     const withdrawAmount = Number(amount)
     if (withdrawAmount <= 0) {
       // Kommer behöva error state snart...
       return
     }
     if (withdrawAmount > balance) {
       // Kommer behöva error state snart...
       return
     }
     setBalance(balance - withdrawAmount)
     setAmount('')
   }
   ```
   - Kör testerna - nästa test misslyckas!
   - "Nu vill testet se felmeddelanden"

   **Steg 2.4:** Lägg till felhantering
   ```jsx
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

   // ... i return():
   {error && <p>{error}</p>}
   ```

   - Kör testerna: **Alla Steg 2 tester är nu gröna!** 🎉

3. **REFACTOR - Förbättra koden** (5 min)

   **Med branches:**
   ```bash
   # Byt till refaktorerad version
   git checkout steg-2-refactored
   npm test -- --run
   # Visa: Fortfarande 4 tester gröna!

   # Jämför kod
   git diff steg-2 steg-2-refactored -- src/components/ATM.jsx
   ```

   **Eller visa fil:**
   - Öppna `src/components/ATM-steg2-refactored.jsx`
   - Diskutera förbättringar:
     - Bättre variabelnamn
     - Separata funktioner
     - Styling
   - **Viktigt:** Kör testerna efter refaktorering - de ska fortfarande vara gröna!

### Del 3: Handlett arbete - Steg 3 (20 min)

**Mål:** Studenter implementerar insättning själva

**Instruktioner till studenterna:**

1. Läs testet i `ATM.test.jsx` under "Steg 3: Sätt in pengar"
2. Förstå vad testet förväntar sig:
   - En knapp "Sätt in"
   - När man klickar ska saldot öka
3. Implementera funktionalitet (tips: mycket lik uttag!)
4. Kör `npm test` ofta

**Som lärare:**
- Cirkulera i klassrummet
- Hjälp studenter som kör fast
- Tipsa: "Titta på handleWithdraw - det är väldigt likt!"
- När de flesta är klara, visa lösningen:
  ```bash
  # Visa lösning med branch
  git checkout steg-3
  code src/components/ATM.jsx
  npm test -- --run
  ```
  Eller öppna: `src/components/ATM-steg3.jsx`

### Paus (10 min)

### Del 4: Självständigt arbete - Steg 4 (30 min)

**Mål:** Transaktionshistorik (valfritt för snabbare studenter)

**För snabbare studenter:**
- Implementera Steg 4 själva
- Lösning:
  ```bash
  git checkout steg-4
  code src/components/ATM.jsx
  npm test -- --run
  ```
  Eller fil: `src/components/ATM-steg4.jsx`

**För långsammare studenter:**
- Fortsätt arbeta med Steg 3
- Eller gå igenom refaktorering av Steg 2-3

**Avancerat (om tid finns):**
- Visa färdig lösning:
  ```bash
  git checkout steg-final
  npm run dev
  code src/components/ATM.jsx
  ```
  Eller fil: `src/components/ATM-final.jsx`
- Diskutera:
  - Återanvändning av kod
  - Separation of concerns
  - CSS i separata filer

### Del 5: Sammanfattning (15 min)

**Diskutera med klassen:**

1. **Vad var svårast?**
   - Att tänka "test först"
   - Minsta möjliga kod (vi vill ofta skriva mer!)

2. **Vad var fördelarna?**
   - Testerna visade exakt vad som behövdes
   - Säker refaktorering
   - Koden blev testbar från start

3. **Frågor att ställa:**
   - "Varför är det bra att skriva minsta möjliga kod?"
   - "Vad händer om vi refaktorerar utan tester?"
   - "När ska vi INTE använda TDD?"

## Vanliga problem och lösningar

### Problem: npm install misslyckas
**Lösning:**
```bash
# Ta bort node_modules och försök igen
rm -rf node_modules package-lock.json
npm install
```

### Problem: Tester ger konstiga fel
**Lösning:**
```bash
# Starta om test-processen
# Tryck Ctrl+C och kör igen
npm test -- --run
```

### Problem: Student har implementerat för mycket
**Lösning:**
- Bra tillfälle att diskutera YAGNI (You Aren't Gonna Need It)
- Visa hur enklare kod ofta är bättre
- Jämför med lösningsfilen

### Problem: Student förstår inte testerna
**Lösning:**
- Öppna `ATM.test.jsx` tillsammans
- Gå igenom rad för rad:
  ```javascript
  it('visar initialt saldo på 1000 kr', () => {
    render(<ATM />) // Rendera komponenten
    // Kolla att texten "Saldo: 1000 kr" finns
    expect(screen.getByText(/saldo: 1000 kr/i)).toBeInTheDocument()
  })
  ```

## Snabbreferens - Kommandon

### Git Branches (Rekommenderat!)
```bash
# Se alla branches
git branch

# Byt till ett steg
git checkout steg-1
git checkout steg-2
git checkout steg-2-refactored
git checkout steg-3
git checkout steg-4
git checkout steg-final

# Jämför två steg
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx
```

### Tester och App
```bash
# Installation
npm install

# Kör app (http://localhost:5173)
npm run dev

# Kör alla tester en gång
npm test -- --run

# Kör tester i watch mode
npm test

# Kör tester med UI
npm run test:ui
```

### Alternativ: Kopiera lösningsfiler (om du inte använder branches)
```bash
# Kopiera en lösning till ATM.jsx
cp src/components/ATM-steg2.jsx src/components/ATM.jsx
```

## Lösningsfiler

Alla lösningar finns i `src/components/`:

- `ATM-steg2.jsx` - Minimal lösning för uttag
- `ATM-steg2-refactored.jsx` - Refaktorerad Steg 2
- `ATM-steg3.jsx` - Lösning för insättning
- `ATM-steg4.jsx` - Lösning för transaktionshistorik
- `ATM-final.jsx` - Färdig, polerad lösning med styling

**Tips:** Visa inte lösningarna för tidigt! Låt studenterna kämpa lite - det är en del av lärandet.

## Utvärdering

**Efter lektionen, låt studenterna reflektera:**

1. Vad lärde du dig om TDD?
2. Hur hjälpte testerna dig?
3. Vad var svårast?
4. Skulle du vilja använda TDD i framtida projekt?

## Nästa steg för studenterna

Efter denna övning kan studenterna:
- Prova att lägga till nya funktioner (med tester först!)
  - PIN-kod validering
  - Flera konton
  - Ränteberäkning
- Läsa mer om TDD och testning
- Prova TDD i sina egna projekt

---

**Lycka till med lektionen! 🎓**

Om du har frågor eller feedback, kontakta gärna [din kontaktinfo här].
