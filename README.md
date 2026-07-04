# 🧠 Mind Tricks — The Mentalist's Hub

A React + TypeScript application exploring the world of mentalism, psychology, NLP, memory techniques, and cognitive science. Built as a comprehensive reference platform for mind trick enthusiasts, students, and performers.

---

## 🔍 What This App Does

Mind Tricks is a full-featured knowledge hub with five core sections:

- **Tricks** — 17 researched techniques across Cold Reading, Psychology, NLP, Memory, Body Language, Mentalism, and Card Tricks
- **Legends** — Profiles of iconic figures: James Randi, Derren Brown, Harry Houdini, Paul Ekman, Tony Robbins
- **Experiences** — Real documented stories and case studies (e.g. Randi exposing Peter Popoff in 1986)
- **Resources** — Curated books, videos, articles, courses, and websites
- **Tools** — 35+ integrated AI-powered tools for thinking, analysis, data science, health, creativity, and more

---

## 📁 Project Structure

```
src/
├── sections/               # Page sections rendered in App.tsx
│   ├── Hero.tsx
│   ├── TricksSection.tsx
│   ├── LegendsSection.tsx
│   ├── ExperiencesSection.tsx
│   └── ResourcesSection.tsx
│
├── components/             # Reusable UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Sidebar.tsx
│   ├── ToolGrid.tsx
│   ├── ToolLauncher.tsx
│   ├── DashboardStats.tsx
│   ├── DataManager.tsx
│   ├── InterconnectPanel.tsx
│   ├── SettingsManager.tsx
│   ├── WorkflowBuilder.tsx
│   └── ui/                 # 53 shadcn/ui components
│
├── data/
│   ├── mindTricks.ts       # Core data: tricks, legends, experiences, resources
│   └── tools.ts            # Tool registry + categories + predefined workflows
│
├── lib/
│   ├── interconnect.ts     # Tool interconnection logic
│   └── utils.ts            # Shared utilities (cn, etc.)
│
├── hooks/
│   └── use-mobile.ts       # Responsive/mobile detection hook
│
├── types/
│   └── tools.ts            # TypeScript interfaces for Tool, Workflow, ToolCategory
│
├── App.tsx                 # Root component
├── App.css                 # App-level styles
├── index.css               # Global styles
└── main.tsx                # Vite entry point
```

---

## 🗃️ Data Overview (`src/data/`)

### `mindTricks.ts`

Contains all the core knowledge data with 4 exported datasets:

| Export | Type | Count | Description |
|---|---|---|---|
| `mindTricks` | `MindTrick[]` | 17 | Techniques with steps, tips, examples, history |
| `legends` | `LegendProfile[]` | 5 | Full profiles with achievements, quotes, resources |
| `realExperiences` | `RealExperience[]` | Multiple | Documented real-world stories with lessons |
| `resources` | `Resource[]` | Multiple | Books, videos, articles, courses, websites |

**Trick Categories:**
`cold-reading` · `psychology` · `mentalism` · `memory` · `nlp` · `body-language` · `card-tricks`

**Difficulty Levels:**
`beginner` · `intermediate` · `advanced`

### `tools.ts`

Registry of 35+ external AI tools with 5 exported helpers:

| Export | Description |
|---|---|
| `tools` | Full tool array |
| `categories` | 9 tool categories with icons and colors |
| `predefinedWorkflows` | 5 ready-made tool workflows |
| `getToolsByCategory(cat)` | Filter tools by category |
| `getToolById(id)` | Find a specific tool |

**Tool Categories:**
`Thinking` · `Data` · `Analysis` · `Health` · `AI` · `Development` · `Productivity` · `Research` · `Creative`

**Predefined Workflows:**
- Analysis → Decision → Action
- Data → Insights → Report
- Problem → Creative → Solution
- Research → Knowledge → Application
- Health Tracking → Analysis → Optimization

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

Dev server runs at **http://localhost:5173**

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite v7 |
| Styling | Tailwind CSS v3.4 |
| UI Components | shadcn/ui (53 components) |
| Icons | Lucide React |
| Notifications | Sonner |
| Node | v20+ |

---

## 🧩 Key Interfaces (`src/types/tools.ts`)

```ts
interface MindTrick {
  id, title, category, difficulty,
  description, steps, tips,
  examples?, history?
}

interface LegendProfile {
  id, name, years, title, bio,
  achievements, famousTricks, quotes, resources
}

interface Tool {
  id, name, description, category,
  icon, color, features, externalUrl,
  isNew?, isAdvanced?
}

interface Workflow {
  id, name, description,
  steps: WorkflowStep[],
  createdAt: number
}
```

---

## 📖 Notable Content

- **Barnum Statements** — The Forer Effect, psychology of cold reading (P.T. Barnum, 1949 Forer study)
- **Memory Palace** — Method of Loci dating back to 500 BCE, used by Cicero and memory champions
- **NLP Anchoring** — Bandler & Grinder's classical conditioning technique
- **Micro-Expressions** — Paul Ekman's 7 universal emotions, FACS system
- **Pattern Interrupt** — Milton Erickson & Derren Brown's confusion technique
- **The Major System** — 17th century phonetic number-memory system

---

## 🔗 Repository

[github.com/akashkailashiyabusiness-afk/mind-t](https://github.com/akashkailashiyabusiness-afk/mind-t)
