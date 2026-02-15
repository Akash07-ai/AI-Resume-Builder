# ✅ Verification Guide - Autosave + ATS Scoring v1

## 🎯 Features Implemented

### 1. Auto-save Data
✅ All form fields save to localStorage under `resume-builder-storage`
✅ Data persists across page refreshes
✅ Form and preview prefill from stored data on load

### 2. Live Preview
✅ Preview panel renders actual content from form
✅ Real-time updates as you type
✅ Clean typography with section headers
✅ Empty sections are hidden (not shown if no data)

### 3. ATS Score v1 (0-100)
✅ Deterministic scoring algorithm
✅ Live score updates while editing
✅ Score meter with visual feedback
✅ Premium, calm design

### 4. Suggestions (max 3)
✅ Context-aware suggestions based on missing criteria
✅ Displayed under score meter
✅ Updates in real-time

---

## 🧪 Verification Steps

### Test 1: Auto-save Persistence
1. Open app: `npm run dev` → http://localhost:5173
2. Navigate to `/builder`
3. Fill in some fields (name, email, summary)
4. **Refresh the page (F5)**
5. ✅ **VERIFY:** All fields still contain your data
6. Open DevTools → Application → Local Storage → `resume-builder-storage`
7. ✅ **VERIFY:** You see `resumeData` object with your content

### Test 2: Live Preview Updates
1. In Builder page, type in "Full Name" field
2. ✅ **VERIFY:** Right panel header updates in real-time
3. Type in "Summary" textarea
4. ✅ **VERIFY:** Summary section appears in preview immediately
5. Clear the summary field
6. ✅ **VERIFY:** Summary section disappears from preview
7. Add an experience entry
8. ✅ **VERIFY:** Experience section appears with your content

### Test 3: Empty State Handling
1. Start with fresh data (clear localStorage if needed)
2. ✅ **VERIFY:** Preview shows minimal content (no empty sections)
3. Add only personal info (name, email)
4. ✅ **VERIFY:** Only header shows, no other sections
5. Add summary
6. ✅ **VERIFY:** Summary section appears
7. Leave education empty
8. ✅ **VERIFY:** Education section does NOT appear

### Test 4: ATS Score - Summary (15 points)
1. Clear all data
2. Current score: 0/100
3. Type a short summary (10 words)
4. ✅ **VERIFY:** Score stays at 0 (too short)
5. Expand summary to 50 words
6. ✅ **VERIFY:** Score jumps to 15/100
7. ✅ **VERIFY:** Suggestion "Write a stronger summary..." disappears

### Test 5: ATS Score - Projects (10 points)
1. Starting from score 15 (with good summary)
2. Add 1 project
3. ✅ **VERIFY:** Score stays at 15
4. ✅ **VERIFY:** Suggestion shows "Add at least 2 projects."
5. Add 2nd project
6. ✅ **VERIFY:** Score jumps to 25/100
7. ✅ **VERIFY:** Suggestion disappears

### Test 6: ATS Score - Experience (10 points)
1. Add 1 experience entry with company, role, duration
2. ✅ **VERIFY:** Score increases by 10 points
3. Remove the experience
4. ✅ **VERIFY:** Score decreases by 10 points

### Test 7: ATS Score - Skills (10 points)
1. Type 3 skills: "JavaScript, React, Node.js"
2. ✅ **VERIFY:** Score unchanged (need 8+)
3. ✅ **VERIFY:** Suggestion shows "Add more skills (target 8+)."
4. Add more: "JavaScript, React, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB"
5. ✅ **VERIFY:** Score increases by 10 points
6. ✅ **VERIFY:** Suggestion disappears

### Test 8: ATS Score - Links (10 points)
1. Add GitHub URL
2. ✅ **VERIFY:** Score increases by 10 points
3. Clear GitHub, add LinkedIn
4. ✅ **VERIFY:** Score stays same (either one counts)

### Test 9: ATS Score - Numbers in Bullets (15 points)
1. Add experience with description: "Led development"
2. ✅ **VERIFY:** No points yet
3. ✅ **VERIFY:** Suggestion shows "Add measurable impact (numbers)..."
4. Edit to: "Led development of features serving 100k+ users"
5. ✅ **VERIFY:** Score increases by 15 points
6. ✅ **VERIFY:** Suggestion disappears
7. Try other formats: "40%", "2M", "$50k"
8. ✅ **VERIFY:** All trigger the points

### Test 10: ATS Score - Education (10 points)
1. Add education with only school name
2. ✅ **VERIFY:** No points yet
3. Fill in degree and year
4. ✅ **VERIFY:** Score increases by 10 points

### Test 11: Load Sample Data
1. Click "Load Sample Data" button
2. ✅ **VERIFY:** All fields populate with example data
3. ✅ **VERIFY:** Preview updates with all sections
4. ✅ **VERIFY:** ATS score shows high value (should be 80-90/100)
5. ✅ **VERIFY:** Few or no suggestions shown
6. Refresh page
7. ✅ **VERIFY:** Sample data persists

### Test 12: Score Meter Visual
1. Start with score 0
2. ✅ **VERIFY:** Meter bar is empty, gray color
3. Reach score 50
4. ✅ **VERIFY:** Meter bar is 50% filled, medium gray
5. Reach score 80+
6. ✅ **VERIFY:** Meter bar is 80%+ filled, black color
7. ✅ **VERIFY:** Smooth transition animation

### Test 13: Suggestions Display
1. Start fresh (score 0)
2. ✅ **VERIFY:** Multiple suggestions shown (max 3)
3. Fix one issue (e.g., add 2 projects)
4. ✅ **VERIFY:** That suggestion disappears
5. ✅ **VERIFY:** Other suggestions remain
6. Achieve score 100
7. ✅ **VERIFY:** No suggestions shown

### Test 14: Real-time Score Updates
1. Open Builder page
2. Start typing in summary field
3. ✅ **VERIFY:** Score updates as you type (when crossing 40-word threshold)
4. Add skills one by one
5. ✅ **VERIFY:** Score updates when you hit 8th skill
6. Type numbers in experience description
7. ✅ **VERIFY:** Score updates immediately when number detected

### Test 15: Cross-page Persistence
1. Fill data in Builder page
2. Navigate to Preview page
3. ✅ **VERIFY:** All data shows correctly
4. Navigate back to Builder
5. ✅ **VERIFY:** All form fields still filled
6. Close browser completely
7. Reopen and navigate to `/builder`
8. ✅ **VERIFY:** All data still there

---

## 📊 ATS Scoring Breakdown

| Criteria | Points | How to Earn |
|----------|--------|-------------|
| Summary length (40-120 words) | +15 | Write 40-120 word summary |
| At least 2 projects | +10 | Add 2+ project entries |
| At least 1 experience | +10 | Add 1+ experience entry |
| Skills count (8+) | +10 | List 8+ comma-separated skills |
| GitHub or LinkedIn link | +10 | Add either link |
| Numbers in bullets | +15 | Include numbers (%, k, M, etc.) |
| Complete education | +10 | Fill school, degree, year |
| **Maximum** | **100** | |

---

## 🎯 Expected Behavior

### Empty State (Score: 0)
- No sections in preview
- 3 suggestions shown
- Gray meter bar

### Partial (Score: 30-50)
- Some sections visible
- 1-2 suggestions shown
- Medium gray meter bar

### Good (Score: 80+)
- All sections filled
- 0-1 suggestions
- Black meter bar

### Perfect (Score: 100)
- All criteria met
- No suggestions
- Full black meter bar

---

## 🐛 Common Issues & Fixes

### Issue: Data not persisting
**Fix:** Check browser localStorage is enabled

### Issue: Score not updating
**Fix:** Ensure you're typing in the correct format (e.g., comma-separated skills)

### Issue: Preview not updating
**Fix:** Check console for errors, ensure Zustand store is working

### Issue: Suggestions not disappearing
**Fix:** Verify you've met the exact criteria (e.g., 8 skills, not 7)

---

## ✅ Success Criteria

All tests pass when:
- ✅ Data persists after refresh
- ✅ Preview updates in real-time
- ✅ Empty sections are hidden
- ✅ Score calculates correctly (0-100)
- ✅ Score updates live while typing
- ✅ Suggestions show/hide correctly
- ✅ Meter bar animates smoothly
- ✅ Sample data loads with high score
- ✅ All routes work (/, /builder, /preview, /proof)
- ✅ Premium design maintained

---

## 🚀 Quick Test Command

```bash
# Start app
npm run dev

# Open browser
http://localhost:5173

# Test sequence:
1. Click "Start Building"
2. Click "Load Sample Data"
3. Verify score is 80-90/100
4. Refresh page (F5)
5. Verify data persists
6. Edit summary - watch score update
7. Navigate to /preview
8. Verify all sections show
```

---

## 📝 Notes

- All scoring is deterministic (no randomness)
- Score updates happen instantly (no debounce)
- localStorage key: `resume-builder-storage`
- Maximum 3 suggestions shown at once
- Empty sections automatically hidden
- Premium black & white design maintained
