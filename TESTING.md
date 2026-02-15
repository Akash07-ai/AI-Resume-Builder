# Testing Checklist

## Route Testing
- [ ] `/` redirects to `/rb/01-problem`
- [ ] All 8 step routes load correctly
- [ ] `/rb/proof` loads correctly

## Gating System
- [ ] Step 1 is always accessible
- [ ] Step 2 blocked until Step 1 artifact uploaded
- [ ] Step 3 blocked until Step 2 artifact uploaded
- [ ] Step 4 blocked until Step 3 artifact uploaded
- [ ] Step 5 blocked until Step 4 artifact uploaded
- [ ] Step 6 blocked until Step 5 artifact uploaded
- [ ] Step 7 blocked until Step 6 artifact uploaded
- [ ] Step 8 blocked until Step 7 artifact uploaded
- [ ] Attempting to access blocked step redirects to Step 1

## Build Panel
- [ ] Artifact content displays in textarea
- [ ] Copy button copies content to clipboard
- [ ] File upload works
- [ ] Upload changes status to "✓ It Worked"
- [ ] Success message appears after upload
- [ ] Next button enables after upload

## Premium Layout
- [ ] Top bar shows project name on left
- [ ] Top bar shows "Project 3 - Step X of 8" in center
- [ ] Top bar shows status badge on right
- [ ] Main workspace takes 70% width
- [ ] Build panel takes 30% width
- [ ] Layout is responsive

## Proof Page
- [ ] Shows 8 step status boxes
- [ ] Completed steps show green with ✓
- [ ] Incomplete steps show red with ✗
- [ ] Lovable link input works
- [ ] GitHub link input works
- [ ] Deploy link input works
- [ ] Copy Final Submission disabled until all complete
- [ ] Copy Final Submission enabled when all steps + links complete
- [ ] Clicking Copy Final Submission copies formatted text

## State Persistence
- [ ] Uploaded artifacts persist after page refresh
- [ ] Link inputs persist after page refresh
- [ ] Step completion status persists after page refresh
- [ ] Clearing localStorage resets all progress

## Navigation Flow
- [ ] Next button on each step navigates correctly
- [ ] Final step navigates to proof page
- [ ] Browser back/forward buttons work correctly
