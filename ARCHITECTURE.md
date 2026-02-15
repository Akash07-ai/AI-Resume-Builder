# System Architecture

## Route Structure
```
/rb/01-problem      → Step 1: Problem Definition
/rb/02-market       → Step 2: Market Research
/rb/03-architecture → Step 3: Architecture Design
/rb/04-hld          → Step 4: High-Level Design
/rb/05-lld          → Step 5: Low-Level Design
/rb/06-build        → Step 6: Build Phase
/rb/07-test         → Step 7: Testing Phase
/rb/08-ship         → Step 8: Deployment
/rb/proof           → Proof Page (Final Submission)
```

## Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│  Top Bar                                                     │
│  [AI Resume Builder]  [Project 3 - Step X of 8]  [Status]  │
└─────────────────────────────────────────────────────────────┘
┌──────────────────────────────┬──────────────────────────────┐
│                              │                              │
│  Main Workspace (70%)        │  Build Panel (30%)          │
│                              │                              │
│  - Context Header            │  - Copy This Into Lovable   │
│  - Step Content              │  - Copy Button              │
│  - Next Button               │  - Build in Lovable         │
│                              │  - Upload Proof             │
│                              │                              │
└──────────────────────────────┴──────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│  Proof Footer (optional)                                     │
└─────────────────────────────────────────────────────────────┘
```

## Gating Logic
```
Step 1: Always accessible
Step 2: Requires Step 1 artifact
Step 3: Requires Step 2 artifact
Step 4: Requires Step 3 artifact
Step 5: Requires Step 4 artifact
Step 6: Requires Step 5 artifact
Step 7: Requires Step 6 artifact
Step 8: Requires Step 7 artifact
Proof:  Accessible anytime (but submission requires all 8 artifacts)
```

## State Flow
```
User uploads artifact
    ↓
Store saves to: rb_step_X_artifact
    ↓
Next button enables
    ↓
User navigates to next step
    ↓
canAccessStep(X) checks previous artifact
    ↓
If missing → redirect to Step 1
If present → allow access
```

## Proof Page Logic
```
All 8 steps complete?
    ↓ YES
All links filled?
    ↓ YES
Enable "Copy Final Submission"
    ↓
Copy formatted submission to clipboard
```
