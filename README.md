# TDD Bankomat Demo

En praktisk TDD-övning för yrkeshögskolestudenter. Lär dig Test-Driven Development genom att bygga en bankomat i React.

## 🎯 Syfte

Detta projekt är designat för att lära ut Test-Driven Development (TDD) på ett praktiskt sätt. Genom att bygga en enkel bankomat-applikation får studenter erfara:

- **RED-GREEN-REFACTOR** cykeln
- Hur man skriver tester först
- Värdet av "minsta möjliga kod"
- Säker refaktorering med tester

## 🚀 Snabbstart

### Installation

```bash
npm install
```

### 🌳 Använd Git Branches (Rekommenderat!)

Detta projekt använder branches för att visa TDD-progressionen:

```bash
# Börja med steg-1
git checkout steg-1

# Kör testerna
npm test -- --run
# ✅ 1 test grönt, ❌ 5 röda

# Gå till nästa steg
git checkout steg-2
npm test -- --run
# ✅ 4 tester gröna!
```

**Se fullständig guide:** [README-BRANCHES.md](README-BRANCHES.md)

### Kör applikationen

```bash
npm run dev
```

Öppna sedan [http://localhost:5173](http://localhost:5173) i din webbläsare.

### Kör tester

```bash
# Kör alla tester en gång
npm test -- --run

# Kör tester i watch-mode
npm test

# Kör tester med UI
npm run test:ui
```

## 📚 Övningsstruktur

Projektet är uppdelat i **4 steg**, där varje steg introducerar ny funktionalitet:

### Steg 1: Visa saldo ✅
- Visa startsaldo på 1000 kr
- Lära sig grundläggande TDD-principer

### Steg 2: Ta ut pengar
- Lägga till input-fält och knapp
- Validera uttag
- Uppdatera saldo

### Steg 3: Sätt in pengar
- Lägga till insättningsfunktion
- Återanvända validering

### Steg 4: Transaktionshistorik
- Spara transaktioner
- Visa historik

## 📖 Guidedokumentation

- **[README-BRANCHES.md](README-BRANCHES.md)** - Snabbguide för git branches
- **[BRANCH-GUIDE.md](BRANCH-GUIDE.md)** - Fullständig guide för classroom demonstration
- **[TDD-GUIDE.md](TDD-GUIDE.md)** - Komplett TDD steg-för-steg guide
- **[LARARE-INSTRUKTIONER.md](LARARE-INSTRUKTIONER.md)** - För lärare
- **[SNABBSTART.md](SNABBSTART.md)** - För studenter

## 📁 Projektstruktur

```
tdddemo-react/
├── src/
│   ├── components/
│   │   ├── ATM.jsx              # Minimal start (Steg 1)
│   │   ├── ATM.test.jsx         # Alla tester (RED phase)
│   │   ├── ATM-steg2.jsx        # Lösning för Steg 2
│   │   ├── ATM-steg2-refactored.jsx
│   │   ├── ATM-steg3.jsx        # Lösning för Steg 3
│   │   ├── ATM-steg4.jsx        # Lösning för Steg 4
│   │   ├── ATM-final.jsx        # Färdig lösning
│   │   └── ATM.css              # Styling
│   ├── test/
│   │   └── setup.js             # Testkonfiguration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── TDD-GUIDE.md                 # Komplett guide
├── CLAUDE.md                    # Claude Code dokumentation
└── README.md
```

## 🎓 För lärare

### Rekommenderat upplägg (90-120 min)

1. **Introduktion (15 min)**
   - Förklara TDD-konceptet
   - Visa RED-GREEN-REFACTOR cykeln

2. **Live demo - Steg 1 (15 min)**
   - Kör testerna (visa RED)
   - Implementera minimal kod (visa GREEN)
   - Diskutera refaktorering

3. **Handledning - Steg 2 (30 min)**
   - Låt studenterna implementera själva
   - Cirkulation och hjälp
   - Gemensam genomgång

4. **Paus (10 min)**

5. **Självständigt arbete - Steg 3 (20 min)**
   - Studenterna implementerar med mindre handledning

6. **Avancerat - Steg 4 (30 min)**
   - För snabbare studenter
   - Eller gemensam genomgång

### Tips för undervisning

- Projicera Visual Studio och visa hur fel visas i terminalen
- Betona **minsta möjliga kod** - ingen överkonstruktion
- Låt studenterna se testerna bli gröna (det är motiverande!)
- Diskutera varför refaktorering är säkrare med tester
- Uppmuntra pair programming

## 🛠️ Teknisk stack

- **React 18** - UI-bibliotek
- **Vite** - Build tool och dev server
- **Vitest** - Testramverk (snabbare än Jest)
- **React Testing Library** - För att testa komponenter
- **@testing-library/user-event** - Simulera användarinteraktioner

## 📝 TDD-process

Varje steg följer denna process:

1. **RED** - Skriv ett test som misslyckas
   ```bash
   npm test -- --run
   ```

2. **GREEN** - Skriv minsta möjliga kod för att få testet grönt
   - Ingen "fancy" styling
   - Ingen extralogik
   - Bara det som testet kräver

3. **REFACTOR** - Förbättra koden medan testerna skyddar dig
   - Bättre variabelnamn
   - Tydligare struktur
   - Kör testerna ofta!

## 🤔 Vanliga frågor

**F: Varför misslyckas många tester från början?**
S: Det är meningen! Vi börjar med den minsta implementationen (Steg 1) och bygger steg för steg.

**F: Kan jag hoppa direkt till den färdiga lösningen?**
S: Tekniskt ja, men då missar du poängen med TDD. Processen är viktigare än produkten!

**F: Måste jag kopiera koden från steg-filerna?**
S: Nej! Försök implementera själv först. Steg-filerna är referenslösningar.

**F: Vad händer om mina tester inte blir gröna?**
S: Jämför din kod med lösningsfilerna. Felsök med `npm test` i watch-mode.

## 🔗 Resurser

- [TDD-GUIDE.md](TDD-GUIDE.md) - Komplett guide
- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Test-Driven Development (bok av Kent Beck)](https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530)

## 📄 Licens

Detta projekt är skapat för utbildningsändamål och är fritt att använda i undervisning.

## 🙋 Hjälp och support

Om testerna inte fungerar:
1. Kontrollera att alla dependencies är installerade: `npm install`
2. Kör testerna med `npm test -- --run`
3. Jämför din kod med lösningsfilerna (`ATM-steg*.jsx`)

---

**Lycka till med övningen! 🚀**
