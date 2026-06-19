# README - SmartEMI Calculator

We have successfully built and verified the modern EMI Calculator web application using Next.js 15, React 19, Tailwind CSS v3, and TypeScript.

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```


### 📂 Directory Structure Created
```
emi-calculator/
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css          # Customized scrollbar, slider styling & animations
│   │   ├── layout.tsx           # Document layout, fonts, and dark-theme flash script
│   │   └── page.tsx             # Main dashboard, copy function, and calculation logic
│   ├── components/
│   │   ├── Header.tsx           # Logo, metadata tagline, and theme switcher button
│   │   ├── InputField.tsx       # Reusable numeric inputs linked to HTML5 range sliders
│   │   ├── ResultCard.tsx       # Polished individual metric boxes with SVG icons
│   │   ├── DonutChart.tsx       # Pure SVG donut chart for visual Principal vs Interest share
│   │   ├── AmortizationSchedule.tsx # Expandable, precise yearly payment table
│   │   └── Footer.tsx           # Developer info and "Built for Digital Heroes" button
│   └── context/
│       └── ThemeContext.tsx     # Theme switcher React context & localStorage hook
├── tailwind.config.ts           # Configured for class-based dark mode and custom colors
├── postcss.config.mjs           # Enabled Tailwind v3 and autoprefixer plugins
└── package.json                 # Dependency version locks
```

---

## 🧪 Verification & Test Results

### 1. Build Verification
- Running `npm run build` completed successfully without any compilation, type-checking, or linting errors.
- The build outputs static pages optimized with Turbopack for production speed.

### 2. Math & Calculation Checks
We validated the calculator inputs and formulas against standard bank benchmarks:

| Test Case | Loan Amount | Interest Rate | Tenure | Monthly EMI (Calculated) | Total Interest | Total Repayment |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Standard** | $100,000 | 5% p.a. | 10 Years | **$1,060.66** | **$27,278.62** | **$127,278.62** |
| **Long-Term** | $250,000 | 7.5% p.a. | 30 Years | **$1,748.04** | **$379,292.93** | **$629,292.93** |
| **Short-Term** | $50,000 | 12% p.a. | 2 Years | **$2,353.67** | **$6,488.13** | **$56,488.13** |

*All calculation checks pass with precision to 2 decimal places.*

### 3. Validations & User Feedback
- Fields cannot be empty. If cleared, an inline validation error is shown immediately.
- Negative values trigger a validation block preventing payment calculation.
- Sliders and numeric boxes are synchronized in real-time.

---

## 🚀 Running Locally

To run the EMI Calculator locally, follow these commands in your shell:

1. Navigate to the project directory:
   ```bash
   cd D:\emi-calculator (any folder where you store downloaded code)
   ```
2. Start the Turbopack development server:
   ```bash
   npm run dev
   ```
3. Open your browser to [http://localhost:3000](http://localhost:3000) to view the application.

