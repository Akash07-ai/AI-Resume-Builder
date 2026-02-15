# AI Resume Builder

## Overview
Premium web application for building professional resumes with live preview.

## Features
- ✅ Clean, minimal design (black & white)
- ✅ Two-column builder with live preview
- ✅ Multiple sections: Personal Info, Summary, Education, Experience, Projects, Skills, Links
- ✅ Add/remove multiple entries for Education, Experience, Projects
- ✅ Load sample data functionality
- ✅ Premium typography and layout
- ✅ Persistent state (localStorage)
- ✅ ATS Resume Scoring (0-100 with live updates)
- ✅ Template system (Classic, Modern, Minimal)
- ✅ Color customization (5 themes)
- ✅ Export to PDF / Copy as text
- ✅ Skills categorization (Technical, Soft, Tools)
- ✅ Project showcase with tech stack tags

## Routes
- `/` - Home page with CTA
- `/builder` - Resume builder with live preview
- `/preview` - Clean resume preview
- `/proof` - Proof page placeholder
- `/rb/*` - Build track system (8 steps + proof)
- `/rb/proof` - Final proof and submission page

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## ATS Scoring System

Deterministic scoring algorithm (0-100 points):

- **+10** Name provided
- **+10** Email provided
- **+10** Summary > 50 characters
- **+15** At least 1 experience entry with bullets
- **+10** At least 1 education entry
- **+10** At least 5 skills added
- **+10** At least 1 project added
- **+5** Phone provided
- **+5** LinkedIn provided
- **+5** GitHub provided
- **+10** Summary contains action verbs (built, led, designed, improved, etc.)

**Score Ranges:**
- 0-40: 🔴 Needs Work
- 41-70: 🟡 Getting There
- 71-100: 🟢 Strong Resume

Score updates live as you edit and displays improvement suggestions.

## Usage
1. Visit home page
2. Click "Start Building"
3. Fill in resume sections
4. Use "Load Sample Data" to see example
5. View live preview on right panel
6. Navigate to Preview for clean layout

## Tech Stack
- React 18
- React Router 6
- Zustand (state management)
- Vite (build tool)

## Proof + Submission System

**Shipped Status Requirements:**
- All 8 build track steps completed
- All 10 test checklist items passed
- All 3 proof links provided (Lovable, GitHub, Deploy)

**Features:**
- Step completion overview
- URL validation for proof links
- Final submission export (copy to clipboard)
- Status badge: "In Progress" → "✓ Shipped"
- Calm confirmation: "Project 3 Shipped Successfully."

**Access:** `/rb/proof`

## Testing

Run automated ATS score tests:
```bash
# Open browser console on /builder or /preview page
# Copy and paste contents of ats-score-test.js
```

Manual testing checklist available in `TEST_CHECKLIST.md`

## Not Yet Implemented
- Form validation
- AI suggestions
