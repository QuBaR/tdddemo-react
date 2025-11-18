# Projektsammanfattning - TDD Bankomat Demo

## ✅ Projektet är Komplett!

Ett fullständigt TDD-övningsprojekt för yrkeshögskolestudenter, med git branches för pedagogisk demonstration.

## 🎯 Vad Som Skapats

### 1. Fungerande React-applikation
- ✅ Modern setup med Vite
- ✅ Vitest för testing
- ✅ React Testing Library
- ✅ Alla dependencies installerade
- ✅ 6 tester (1 börjar grönt, resten röda)

### 2. Git Branches för TDD-progression

| Branch | Commit | Tester | Beskrivning |
|--------|--------|--------|-------------|
| `master` | Initial | 1/6 | Startpunkt med dokumentation |
| `steg-1` | cf538ac | 1/6 | Visa saldo (minimal kod) |
| `steg-2` | fc6a13b | 4/6 | Ta ut pengar (GREEN) |
| `steg-2-refactored` | aa4a713 | 4/6 | Refaktorerad (REFACTOR) |
| `steg-3` | 8d1b757 | 5/6 | Insättning (GREEN) |
| `steg-4` | 1a7cab0 | 6/6 | Transaktionshistorik (GREEN) |
| `steg-final` | 4d91637 | 6/6 | Polerad lösning (REFACTOR) |

### 3. Lösningsfiler (för referens)
- `ATM.jsx` - Minimal implementation (Steg 1)
- `ATM-steg2.jsx` - Uttag
- `ATM-steg2-refactored.jsx` - Refaktorerad uttag
- `ATM-steg3.jsx` - Insättning
- `ATM-steg4.jsx` - Transaktionshistorik
- `ATM-final.jsx` - Polerad lösning
- `ATM.css` - Styling

### 4. Komplett Dokumentation

| Fil | Målgrupp | Syfte |
|-----|----------|-------|
| **README.md** | Alla | Projektöversikt och snabbstart |
| **README-BRANCHES.md** | Alla | Snabbguide för git branches |
| **BRANCH-GUIDE.md** | Lärare | Fullständig guide för demonstration |
| **LARARE-INSTRUKTIONER.md** | Lärare | Detaljerad lektionsplanering (90-120 min) |
| **TDD-GUIDE.md** | Studenter | Komplett TDD steg-för-steg guide |
| **SNABBSTART.md** | Studenter | Snabbstart för övningen |
| **CLAUDE.md** | Claude Code | Projektinstruktioner för AI |

## 🚀 Hur Du Använder Projektet

### För Lärare - Classroom Demonstration

**Rekommenderat workflow med branches:**

```bash
# 1. Introduktion (15 min)
git checkout steg-1
npm test -- --run
# Visa: 1 test grönt, 5 röda
# Förklara TDD-konceptet

# 2. Demonstrera Steg 2 (30 min)
git checkout steg-2
code src/components/ATM.jsx
npm test -- --run
# Visa: 4 tester gröna!

# 3. Demonstrera Refaktorering (5 min)
git checkout steg-2-refactored
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx
npm test -- --run
# Visa: Fortfarande 4 tester gröna!

# 4. Studenter implementerar Steg 3 (20 min)
# De arbetar på egen branch

# 5. Visa lösning
git checkout steg-3
npm test -- --run

# 6. Avancerade studenter: Steg 4
git checkout steg-4

# 7. Visa färdig lösning
git checkout steg-final
npm run dev
```

**Se detaljerad guide:** [LARARE-INSTRUKTIONER.md](LARARE-INSTRUKTIONER.md)

### För Studenter - Lära TDD

**Alternativ 1: Implementera själv**
```bash
git checkout steg-1
git checkout -b min-implementation
# ... implementera ...
npm test -- --run
# Jämför med lösningen när klar
git diff steg-2 -- src/components/ATM.jsx
```

**Alternativ 2: Studera progressionen**
```bash
# Gå igenom varje steg
git checkout steg-1  # Studera minimal kod
git checkout steg-2  # Se hur uttag implementeras
git checkout steg-2-refactored  # Se refaktorering
# osv...
```

**Se snabbstart:** [SNABBSTART.md](SNABBSTART.md)

## 📋 Viktiga Kommandon

### Git Branches
```bash
# Se alla branches
git branch

# Byt till ett steg
git checkout steg-1

# Jämför två steg
git diff steg-2 steg-2-refactored -- src/components/ATM.jsx

# Se commit-historik
git log --oneline --graph --all --decorate
```

### Tester och App
```bash
# Kör alla tester en gång
npm test -- --run

# Kör tester i watch mode
npm test

# Kör app
npm run dev
```

## 🎓 Pedagogiskt Värde

### TDD-cykeln Demonstreras Tydligt

1. **RED** (steg-1) → Testerna är röda
2. **GREEN** (steg-2) → Minimal kod för att få tester gröna
3. **REFACTOR** (steg-2-refactored) → Förbättra koden medan tester skyddar

### Progressiv Komplexitet

- **Steg 1:** Enklaste möjliga (hårdkodat saldo)
- **Steg 2:** State, input, validering
- **Steg 3:** Återanvänd logik
- **Steg 4:** Arrays, rendering av listor
- **Final:** Clean code, separation of concerns

### Praktiska Lärdomar

- ✅ Testerna visar vad som ska implementeras
- ✅ Minsta möjliga kod är ofta bättre
- ✅ Refaktorering är säkert med tester
- ✅ TDD leder till testbar kod från start

## 🔧 Teknisk Stack

- **React 18** - UI-bibliotek
- **Vite** - Build tool (snabbare än webpack)
- **Vitest** - Testramverk (snabbare än Jest)
- **React Testing Library** - Komponentsttestning
- **@testing-library/user-event** - Användarinteraktioner

## 📊 Testöversikt

### Steg 1: Visa saldo (1 test)
```javascript
it('visar initialt saldo på 1000 kr')
```

### Steg 2: Ta ut pengar (3 tester)
```javascript
it('kan ta ut pengar och uppdaterar saldot')
it('visar felmeddelande om man försöker ta ut mer än saldot')
it('visar felmeddelande om beloppet är 0 eller negativt')
```

### Steg 3: Sätt in pengar (1 test)
```javascript
it('kan sätta in pengar och uppdaterar saldot')
```

### Steg 4: Transaktionshistorik (1 test)
```javascript
it('visar transaktionshistorik')
```

**Totalt: 6 tester**

## 🎯 Målgrupp

- **Primär:** Yrkeshögskolestudenter som lär sig React och TDD
- **Nivå:** Nybörjare till medel
- **Tid:** 90-120 minuter
- **Förkunskaper:** Grundläggande JavaScript, HTML, CSS

## ✨ Unika Features

1. **Git Branches för Demonstration**
   - Varje steg isolerat
   - Enkelt att hoppa mellan steg
   - Visuell progression

2. **Komplett Testsuite Från Start**
   - Studenter ser RED-fasen direkt
   - Testerna är "önskemål" om funktionalitet
   - Autentisk TDD-upplevelse

3. **Flera Lösningar**
   - Minimal (steg-2)
   - Refaktorerad (steg-2-refactored)
   - Polerad (steg-final)
   - Visar progression i kodkvalitet

4. **Pedagogisk Dokumentation**
   - Guide för lärare
   - Guide för studenter
   - Guide för git branches
   - Allt på svenska

## 📁 Filstruktur

```
tdddemo-react/
├── .git/                    # Git repository
│   └── branches/            # steg-1 till steg-final
├── src/
│   ├── components/
│   │   ├── ATM.jsx          # Minimal (används med branches)
│   │   ├── ATM.test.jsx     # Alla tester
│   │   ├── ATM-steg*.jsx    # Lösningar för varje steg
│   │   ├── ATM-final.jsx    # Färdig lösning
│   │   └── ATM.css          # Styling
│   ├── test/setup.js        # Vitest config
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── README.md                # Huvudöversikt
├── README-BRANCHES.md       # Snabbguide branches
├── BRANCH-GUIDE.md          # Fullständig branch-guide
├── LARARE-INSTRUKTIONER.md  # För lärare
├── TDD-GUIDE.md             # TDD-guide
├── SNABBSTART.md            # För studenter
├── CLAUDE.md                # AI-instruktioner
├── package.json             # Dependencies
├── vite.config.js           # Vite + Vitest config
└── index.html
```

## 🚦 Nästa Steg

### För Lärare
1. Läs [LARARE-INSTRUKTIONER.md](LARARE-INSTRUKTIONER.md)
2. Testa alla branches: `git checkout steg-X && npm test -- --run`
3. Kör igenom demonstrationen en gång själv
4. Använd i klassrummet!

### För Studenter
1. Läs [SNABBSTART.md](SNABBSTART.md)
2. Börja med `git checkout steg-1`
3. Försök implementera själv
4. Använd branches som referens vid behov

### För Vidareutveckling
Idéer för utökning:
- PIN-kod validering
- Flera konton
- Ränteberäkning
- Local storage (spara state)
- Backend-integration (API)

## 📄 Licens

Skapat för utbildningsändamål. Fritt att använda i undervisning.

## 🙋 Support

**Vid problem:**
1. Kontrollera att Node.js är installerat (`node --version`)
2. Kör `npm install`
3. Kontrollera vilken branch du är på (`git branch`)
4. Läs relevant dokumentation

**Vanliga frågor finns i:**
- [BRANCH-GUIDE.md](BRANCH-GUIDE.md) - Git-relaterade frågor
- [TDD-GUIDE.md](TDD-GUIDE.md) - TDD-relaterade frågor
- [LARARE-INSTRUKTIONER.md](LARARE-INSTRUKTIONER.md) - Klassrumsfrågor

---

## 🎉 Projektet är Redo att Användas!

Alla tester verifierade ✅
Alla branches skapade ✅
All dokumentation komplett ✅

**Lycka till med TDD-undervisningen! 🚀**

---

*Skapat med [Claude Code](https://claude.com/claude-code)*
*Datum: 2025-11-18*
