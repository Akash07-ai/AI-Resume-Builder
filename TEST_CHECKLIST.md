# Resume Builder Test Checklist

## Test Date: _____________
## Tester: _____________

---

## 1. ✅ All form sections save to localStorage

**Test Steps:**
1. Open `/builder` page
2. Fill in Personal Info (name, email, phone, location)
3. Add Summary text
4. Add 1 Education entry
5. Add 1 Experience entry
6. Add 1 Project
7. Add skills in all 3 categories
8. Add GitHub and LinkedIn links
9. Close browser tab
10. Reopen `/builder` page

**Expected Result:** All data persists and appears exactly as entered

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 2. ✅ Live preview updates in real-time

**Test Steps:**
1. Open `/builder` page
2. Type name in Personal Info section
3. Observe right preview panel
4. Type summary text
5. Observe preview updates
6. Add experience entry
7. Observe preview updates

**Expected Result:** Preview updates instantly as you type without page refresh

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 3. ✅ Template switching preserves data

**Test Steps:**
1. Open `/builder` page
2. Fill in all sections with sample data
3. Click "Classic" template thumbnail
4. Click "Modern" template thumbnail
5. Click "Minimal" template thumbnail
6. Verify all data still visible in each template

**Expected Result:** All resume data remains intact when switching templates

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 4. ✅ Color theme persists after refresh

**Test Steps:**
1. Open `/builder` page
2. Select "Navy" color theme
3. Refresh page (F5)
4. Check if Navy theme is still selected
5. Select "Burgundy" color theme
6. Close and reopen browser
7. Check if Burgundy theme persists

**Expected Result:** Selected color theme persists across sessions

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 5. ✅ ATS score calculates correctly

**Test Steps:**
1. Open `/preview` page with empty resume
2. Note starting score (should be 0)
3. Add name → score should increase by 10
4. Add email → score should increase by 10
5. Add summary (50+ chars) → score should increase by 10
6. Add 1 experience with description → score should increase by 15
7. Add 1 education → score should increase by 10
8. Add 5 skills → score should increase by 10
9. Add 1 project → score should increase by 10
10. Add phone → score should increase by 5
11. Add LinkedIn → score should increase by 5
12. Add GitHub → score should increase by 5
13. Add action verb to summary (built/led/designed) → score should increase by 10

**Expected Result:** Final score = 100 (all criteria met)

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 6. ✅ Score updates live on edit

**Test Steps:**
1. Open `/preview` page
2. Note current ATS score
3. Open `/builder` in new tab
4. Add missing field (e.g., phone number)
5. Switch back to `/preview` tab
6. Refresh page
7. Verify score increased

**Alternative Test (same tab):**
1. Open `/builder` page
2. Fill in name field
3. Navigate to `/preview`
4. Note score
5. Go back to `/builder`
6. Add email
7. Navigate to `/preview` again
8. Verify score increased

**Expected Result:** Score reflects latest resume data

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 7. ✅ Export buttons work (copy/download)

**Test Steps:**
1. Open `/preview` page with filled resume
2. Click "Print / Save as PDF" button
3. Verify print dialog opens
4. Cancel print dialog
5. Click "Copy Resume as Text" button
6. Verify alert shows "Resume copied to clipboard!"
7. Open text editor and paste (Ctrl+V)
8. Verify plain text resume appears
9. Open `/builder` page
10. Click "Download PDF" button
11. Verify toast notification appears
12. Verify print dialog opens

**Expected Result:** All export functions work without errors

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 8. ✅ Empty states handled gracefully

**Test Steps:**
1. Clear localStorage (DevTools → Application → Local Storage → Clear)
2. Refresh page
3. Open `/builder` page
4. Verify placeholder text shows "Your Name", empty sections
5. Open `/preview` page
6. Verify resume shows "Your Name" placeholder
7. Verify no JavaScript errors in console
8. Verify ATS score shows 0 with suggestions

**Expected Result:** App handles empty data without crashes or errors

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 9. ✅ Mobile responsive layout works

**Test Steps:**
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select "iPhone 12 Pro" preset
4. Navigate to `/` home page → verify layout
5. Navigate to `/builder` page → verify two-column layout stacks
6. Navigate to `/preview` page → verify resume is readable
7. Test at 375px width
8. Test at 768px width (tablet)
9. Test at 1024px width (desktop)

**Expected Result:** All pages are usable on mobile, tablet, and desktop

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## 10. ✅ No console errors on any page

**Test Steps:**
1. Open DevTools Console (F12)
2. Navigate to `/` home page → check console
3. Navigate to `/builder` page → check console
4. Navigate to `/preview` page → check console
5. Navigate to `/proof` page → check console
6. Navigate to `/rb/01-problem` → check console
7. Fill in forms and interact with UI
8. Switch templates
9. Change colors
10. Export resume

**Expected Result:** Zero errors in console (warnings acceptable)

**Status:** ☐ Pass ☐ Fail

**Notes:**
_______________________________________________

---

## Summary

**Total Tests:** 10
**Passed:** _____
**Failed:** _____
**Pass Rate:** _____%

---

## Critical Issues Found

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

---

## Minor Issues Found

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

---

## Recommendations

_______________________________________________
_______________________________________________
_______________________________________________

---

## Sign-off

**Tester Signature:** _______________ **Date:** _______________

**Approved By:** _______________ **Date:** _______________
