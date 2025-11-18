# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a TDD (Test-Driven Development) demo project using React, designed as an educational exercise for vocational college students. The project teaches TDD principles by building a simple ATM (bankomat) application through 4 progressive steps.

## Development Commands

### Installation
```bash
npm install
```

### Run the application
```bash
npm run dev
# Opens at http://localhost:5173
```

### Testing
```bash
# Run all tests once (for CI or checking test status)
npm test -- --run

# Run tests in watch mode (auto-rerun on changes)
npm test

# Run tests with UI
npm run test:ui

# Run specific test file
npm test -- src/components/ATM.test.jsx
```

### Build
```bash
npm run build
npm run preview  # Preview production build
```

## Architecture

### Tech Stack
- **React 18** - UI library
- **Vite** - Build tool and dev server (fast HMR)
- **Vitest** - Testing framework (configured in vite.config.js)
- **React Testing Library** - Component testing utilities
- **@testing-library/user-event** - User interaction simulation

### Project Structure

The project follows a pedagogical structure where each step builds upon the previous one:

```
src/
├── components/
│   ├── ATM.jsx                    # Current implementation (starts at Step 1)
│   ├── ATM.test.jsx               # All tests (written first - TDD approach)
│   ├── ATM-steg2.jsx              # Solution for Step 2 (withdraw money)
│   ├── ATM-steg2-refactored.jsx   # Refactored Step 2
│   ├── ATM-steg3.jsx              # Solution for Step 3 (deposit money)
│   ├── ATM-steg4.jsx              # Solution for Step 4 (transaction history)
│   ├── ATM-final.jsx              # Complete polished solution
│   └── ATM.css                    # Styles for final version
├── test/
│   └── setup.js                   # Vitest test setup
├── App.jsx                        # Root component
└── main.jsx                       # Application entry point
```

### Component Architecture

**ATM Component State:**
- `balance` - Current account balance (starts at 1000)
- `amount` - Input value for transaction amount
- `error` - Error message display
- `transactions` - Array of transaction history (Step 4)

**Key Functions:**
- `handleWithdraw()` - Process withdrawal with validation
- `handleDeposit()` - Process deposit with validation
- `validateAmount()` - Shared validation logic (in refactored versions)
- `performTransaction()` - Shared transaction logic (in final version)

### TDD Workflow

This project demonstrates the RED-GREEN-REFACTOR cycle:

1. **RED**: Tests are written first in `ATM.test.jsx` (all tests exist from the start)
2. **GREEN**: Implement minimal code to make tests pass
3. **REFACTOR**: Clean up code while tests ensure functionality remains intact

### Testing Strategy

Tests are organized by feature step in `src/components/ATM.test.jsx`:

- **Step 1**: Display initial balance
- **Step 2**: Withdraw money with validation (3 tests)
- **Step 3**: Deposit money (1 test)
- **Step 4**: Transaction history (1 test)

All tests use React Testing Library patterns:
- `render()` to mount components
- `screen.getByText()`, `screen.getByRole()`, `screen.getByPlaceholderText()` for queries
- `userEvent` for realistic user interactions
- `expect().toBeInTheDocument()` for assertions

### File Purpose

**All branches have a clean structure:**
- **`master`** - Minimal starting point (Steg 1)
  - `ATM.jsx` - Minimal implementation (only displays balance)
  - `ATM.test.jsx` - Complete test suite (all tests, most are RED)

- **`steg-1` through `steg-4`** - Progressive implementations
  - `ATM.jsx` - Implementation for that specific step
  - `ATM.test.jsx` - Complete test suite (more tests become GREEN)

- **`steg-final`** - Polished final solution
  - `ATM.jsx` - Polished implementation with best practices
  - `ATM.test.jsx` - Complete test suite (all tests GREEN)
  - `ATM.css` - Styling (only in this branch)

**No duplicate reference files** - each branch is self-contained and clean.

**Documentation (in all branches):**
- **TDD-GUIDE.md** - Complete pedagogical guide in Swedish
- **README.md** - Project documentation and quick start
- **BRANCH-GUIDE.md** - Guide for using git branches in classroom
- **LARARE-INSTRUKTIONER.md** - Teacher instructions
- **README-BRANCHES.md** - Quick reference for branches

## Important Implementation Notes

### When modifying ATM.jsx

1. Always run tests after changes: `npm test -- --run`
2. The component must maintain these test-required elements:
   - Text matching `/saldo: \d+ kr/i` for balance display
   - Input with placeholder matching `/belopp/i`
   - Button with role and name matching `/ta ut/i` (withdraw)
   - Button with role and name matching `/sätt in/i` (deposit) - from Step 3
   - Error messages matching `/otillräckligt saldo/i` and `/ogiltigt belopp/i`
   - Transaction text matching `/uttag: \d+ kr/i` and `/insättning: \d+ kr/i` - from Step 4

### Test File Structure

The test file uses Vitest's `describe` and `it` blocks:
- Each step has its own `describe` block
- Tests are isolated and can run independently
- Tests use `async/await` with `userEvent` for user interactions

### Pedagogical Purpose

This is an educational project. When helping with this codebase:
- Emphasize TDD principles (write tests first)
- Encourage minimal implementations (YAGNI - You Aren't Gonna Need It)
- Show the value of refactoring with test safety
- Don't skip steps - the learning is in the process
