# 📈 Next.js Benford's Law Analyzer & Dashboard

A premium, highly interactive dashboard for analyzing datasets against **Benford's Law** (the First-Digit Law). Rebuilt from the ground up as a type-safe **Next.js App Router** web application using **TypeScript** and **React Hooks**!

Features custom dark-mode, glassmorphism, responsive grids, hardware-accelerated dual-bar SVG/HTML charts, uploader parsers, and statistical conformity metrics.

---

## ✨ Key Features

- **Decoupled Architecture**: Clean folder separation between React layout modules, reactive components, and statistical engines.
- **Type Safety**: Strictly typed interfaces and type definitions implemented across all mathematical pipelines and data models.
- **Performant State Management**: Leverages React's standard `useState` hook for data parameters and custom `useMemo` hooks for heavy statistical analysis, avoiding unnecessary recalculations.
- **Interactive Dataset Presets**: Toggle between high-fidelity Benford logarithmic generators ($10^y$) and standard uniform distributions across a size range of 100 to 5,000 values.
- **Robust Numeric Extractor**: Drag and drop CSV, TXT, or JSON files. Custom regex extracts every numeric sequence from any unstructured string or pasted text block instantly.
- **Comparative Dual-Bar Chart**: Dynamic columns showing Expected vs. Observed counts with CSS transitions and descriptive hover tooltips.
- **Forensic Accounting KPIs**:
  - **Conformity Score**: An animated circular progress indicator mapped using *Average Absolute Deviation (AAD)*.
  - **Chi-Square Goodness-of-Fit Test**: Evaluates whether observed deviations are statistically consistent with Benford's Law under a $0.05$ alpha threshold.

---

## 📂 Project Architecture

```
Benfords-Law/
├── next.config.ts        # Next.js configurations
├── tsconfig.json         # TypeScript configuration
├── package.json          # Node dependencies and scripts
├── public/               # Static assets
└── src/
    └── app/
        ├── layout.tsx    # Root Next.js shell & HTML metadata
        ├── page.tsx      # Main reactive dashboard controller
        ├── globals.css   # Custom CSS typography, dark-mode gradients, and visual transitions
        ├── core/
        │   ├── benford.ts   # Logarithmic core formulas, Chi-Square, AAD, and scoring
        │   └── generator.ts # High-fidelity test data generators
        └── components/
            ├── Chart.tsx    # Responsive comparison bar chart component
            ├── Table.tsx    # Statistical detailed analytics grid
            └── Uploader.tsx # File drag-and-drop & text area parser
```

---

## 🧮 Mathematical Engine

### First-Digit Probability
$$P(d) = \log_{10}\left(1 + \frac{1}{d}\right) \quad \text{for } d \in \{1, \dots, 9\}$$

### 1. Average Absolute Deviation (AAD)
Used to rank conformance (Excellent, Good, Marginal, Non-conforming) based on deviations from theoretical expectations:
$$AAD = \frac{1}{9} \sum_{d=1}^{9} |P_{\text{observed}}(d) - P_{\text{expected}}(d)|$$

### 2. Chi-Square Goodness-of-Fit Test
$$\chi^2 = \sum_{d=1}^9 \frac{(O_d - E_d)^2}{E_d}$$
A calculated $\chi^2$ value below **15.51** (8 degrees of freedom at $\alpha = 0.05$) signifies that observed deviations are statistically negligible.

---

## 🚀 Getting Started

To run the Next.js development server locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the premium dashboard.

### 3. Production Build
To build and check structural integrity:
```bash
npm run build
```

---

## ⚡ Deployment

### Deploying to Vercel
This project is pre-configured for one-click deployment on the **Vercel Platform**:
1. Push your changes to your Git repository (GitHub/GitLab/Bitbucket).
2. Connect the repository to Vercel.
3. Vercel automatically detects Next.js, installs dependencies, runs the production build, and serves the app globally with serverless optimization.

---

##### Made with love by [Ismailium](https://twitter.com/boularbahsmail)
