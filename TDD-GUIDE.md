# TDD Guide - Bankomat Demo

En steg-för-steg guide för att lära sig Test-Driven Development med React.

## Vad är TDD?

Test-Driven Development (TDD) är en utvecklingsmetodik där du:
1. **Skriver testet FÖRST** (innan koden)
2. **Ser testet misslyckas** (RED)
3. **Skriver minsta möjliga kod** för att få testet att bli grönt (GREEN)
4. **Refaktorerar** koden medan testerna skyddar funktionaliteten (REFACTOR)

## Fördelar med TDD

- ✅ Säkerställer att koden är testbar från start
- ✅ Fungerar som dokumentation för hur koden ska användas
- ✅ Minskar risken för buggar
- ✅ Gör det säkrare att refaktorera
- ✅ Hjälper dig fokusera på vad som faktiskt behövs

## Projektkonfiguration

Detta projekt använder:
- **React** - UI-bibliotek
- **Vitest** - Testramverk (snabbare än Jest)
- **React Testing Library** - För att testa React-komponenter

## Komma igång

### Installation
```bash
npm install
```

### Kör tester
```bash
# Kör alla tester en gång
npm test -- --run

# Kör tester i watch-mode (automatisk uppdatering)
npm test

# Kör tester med UI
npm run test:ui
```

### Kör applikationen
```bash
npm run dev
```

## Övningsupplägg

Vi bygger en **bankomat** i 4 steg. Varje steg följer TDD-cykeln:

### STEG 1: Visa saldo ✅

**Testet finns i:** `src/components/ATM.test.jsx` (rad 11-15)

**Målsättning:** Visa initialt saldo på 1000 kr

**TDD-process:**
1. **RED**: Testet finns redan - kör `npm test -- --run`
2. **GREEN**: Minimal implementationen finns i `src/components/ATM.jsx`
3. **Resultat**: 1 test passar! ✅

---

### STEG 2: Ta ut pengar

**Tester finns i:** `src/components/ATM.test.jsx` (rad 21-61)

**Målsättning:**
- Ta ut pengar och uppdatera saldot
- Validera att användaren inte kan ta ut mer än saldot
- Validera att beloppet är positivt

**TDD-process:**

#### 2.1 RED - Se testet misslyckas

Kör: `npm test -- --run`

Du kommer se fel som:
```
Unable to find an element with the placeholder text of: /belopp/i
```

Detta visar att vår komponent saknar input-fält och knappar.

#### 2.2 GREEN - Minsta möjliga kod

Öppna `src/components/ATM-steg2.jsx` för att se implementationen.

Kopiera koden till `src/components/ATM.jsx`:
```bash
# I terminalen (eller kopiera manuellt):
cp src/components/ATM-steg2.jsx src/components/ATM.jsx
```

**Viktiga principer:**
- Skriv ENDAST kod som behövs för att få testerna gröna
- Ingen "fancy" styling ännu
- Ingen extralogik som inte testas

Kör testerna igen: `npm test -- --run`

Testerna för Steg 2 ska nu vara gröna! ✅

#### 2.3 REFACTOR - Förbättra koden

Öppna `src/components/ATM-steg2-refactored.jsx` för att se förbättrad kod.

**Förbättringar:**
- Klarare variabelnamn
- Bättre felmeddelanden
- Enklare att läsa och underhålla

**Viktigt:** Testerna skyddar dig! Kör testerna efter varje ändring.

---

### STEG 3: Sätt in pengar

**Test finns i:** `src/components/ATM.test.jsx` (rad 67-78)

**Målsättning:** Kunna sätta in pengar på kontot

**TDD-process:**

#### 3.1 RED
Kör testerna - insättnings-testet kommer misslyckas eftersom knappen saknas.

#### 3.2 GREEN
Se implementationen i `src/components/ATM-steg3.jsx`

Kopiera till `src/components/ATM.jsx` och kör testerna.

#### 3.3 REFACTOR
Notera hur vi kan återanvända validering för både uttag och insättning.

---

### STEG 4: Transaktionshistorik

**Test finns i:** `src/components/ATM.test.jsx` (rad 84-106)

**Målsättning:** Visa historik över alla transaktioner

**TDD-process:**

#### 4.1 RED
Testet förväntar sig text som "Uttag: 200 kr" och "Insättning: 300 kr"

#### 4.2 GREEN
Se implementationen i `src/components/ATM-steg4.jsx`

**Nytt koncept:** Vi använder en array för att lagra transaktioner.

#### 4.3 REFACTOR
Se den slutliga, rena versionen i `src/components/ATM-final.jsx`

**Förbättringar:**
- Styling för bättre UX
- Tydligare struktur
- Renare kod

---

## Genomföra övningen i klassrummet

### För läraren

**Tid:** Ca 90-120 minuter

**Upplägg:**
1. **Introduktion (15 min)**: Förklara TDD-konceptet
2. **Steg 1 (15 min)**: Visa RED-GREEN-REFACTOR med första testet
3. **Steg 2 (30 min)**: Låt studenterna implementera uttag
4. **Paus (10 min)**
5. **Steg 3 (20 min)**: Studenterna implementerar insättning
6. **Steg 4 (30 min)**: Transaktionshistorik (valfritt för snabbare studenter)

**Tips:**
- Projicera Visual Studio med testerna
- Visa tydligt hur fel visas i terminalen (RED)
- Betona "minsta möjliga kod" - ingen överkonstruktion
- Låt studenterna se testerna bli gröna (det är tillfredsställande!)
- Diskutera varför refaktorering är säker med tester

### För studenten

**Arbetsflöde:**
1. Läs testet och förstå vad det förväntar sig
2. Kör `npm test` och se det misslyckas (RED)
3. Skriv minsta möjliga kod för att få testet grönt
4. Kör `npm test` igen - ska vara grönt! (GREEN)
5. Förbättra koden utan att ändra beteendet (REFACTOR)
6. Kör testerna igen för att bekräfta att allt fungerar

**Utmaning:** Försök implementera varje steg själv innan du tittar på lösningen!

---

## Vanliga frågor

**F: Varför skriver vi testet först?**
S: Det tvingar oss att tänka på hur koden ska användas innan vi skriver den. Det säkerställer också att koden är testbar.

**F: Vad är "minsta möjliga kod"?**
S: Precis tillräckligt för att få testet grönt. Inget mer, inget mindre. Vi kan alltid förbättra senare (refaktorering).

**F: Kan jag lägga till funktioner som inte testas?**
S: I TDD skriver vi inte kod utan att först ha ett test för det. Om funktionen behövs, skriv ett test först!

**F: Måste all kod vara testad?**
S: I produktionsmiljöer strävar vi efter hög testtäckning, speciellt för affärskritisk logik. Styling och enkla UI-komponenter behöver inte alltid tester.

---

## Nästa steg

Efter denna övning kan du:
- ✅ Förstå TDD-cykeln: RED → GREEN → REFACTOR
- ✅ Skriva enkla React-komponenter med tester
- ✅ Använda React Testing Library
- ✅ Se värdet av tester vid refaktorering

**Fortsätt lära dig:**
- Testa mer komplexa komponenter
- Mocka API-anrop
- Testa hooks
- Integration testing
- End-to-end testing (Cypress, Playwright)

---

## Resurser

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Kent C. Dodds - Testing JavaScript](https://testingjavascript.com/)
- [Test-Driven Development (bok av Kent Beck)](https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530)
