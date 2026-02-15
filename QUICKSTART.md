# Quick Start Guide

## Installation
```bash
npm install
```

## Run Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## How It Works

### Step Gating System
- Start at `/rb/01-problem`
- Upload artifact to unlock next step
- Cannot skip steps
- Progress saved in browser localStorage

### Build Panel
1. **Copy This Into Lovable** - Textarea with artifact content
2. **Copy Button** - Copies content to clipboard
3. **Build in Lovable** - Instructions to build
4. **Upload Proof** - Upload screenshot/file to unlock next step

### Proof Page (`/rb/proof`)
- Shows 8-step completion status
- Input fields for:
  - Lovable Link
  - GitHub Link
  - Deploy Link
- **Copy Final Submission** button (enabled when all steps complete + all links filled)

## State Management
All data persists in browser using Zustand + localStorage:
- Artifacts: `rb_step_1_artifact`, `rb_step_2_artifact`, etc.
- Links: `lovableLink`, `githubLink`, `deployLink`

## Clear Progress
Open browser console and run:
```javascript
localStorage.removeItem('resume-builder-storage')
```
Then refresh the page.
