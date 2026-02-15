# AI Resume Builder - Quick Reference

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open: http://localhost:5173

## 📍 Routes

### Main Application
- **/** - Home page with headline and CTA
- **/builder** - Two-column builder with live preview
- **/preview** - Clean resume preview page
- **/proof** - Proof page placeholder

### Build Track System (Legacy)
- **/rb/01-problem** through **/rb/08-ship** - 8-step build process
- **/rb/proof** - Build track proof page

## 🎨 Design System

### Colors
- Background: White (#ffffff)
- Text: Black (#000000)
- Secondary: Gray (#666666)
- Borders: Light gray (#e0e0e0)

### Typography
- Headings: Light weight (300)
- Body: System fonts
- Uppercase sections with letter-spacing

### Layout
- Home: Centered content
- Builder: 50/50 split (form | preview)
- Preview: Centered A4-style layout
- Navigation: Top bar, minimal

## 📝 Features

### Builder Page
**Left Panel (Form):**
- Personal Info (name, email, phone, location)
- Summary (textarea)
- Education (add/remove multiple)
- Experience (add/remove multiple)
- Projects (add/remove multiple)
- Skills (comma-separated)
- Links (GitHub, LinkedIn)
- "Load Sample Data" button

**Right Panel (Live Preview):**
- Real-time resume preview
- Structured layout
- Premium typography

### Preview Page
- Clean, print-ready layout
- Black & white design
- Professional typography
- All sections rendered

### State Management
- Zustand store
- localStorage persistence
- Real-time updates

## 🔧 Key Components

### Navigation
- Top bar with Builder | Preview | Proof
- Active state highlighting
- Clean, minimal design

### Builder
- Two-column responsive layout
- Dynamic form sections
- Add/remove entries
- Live preview sync

### Preview
- A4-style layout
- Section-based rendering
- Premium typography

## 📊 Data Structure

```javascript
resumeData: {
  personal: { name, email, phone, location },
  summary: string,
  education: [{ school, degree, year }],
  experience: [{ company, role, duration, description }],
  projects: [{ name, description, tech }],
  skills: string,
  links: { github, linkedin }
}
```

## ⚡ Quick Actions

### Load Sample Data
Click "Load Sample Data" in builder to populate with example resume

### Clear Data
```javascript
// In browser console:
localStorage.removeItem('resume-builder-storage')
// Refresh page
```

## 🎯 What's Implemented

✅ Home page with CTA
✅ Builder with live preview
✅ Preview page
✅ Proof page placeholder
✅ Navigation
✅ Add/remove entries
✅ Sample data loader
✅ State persistence
✅ Premium design

## ❌ Not Yet Implemented

- ATS scoring
- PDF export
- Form validation
- AI suggestions
- Templates
- Authentication

## 🎨 Style Guidelines

### Spacing
- Sections: 2.5rem margin
- Inputs: 0.75rem padding
- Containers: 3rem padding

### Font Sizes
- H1: 2.5rem (preview), 3.5rem (home)
- H2: 0.9-1rem (uppercase)
- Body: 0.85-0.95rem
- Small: 0.75-0.85rem

### Borders
- Main: 1px solid #e0e0e0
- Header: 2px solid #000
- Inputs: 1px solid #d0d0d0

## 🔄 Workflow

1. Visit home page
2. Click "Start Building"
3. Fill in personal info
4. Add education entries
5. Add experience entries
6. Add projects
7. Enter skills
8. Add links
9. View live preview (right panel)
10. Navigate to Preview for clean view
11. Navigate to Proof (placeholder)

## 💡 Tips

- Use "Load Sample Data" to see example
- All changes save automatically
- Preview updates in real-time
- Navigate between pages freely
- Data persists across sessions
