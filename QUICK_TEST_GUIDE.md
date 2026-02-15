# Quick Start Testing Guide - ATS Scoring

## 🚀 5-Minute Verification Test

### Step 1: Start the App
```bash
npm run dev
```

### Step 2: Test Empty State
1. Open browser to `http://localhost:5173/preview`
2. **Expected:** See circular progress showing score of 0
3. **Expected:** Red color with "Needs Work" label
4. **Expected:** Long list of improvement suggestions

### Step 3: Add Data Progressively
1. Navigate to `/builder`
2. Add **Name** → Go to `/preview` → Score should be **10**
3. Add **Email** → Refresh → Score should be **20**
4. Add **Summary** (50+ chars) → Refresh → Score should be **30**
5. Add **Experience** with description → Refresh → Score should be **45**
6. Add **Education** → Refresh → Score should be **55**
7. Add **5 Skills** (any category) → Refresh → Score should be **65**
8. Add **Project** → Refresh → Score should be **75** (🟡 Amber "Getting There")
9. Add **Phone** → Refresh → Score should be **80**
10. Add **LinkedIn** → Refresh → Score should be **85**
11. Add **GitHub** → Refresh → Score should be **90**
12. Edit summary to include "built" or "led" → Refresh → Score should be **100** (🟢 Green "Strong Resume")

### Step 4: Verify Visual Changes
- **0-40:** Red circle, "Needs Work"
- **41-70:** Amber circle, "Getting There"
- **71-100:** Green circle, "Strong Resume"

### Step 5: Check Suggestions
- At score 0: Should see ~11 suggestions
- At score 50: Should see ~6 suggestions
- At score 100: Should see 0 suggestions

---

## ✅ Pass Criteria

- [ ] Score starts at 0 for empty resume
- [ ] Score increases correctly with each addition
- [ ] Circle color changes at 41 and 71 points
- [ ] Suggestions list updates automatically
- [ ] Point values shown next to each suggestion
- [ ] Score reaches 100 with all fields filled
- [ ] No console errors

---

## 🐛 Common Issues

### Score doesn't update
- **Fix:** Refresh the `/preview` page after editing
- **Note:** Score updates on page load, not live across tabs

### Score calculation wrong
- **Fix:** Check that skills are in skillCategories arrays, not skills string
- **Fix:** Verify experience has description field filled

### Circle not showing
- **Fix:** Check browser console for errors
- **Fix:** Verify ATSScoreCircle component imported correctly

---

## 🧪 Run Automated Tests

1. Open browser console (F12)
2. Navigate to any page
3. Copy contents of `ats-score-test.js`
4. Paste into console and press Enter
5. **Expected:** "🎉 All tests passed! ATS scoring is working correctly."

---

## 📱 Mobile Test (2 minutes)

1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select "iPhone 12 Pro"
4. Navigate to `/preview`
5. **Expected:** Score circle displays correctly
6. **Expected:** Suggestions list is readable
7. **Expected:** No horizontal scroll

---

## 🎯 Quick Smoke Test

**Total Time:** 3 minutes

```bash
# 1. Start app
npm run dev

# 2. Open browser to /builder
# 3. Click "Load Sample Data" button
# 4. Navigate to /preview
# 5. Verify score shows 100 (green)
# 6. Verify "Strong Resume" label
# 7. Verify no suggestions shown
```

**Expected Result:** Perfect score with sample data

---

## 📊 Score Cheat Sheet

| Field | Points | Total |
|-------|--------|-------|
| Name | +10 | 10 |
| Email | +10 | 20 |
| Summary (50+ chars) | +10 | 30 |
| Experience (with bullets) | +15 | 45 |
| Education | +10 | 55 |
| 5+ Skills | +10 | 65 |
| Project | +10 | 75 |
| Phone | +5 | 80 |
| LinkedIn | +5 | 85 |
| GitHub | +5 | 90 |
| Action Verbs | +10 | 100 |

---

## 🔍 Visual Verification

### Score Display Location
```
/preview page
    ↓
Below export buttons
    ↓
Above template tabs
    ↓
White box with border
    ↓
Circular progress in center
    ↓
Suggestions below (if any)
```

### What You Should See

**At Score 0:**
```
     ⭕ (Red empty circle)
        0
    Needs Work
    ATS Score

─────────────────────

  Improve Your Score

  +10  Add your name
  +10  Add your email address
  +10  Add a professional summary
  ... (more suggestions)
```

**At Score 100:**
```
     ⭕ (Green full circle)
       100
  Strong Resume
    ATS Score

(No suggestions section)
```

---

## ✨ Success!

If all checks pass, you have successfully implemented ATS Resume Scoring!

**Next Steps:**
1. Run full test checklist (`TEST_CHECKLIST.md`)
2. Test on different browsers
3. Deploy to production
4. Celebrate! 🎉
