# AI Resume Builder - Visual Guide

## 🏠 Home Page (/)

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                                                         │
│                                                         │
│              Build a Resume That Gets Read.             │
│                                                         │
│                  [Start Building]                       │
│                                                         │
│                                                         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🔨 Builder Page (/builder)

```
┌─────────────────────────────────────────────────────────┐
│  Builder  |  Preview  |  Proof                          │
├──────────────────────────────┬──────────────────────────┤
│                              │                          │
│  Resume Builder              │  LIVE PREVIEW            │
│  [Load Sample Data]          │                          │
│                              │  John Doe                │
│  PERSONAL INFO               │  john@example.com        │
│  [Name____________]          │  (555) 123-4567          │
│  [Email___________]          │  San Francisco, CA       │
│  [Phone___________]          │  ─────────────────────   │
│  [Location________]          │                          │
│                              │  SUMMARY                 │
│  SUMMARY                     │  Full-stack developer... │
│  [________________]          │                          │
│  [________________]          │  EXPERIENCE              │
│                              │  Senior Developer        │
│  EDUCATION         [+ Add]   │  Tech Corp • 2020-Present│
│  ┌────────────────────────┐  │  Led development...      │
│  │ School: Stanford       │  │                          │
│  │ Degree: BS CS          │  │  PROJECTS                │
│  │ Year: 2018             │  │  AI Resume Builder       │
│  │ [Remove]               │  │  Built resume builder... │
│  └────────────────────────┘  │  React, Node.js          │
│                              │                          │
│  EXPERIENCE        [+ Add]   │  EDUCATION               │
│  ┌────────────────────────┐  │  Stanford University     │
│  │ Company: Tech Corp     │  │  BS Computer Science     │
│  │ Role: Senior Dev       │  │  2018                    │
│  │ Duration: 2020-Present │  │                          │
│  │ Description: Led...    │  │  SKILLS                  │
│  │ [Remove]               │  │  JavaScript, React...    │
│  └────────────────────────┘  │                          │
│                              │  LINKS                   │
│  PROJECTS          [+ Add]   │  github.com/johndoe      │
│  SKILLS                      │  linkedin.com/in/johndoe │
│  LINKS                       │                          │
│                              │                          │
└──────────────────────────────┴──────────────────────────┘
```

## 👁️ Preview Page (/preview)

```
┌─────────────────────────────────────────────────────────┐
│  Builder  |  Preview  |  Proof                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│    ┌───────────────────────────────────────────────┐   │
│    │                                               │   │
│    │  John Doe                                     │   │
│    │  john@example.com • (555) 123-4567           │   │
│    │  San Francisco, CA                            │   │
│    │  ─────────────────────────────────────────    │   │
│    │                                               │   │
│    │  SUMMARY                                      │   │
│    │  Full-stack developer with 5+ years of       │   │
│    │  experience building scalable web apps.      │   │
│    │                                               │   │
│    │  EXPERIENCE                                   │   │
│    │  Senior Developer          2020-Present      │   │
│    │  Tech Corp                                    │   │
│    │  Led development of core platform features   │   │
│    │                                               │   │
│    │  PROJECTS                                     │   │
│    │  AI Resume Builder                            │   │
│    │  Built resume builder with AI suggestions    │   │
│    │  React, Node.js                               │   │
│    │                                               │   │
│    │  EDUCATION                                    │   │
│    │  Stanford University                   2018   │   │
│    │  BS Computer Science                          │   │
│    │                                               │   │
│    │  SKILLS                                       │   │
│    │  JavaScript, React, Node.js, Python, AWS     │   │
│    │                                               │   │
│    │  LINKS                                        │   │
│    │  github.com/johndoe                           │   │
│    │  linkedin.com/in/johndoe                      │   │
│    │                                               │   │
│    └───────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 📋 Proof Page (/proof)

```
┌─────────────────────────────────────────────────────────┐
│  Builder  |  Preview  |  Proof                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│                                                         │
│                                                         │
│                        Proof                            │
│                                                         │
│          Placeholder for artifacts and                  │
│               proof of work.                            │
│                                                         │
│                                                         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🎨 Design System

### Color Palette
```
Background:  #ffffff (white)
Text:        #000000 (black)
Secondary:   #666666 (gray)
Borders:     #e0e0e0 (light gray)
Input BG:    #fafafa (off-white)
```

### Typography Scale
```
Hero (Home):     3.5rem, weight 300
H1 (Preview):    2.5rem, weight 300
H2 (Sections):   0.9-1rem, weight 600, UPPERCASE
Body:            0.85-0.95rem
Small:           0.75-0.85rem
```

### Spacing System
```
Section margin:  2.5rem
Container pad:   3rem
Input padding:   0.75rem
Small gap:       0.5rem
Medium gap:      1rem
Large gap:       2rem
```

## 🔄 User Flow

```
START
  │
  ▼
┌─────────┐
│  Home   │  "Build a Resume That Gets Read."
│    /    │  [Start Building]
└────┬────┘
     │
     ▼
┌─────────┐
│ Builder │  Fill in form sections
│/builder │  • Personal Info
└────┬────┘  • Summary
     │       • Education (add multiple)
     │       • Experience (add multiple)
     │       • Projects (add multiple)
     │       • Skills
     │       • Links
     │
     │  [Load Sample Data] ← Quick populate
     │
     ▼
┌─────────┐
│ Preview │  View clean resume layout
│/preview │  • Premium typography
└────┬────┘  • Black & white
     │       • Print-ready
     │
     ▼
┌─────────┐
│  Proof  │  Placeholder for artifacts
│ /proof  │
└─────────┘
```

## 📊 Data Flow

```
User Input (Form)
      ↓
Zustand Store
      ↓
localStorage (persist)
      ↓
Live Preview (real-time)
      ↓
Preview Page (clean view)
```

## 🎯 Key Interactions

### Add Entry
```
Click [+ Add] → New entry form appears → Fill fields → Auto-saved
```

### Remove Entry
```
Click [Remove] → Entry deleted → Preview updates → Auto-saved
```

### Load Sample
```
Click [Load Sample Data] → All fields populate → Preview updates
```

### Navigation
```
Click nav link → Route changes → Data persists → View updates
```

## 💾 State Structure

```javascript
resumeData: {
  personal: {
    name: "John Doe",
    email: "john@example.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA"
  },
  summary: "Full-stack developer...",
  education: [
    { school: "Stanford", degree: "BS CS", year: "2018" }
  ],
  experience: [
    { 
      company: "Tech Corp",
      role: "Senior Developer",
      duration: "2020-Present",
      description: "Led development..."
    }
  ],
  projects: [
    {
      name: "AI Resume Builder",
      description: "Built resume builder...",
      tech: "React, Node.js"
    }
  ],
  skills: "JavaScript, React, Node.js...",
  links: {
    github: "github.com/johndoe",
    linkedin: "linkedin.com/in/johndoe"
  }
}
```

## ✨ Features Highlight

### Two-Column Layout
- 50% form | 50% preview
- Real-time sync
- Responsive design

### Dynamic Sections
- Add unlimited entries
- Remove any entry
- Instant preview update

### Sample Data
- One-click populate
- Example resume
- All fields filled

### Clean Preview
- Separate route
- Print-ready
- Professional layout

### State Persistence
- Auto-save to localStorage
- Survives page refresh
- No data loss
