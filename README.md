# SurveyStudio — Simplified Survey Campaign Builder

A live, interactive **Survey Campaign Builder** built with React and Vite. Configure survey structure, questions, conditional logic, media, and granular styling across 10 sections while watching a **Live Mobile Preview** update instantaneously.

---

## Features Implemented

### 1. Content Configuration
- **Introduction Page**: Configure the total number of survey pages/questions (1–30) with stepper controls; dynamically creates or removes question pages.
- **Question Page**:
  - Editable Question Title and Question Description (Subtitle).
  - Dynamic Answer Options (minimum 2 required, unlimited additions, delete option, drag-and-drop & arrow reordering).
  - Additional Comments toggle that shows/hides a styled comment box in the preview.
  - Conditional Logic builder (redirect based on selected option to any Question page or the Thank You page, automatically synced when options are edited).
  - Configurable Submit / Next button text.
- **Thank You Page**:
  - Enable/disable toggle with quick preview screen switcher.
  - Media upload supporting **PNG, JPG, JPEG, GIF, WEBP, and Lottie (`.json`)** with live Lottie animation playback.
  - Configurable Thank You Title, Description, CTA Button Text, and Redirect Action (URL with validation, Close/Reset, or None).

### 2. Styling Configuration (Sections A–J)
- **Appearance**: Background color, 4-corner border radius, display delay simulation (seconds), backdrop color & opacity.
- **Question Title & Subtitle Styling**: Color, font family, font size, font weight, font style (Bold, Italic, Underline), alignment, and 4-side margins.
- **Option List Style**: 4 distinct layouts (**Radio Style**, **Checkbox Style** with multi-select, **Filled Option**, **Alternative 2-Column Grid Layout**), option height, bullet spacing, option spacing, and 4-corner radius.
- **Selected & Unselected Option Styling**: Border color, text color, background color, border width, font, size, weight, style, and alignment.
- **Additional Comment Styling**: Border, text, background, border width, font, size, weight, style, and alignment.
- **CTA Button Styling**: Full-width toggle, colors (border, text, background), font, size, style, height, width, border width, 4-corner radius, alignment, and 4-side margins.
- **Cross Button Styling**: Enable/disable toggle, 4 predefined styles (Minimal, Circle, Square, Outline), custom icon upload, colors (cross, fill, stroke), size, and margins.
- **Thank You Page Styling**: Title & Subtitle typography, Image/Lottie width, height, margins, and Thank You CTA Button styling.

### 3. Live Mobile Preview & Persistence
- Instant zero-latency updates without save/refresh.
- Automatic `localStorage` persistence with a **Reset** action.
- **Publish / Export Modal** to inspect, copy, or download the full campaign configuration as JSON.

---

## Tech Stack

- **Frontend**: React 19, JavaScript (ES Modules), CSS3
- **Build Tool**: Vite 8
- **Animations & Icons**: `lottie-react`, `lucide-react`
- **Linting**: ESLint

---

## Folder Structure

```text
appversal-survey/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── ContentEditor.jsx     # Introduction, Question, Logic, & Thank You forms
│   │   ├── ExportModal.jsx       # Publish / Export JSON campaign modal
│   │   ├── MobilePreview.jsx     # Live interactive mobile survey preview
│   │   ├── StyleControls.jsx     # Reusable typography, color, margin, & toggle controls
│   │   └── StylingEditor.jsx     # 10-section accordion styling panel (A–J)
│   ├── App.css                   # Application & preview styles
│   ├── App.jsx                   # Root state, localStorage persistence, & navigation
│   ├── defaultConfig.js          # Default state factories, validation, & storage helpers
│   ├── index.css                 # Theme tokens & base reset
│   └── main.jsx                  # React entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## Setup Instructions

```bash
# 1. Navigate to the project directory
cd appversal-survey

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build

# 5. Run linter
npm run lint
```

---

## Deployment Link

- **Live Demo URL**: _Add your Vercel / Netlify / Render / Firebase Hosting URL after deploying `dist/` (build command: `npm run build`, output directory: `dist`)._
