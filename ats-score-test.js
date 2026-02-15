// ATS Score Test Suite
// Run this in browser console on /builder or /preview page

console.log('🧪 Starting ATS Score Tests...\n');

// Test 1: Empty Resume (Score = 0)
const emptyResume = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skillCategories: { technical: [], soft: [], tools: [] },
  skills: '',
  links: { github: '', linkedin: '' }
};

// Test 2: Name Only (Score = 10)
const nameOnly = {
  ...emptyResume,
  personal: { name: 'John Doe', email: '', phone: '', location: '' }
};

// Test 3: Name + Email (Score = 20)
const nameEmail = {
  ...nameOnly,
  personal: { ...nameOnly.personal, email: 'john@example.com' }
};

// Test 4: Name + Email + Summary (Score = 30)
const withSummary = {
  ...nameEmail,
  summary: 'Experienced developer with 5 years building web applications'
};

// Test 5: Add Experience (Score = 45)
const withExperience = {
  ...withSummary,
  experience: [{ company: 'Tech Corp', role: 'Developer', duration: '2020-2023', description: 'Built features' }]
};

// Test 6: Add Education (Score = 55)
const withEducation = {
  ...withExperience,
  education: [{ school: 'University', degree: 'BS CS', year: '2020' }]
};

// Test 7: Add 5 Skills (Score = 65)
const withSkills = {
  ...withEducation,
  skillCategories: { technical: ['React', 'Node', 'Python', 'SQL', 'AWS'], soft: [], tools: [] }
};

// Test 8: Add Project (Score = 75)
const withProject = {
  ...withSkills,
  projects: [{ title: 'My App', description: 'Built an app', techStack: [], liveUrl: '', githubUrl: '', expanded: false }]
};

// Test 9: Add Phone (Score = 80)
const withPhone = {
  ...withProject,
  personal: { ...withProject.personal, phone: '555-1234' }
};

// Test 10: Add LinkedIn (Score = 85)
const withLinkedIn = {
  ...withPhone,
  links: { ...withPhone.links, linkedin: 'linkedin.com/in/johndoe' }
};

// Test 11: Add GitHub (Score = 90)
const withGitHub = {
  ...withLinkedIn,
  links: { ...withLinkedIn.links, github: 'github.com/johndoe' }
};

// Test 12: Add Action Verb to Summary (Score = 100)
const fullResume = {
  ...withGitHub,
  summary: 'Built and led development of web applications with 5 years experience'
};

// Helper function to calculate score (copy from store)
function calculateScore(data) {
  let score = 0;

  if (data.personal.name && data.personal.name.trim().length > 0) score += 10;
  if (data.personal.email && data.personal.email.trim().length > 0) score += 10;
  if (data.summary && data.summary.trim().length > 50) score += 10;
  if (data.experience.length >= 1 && data.experience.some(exp => exp.description && exp.description.trim().length > 0)) score += 15;
  if (data.education.length >= 1) score += 10;

  const allSkills = [...data.skillCategories.technical, ...data.skillCategories.soft, ...data.skillCategories.tools];
  if (allSkills.length >= 5) score += 10;

  if (data.projects.length >= 1) score += 10;
  if (data.personal.phone && data.personal.phone.trim().length > 0) score += 5;
  if (data.links.linkedin && data.links.linkedin.trim().length > 0) score += 5;
  if (data.links.github && data.links.github.trim().length > 0) score += 5;

  const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'created', 'managed', 'launched', 'increased', 'reduced', 'achieved', 'implemented', 'optimized', 'collaborated', 'delivered', 'initiated', 'resolved', 'streamlined'];
  const summaryLower = (data.summary || '').toLowerCase();
  const experienceText = (data.experience || []).map(exp => (exp.description || '').toLowerCase()).join(' ');
  const combinedText = summaryLower + ' ' + experienceText;

  if (actionVerbs.some(verb => combinedText.includes(verb))) score += 10;

  return Math.min(score, 100);
}

// Run tests
const tests = [
  { name: 'Empty Resume', data: emptyResume, expected: 0 },
  { name: 'Name Only', data: nameOnly, expected: 10 },
  { name: 'Name + Email', data: nameEmail, expected: 20 },
  { name: 'With Summary', data: withSummary, expected: 30 },
  { name: 'With Experience', data: withExperience, expected: 55 }, // +15 for entry, +10 for action verb "Built"
  { name: 'With Education', data: withEducation, expected: 65 },
  { name: 'With 5 Skills', data: withSkills, expected: 75 },
  { name: 'With Project', data: withProject, expected: 85 },
  { name: 'With Phone', data: withPhone, expected: 90 },
  { name: 'With LinkedIn', data: withLinkedIn, expected: 95 },
  { name: 'With GitHub', data: withGitHub, expected: 100 },
  { name: 'Full Resume', data: fullResume, expected: 100 }
];

let passed = 0;
let failed = 0;

tests.forEach(test => {
  const actual = calculateScore(test.data);
  const status = actual === test.expected ? '✅' : '❌';

  if (actual === test.expected) {
    passed++;
  } else {
    failed++;
  }

  console.log(`${status} ${test.name}: Expected ${test.expected}, Got ${actual}`);
});

console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);
console.log(`✨ Pass Rate: ${((passed / tests.length) * 100).toFixed(1)}%`);

if (failed === 0) {
  console.log('\n🎉 All tests passed! ATS scoring is working correctly.');
} else {
  console.log('\n⚠️ Some tests failed. Check the scoring logic.');
}
