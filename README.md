# Candidate Review Dashboard

A modern recruiter dashboard built using React that helps efficiently evaluate, compare, and shortlist candidates based on multiple evaluation criteria.

---

## Live Demo: https://candidate-dash.netlify.app

## Demo Video Link: https://drive.google.com/file/d/1zAuq2eQYRt7U5ghR9KgYVWmKQK56M-Oe/view?usp=sharing

---

## Objective

This project simulates a real-world internal hiring tool used by recruiters to:

- Review candidate performance
- Evaluate assignments and communication
- Automatically prioritize candidates
- Compare candidates side-by-side
- Make faster hiring decisions

---

## Features

### Candidate List

- Displays 50+ candidates
- Card-based responsive layout
- Shows:
  - Name
  - College
  - Assignment Score
  - Video Score
  - ATS Score
  - Priority

---

### Search, Filter & Sort

- Search candidates by name and college
- Filter by:
  - Assignment score
  - Video score
  - ATS score

- Sort by:
  - Priority
  - Assignment score

---

### Priority Engine (Core Logic)

Priority is calculated using weighted scoring:

- Assignment → 30%
- Video → 25%
- ATS → 20%
- GitHub → 15%
- Communication → 10%

**Priority Levels:**

- P0 → Interview immediately
- P1 → Strong shortlist
- P2 → Review later
- P3 → Reject

- Priority updates dynamically when scores change.

---

### Candidate Detail Panel

- Opens on card click (modal view)
- Displays all scores:
  - Assignment
  - Video
  - ATS
  - GitHub
  - Communication

---

### Evaluation Panel

- Interactive sliders to update scores
- Real-time state updates
- Live recalculation of priority

---

### Dashboard Summary

Displays:

- Total candidates
- Reviewed candidates
- Shortlisted candidates
- Pending candidates

---

### Comparison Mode

- Compare up to 3 candidates
- Side-by-side score comparison
- Helps in faster decision making

---

### UI/UX

- Minimal and professional design
- Subtle glassmorphism effect
- Fully responsive layout
- Smooth transitions and interactions

---

## Tech Stack

- React (Functional Components + Hooks)
- Tailwind CSS
- JavaScript (ES6+)

---

## Component Structure

```
src/
 ├── components/
 │   ├── CandidateList.jsx
 │   ├── CandidateModal.jsx
 │   ├── FilterBar.jsx
 │   ├── Summary.jsx
 │   ├── ComparisonPanel.jsx
 │   └── CalculatePriority.js
 │
 ├── data/
 │   └── candidates.js
 │
 └── App.js
```

---

## State Management Strategy

- Global state managed in `App.js`
- Key states:
  - candidate data
  - selected candidate
  - filters & sorting
  - comparison list
  - reviewed candidates

State is lifted to ensure consistent updates across components.

---

## Data Flow

- Candidate data stored centrally
- Passed down via props
- Updated using setter functions

---

## Key Design Decisions

- Used **card layout** for better readability over tables
- Implemented **derived state** instead of duplicating data
- Prioritized **real-time updates** for better UX
- Kept UI **minimal**

---

## How to Run

```bash
npm install
npm npm run dev
```

---

##  Final Note

This project focuses on **clarity, usability, and real-world product thinking** rather than just UI design.

It demonstrates:

- Component-based architecture
- State management
- Business logic implementation
- User-centric design
