/**
 * seedData.js — Demo/seed data for ExamVerse.
 * Provides rich content so every page has data on first load.
 * All IDs are stable strings to allow cross-referencing.
 */

// ==================== EXAMS ====================
export const exams = [
  { id: 'ssc', name: 'SSC CGL', shortName: 'SSC', description: 'Staff Selection Commission Combined Graduate Level exam for Group B and C posts in central government departments', sort: 1, color: '#6366F1' },
  { id: 'banking', name: 'Banking (IBPS PO)', shortName: 'Banking', description: 'Institute of Banking Personnel Selection Probationary Officer exam for recruitment in public sector banks', sort: 2, color: '#8B5CF6' },
  { id: 'railway', name: 'Railway (RRB NTPC)', shortName: 'Railway', description: 'Railway Recruitment Board Non-Technical Popular Categories exam for various posts in Indian Railways', sort: 3, color: '#06B6D4' },
  { id: 'upsc', name: 'UPSC CSE', shortName: 'UPSC', description: 'Union Public Service Commission Civil Services Examination for IAS, IPS and other central services', sort: 4, color: '#10B981' },
  { id: 'state', name: 'State Govt (SSC CHSL/State PSC)', shortName: 'State', description: 'State-level government recruitment exams', sort: 5, color: '#F59E0B' },
  { id: 'defence', name: 'Defence (NDA/CDS)', shortName: 'Defence', description: 'National Defence Academy and Combined Defence Services exams', sort: 6, color: '#EF4444' },
  { id: 'teaching', name: 'Teaching (CTET)', shortName: 'Teaching', description: 'Central Teacher Eligibility Test for recruitment of teachers', sort: 7, color: '#EC4899' },
];

// ==================== SUBJECTS ====================
export const subjects = [
  { id: 'quant', name: 'Quantitative Aptitude', examIds: ['ssc', 'banking', 'railway'], icon: '📐', color: '#6366F1' },
  { id: 'reasoning', name: 'Reasoning Ability', examIds: ['ssc', 'banking', 'railway', 'defence'], icon: '🧩', color: '#8B5CF6' },
  { id: 'english', name: 'English Language', examIds: ['ssc', 'banking', 'railway', 'upsc'], icon: '📝', color: '#06B6D4' },
  { id: 'gk', name: 'General Knowledge', examIds: ['ssc', 'railway', 'upsc', 'state', 'defence', 'teaching'], icon: '🌍', color: '#10B981' },
  { id: 'current', name: 'Current Affairs', examIds: ['ssc', 'banking', 'railway', 'upsc', 'state'], icon: '📰', color: '#F59E0B' },
  { id: 'polity', name: 'Indian Polity', examIds: ['upsc', 'state', 'ssc'], icon: '⚖️', color: '#EF4444' },
  { id: 'economy', name: 'Economy', examIds: ['upsc', 'banking', 'state'], icon: '💹', color: '#EC4899' },
  { id: 'history', name: 'History', examIds: ['upsc', 'ssc', 'state', 'railway'], icon: '📜', color: '#F97316' },
  { id: 'geography', name: 'Geography', examIds: ['upsc', 'ssc', 'state'], icon: '🗺️', color: '#14B8A6' },
  { id: 'science', name: 'General Science', examIds: ['ssc', 'railway', 'state', 'defence'], icon: '🔬', color: '#A855F7' },
  { id: 'math', name: 'Mathematics', examIds: ['defence', 'teaching'], icon: '➗', color: '#3B82F6' },
  { id: 'pedagogy', name: 'Child Development & Pedagogy', examIds: ['teaching'], icon: '👶', color: '#D946EF' },
];

// ==================== CHAPTERS ====================
export const chapters = [
  // Quantitative Aptitude
  { id: 'ch-number', subjectId: 'quant', name: 'Number System', topicCount: 8 },
  { id: 'ch-percentage', subjectId: 'quant', name: 'Percentage', topicCount: 5 },
  { id: 'ch-profit', subjectId: 'quant', name: 'Profit & Loss', topicCount: 6 },
  { id: 'ch-ratio', subjectId: 'quant', name: 'Ratio & Proportion', topicCount: 4 },
  { id: 'ch-time-work', subjectId: 'quant', name: 'Time & Work', topicCount: 5 },
  { id: 'ch-si-ci', subjectId: 'quant', name: 'Simple & Compound Interest', topicCount: 4 },
  { id: 'ch-algebra', subjectId: 'quant', name: 'Algebra', topicCount: 7 },
  { id: 'ch-geometry', subjectId: 'quant', name: 'Geometry', topicCount: 6 },
  // Reasoning
  { id: 'ch-analogy', subjectId: 'reasoning', name: 'Analogy', topicCount: 4 },
  { id: 'ch-series', subjectId: 'reasoning', name: 'Series Completion', topicCount: 5 },
  { id: 'ch-coding', subjectId: 'reasoning', name: 'Coding-Decoding', topicCount: 4 },
  { id: 'ch-syllogism', subjectId: 'reasoning', name: 'Syllogism', topicCount: 3 },
  { id: 'ch-blood', subjectId: 'reasoning', name: 'Blood Relations', topicCount: 3 },
  { id: 'ch-direction', subjectId: 'reasoning', name: 'Direction Sense', topicCount: 3 },
  // English
  { id: 'ch-vocab', subjectId: 'english', name: 'Vocabulary', topicCount: 6 },
  { id: 'ch-grammar', subjectId: 'english', name: 'Grammar', topicCount: 8 },
  { id: 'ch-comprehension', subjectId: 'english', name: 'Reading Comprehension', topicCount: 4 },
  { id: 'ch-cloze', subjectId: 'english', name: 'Cloze Test', topicCount: 3 },
  // General Knowledge
  { id: 'ch-indian-history', subjectId: 'gk', name: 'Indian History', topicCount: 6 },
  { id: 'ch-world-geo', subjectId: 'gk', name: 'World Geography', topicCount: 5 },
  { id: 'ch-indian-polity-gk', subjectId: 'gk', name: 'Indian Polity', topicCount: 5 },
  { id: 'ch-science-gk', subjectId: 'gk', name: 'Science & Technology', topicCount: 7 },
  // History
  { id: 'ch-ancient', subjectId: 'history', name: 'Ancient India', topicCount: 5 },
  { id: 'ch-medieval', subjectId: 'history', name: 'Medieval India', topicCount: 4 },
  { id: 'ch-modern', subjectId: 'history', name: 'Modern India', topicCount: 6 },
  { id: 'ch-freedom', subjectId: 'history', name: 'Freedom Movement', topicCount: 5 },
];

// ==================== TOPICS ====================
export const topics = [
  // Number System
  { id: 't-divisibility', chapterId: 'ch-number', name: 'Divisibility Rules', completed: true },
  { id: 't-hcf-lcm', chapterId: 'ch-number', name: 'HCF & LCM', completed: true },
  { id: 't-remainders', chapterId: 'ch-number', name: 'Remainder Theorem', completed: false },
  { id: 't-prime', chapterId: 'ch-number', name: 'Prime Numbers', completed: true },
  { id: 't-fractions', chapterId: 'ch-number', name: 'Fractions & Decimals', completed: false },
  { id: 't-simplification', chapterId: 'ch-number', name: 'Simplification (BODMAS)', completed: false },
  { id: 't-surds', chapterId: 'ch-number', name: 'Surds & Indices', completed: false },
  { id: 't-number-series', chapterId: 'ch-number', name: 'Number Series', completed: false },
  // Percentage
  { id: 't-basic-percent', chapterId: 'ch-percentage', name: 'Basic Percentage Concepts', completed: true },
  { id: 't-percent-change', chapterId: 'ch-percentage', name: 'Percentage Change', completed: true },
  { id: 't-successive-percent', chapterId: 'ch-percentage', name: 'Successive Percentage', completed: false },
  { id: 't-percent-fraction', chapterId: 'ch-percentage', name: 'Percentage to Fraction Conversion', completed: false },
  { id: 't-percent-word', chapterId: 'ch-percentage', name: 'Word Problems on Percentage', completed: false },
  // Profit & Loss
  { id: 't-basic-pl', chapterId: 'ch-profit', name: 'Basic Profit & Loss', completed: true },
  { id: 't-discount', chapterId: 'ch-profit', name: 'Discount & Marked Price', completed: false },
  { id: 't-successive-discount', chapterId: 'ch-profit', name: 'Successive Discounts', completed: false },
  { id: 't-dishonest', chapterId: 'ch-profit', name: 'Dishonest Dealings', completed: false },
  { id: 't-partnership', chapterId: 'ch-profit', name: 'Partnership', completed: false },
  { id: 't-mixture', chapterId: 'ch-profit', name: 'Mixture & Alligation', completed: false },
  // Analogy
  { id: 't-word-analogy', chapterId: 'ch-analogy', name: 'Word Analogy', completed: true },
  { id: 't-number-analogy', chapterId: 'ch-analogy', name: 'Number Analogy', completed: true },
  { id: 't-letter-analogy', chapterId: 'ch-analogy', name: 'Letter Analogy', completed: false },
  { id: 't-figure-analogy', chapterId: 'ch-analogy', name: 'Figure Analogy', completed: false },
  // Vocabulary
  { id: 't-synonyms', chapterId: 'ch-vocab', name: 'Synonyms', completed: true },
  { id: 't-antonyms', chapterId: 'ch-vocab', name: 'Antonyms', completed: true },
  { id: 't-idioms', chapterId: 'ch-vocab', name: 'Idioms & Phrases', completed: false },
  { id: 't-one-word', chapterId: 'ch-vocab', name: 'One Word Substitution', completed: false },
  { id: 't-spelling', chapterId: 'ch-vocab', name: 'Spelling Correction', completed: false },
  { id: 't-word-usage', chapterId: 'ch-vocab', name: 'Word Usage in Context', completed: false },
];

// ==================== QUESTIONS (MCQs) ====================
export const questions = [
  // Quantitative Aptitude
  {
    id: 'q1', subjectId: 'quant', chapterId: 'ch-number', topicId: 't-hcf-lcm',
    text: 'Find the HCF of 36 and 48.',
    options: ['6', '12', '18', '24'],
    correctIndex: 1,
    explanation: 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Highest Common Factor = 12.',
    difficulty: 'easy',
  },
  {
    id: 'q2', subjectId: 'quant', chapterId: 'ch-number', topicId: 't-divisibility',
    text: 'Which of the following numbers is divisible by 11?',
    options: ['1234', '2728', '3456', '8294'],
    correctIndex: 1,
    explanation: 'For 2728: Sum of odd-place digits = 2+2 = 4, Sum of even-place digits = 7+8 = 15. Difference = |4-15| = 11, which is divisible by 11.',
    difficulty: 'medium',
  },
  {
    id: 'q3', subjectId: 'quant', chapterId: 'ch-percentage', topicId: 't-basic-percent',
    text: 'If a number is increased by 20% and then decreased by 20%, the net change is:',
    options: ['No change', '4% decrease', '2% decrease', '4% increase'],
    correctIndex: 1,
    explanation: 'Net change = -20×20/100 = -4%. The number decreases by 4%.',
    difficulty: 'easy',
  },
  {
    id: 'q4', subjectId: 'quant', chapterId: 'ch-percentage', topicId: 't-percent-change',
    text: 'A shopkeeper increases the price of an item by 25% and then gives a 20% discount. What is the effective change in price?',
    options: ['0%', '5% increase', '5% decrease', '10% decrease'],
    correctIndex: 0,
    explanation: 'Let original price = 100. After 25% increase = 125. After 20% discount on 125 = 125 - 25 = 100. Net change = 0%.',
    difficulty: 'medium',
  },
  {
    id: 'q5', subjectId: 'quant', chapterId: 'ch-profit', topicId: 't-basic-pl',
    text: 'An article is bought for ₹500 and sold for ₹600. What is the profit percentage?',
    options: ['10%', '15%', '20%', '25%'],
    correctIndex: 2,
    explanation: 'Profit = 600 - 500 = ₹100. Profit% = (100/500) × 100 = 20%.',
    difficulty: 'easy',
  },
  {
    id: 'q6', subjectId: 'quant', chapterId: 'ch-ratio', topicId: null,
    text: 'If A:B = 3:4 and B:C = 5:6, find A:B:C.',
    options: ['15:20:24', '3:4:6', '9:12:16', '15:20:18'],
    correctIndex: 0,
    explanation: 'A:B = 3:4 = 15:20, B:C = 5:6 = 20:24. So A:B:C = 15:20:24.',
    difficulty: 'medium',
  },
  {
    id: 'q7', subjectId: 'quant', chapterId: 'ch-time-work', topicId: null,
    text: 'A can do a piece of work in 10 days and B can do it in 15 days. In how many days can they finish it together?',
    options: ['5 days', '6 days', '7 days', '8 days'],
    correctIndex: 1,
    explanation: 'A\'s 1 day work = 1/10, B\'s 1 day work = 1/15. Together = 1/10 + 1/15 = 5/30 = 1/6. They finish in 6 days.',
    difficulty: 'easy',
  },
  {
    id: 'q8', subjectId: 'quant', chapterId: 'ch-si-ci', topicId: null,
    text: 'The simple interest on ₹5000 at 8% per annum for 3 years is:',
    options: ['₹800', '₹1000', '₹1200', '₹1500'],
    correctIndex: 2,
    explanation: 'SI = P×R×T/100 = 5000×8×3/100 = ₹1200.',
    difficulty: 'easy',
  },
  // Reasoning
  {
    id: 'q9', subjectId: 'reasoning', chapterId: 'ch-analogy', topicId: 't-word-analogy',
    text: 'Book : Reading :: Knife : ?',
    options: ['Sharpening', 'Cutting', 'Cooking', 'Weapon'],
    correctIndex: 1,
    explanation: 'A book is used for reading; similarly, a knife is used for cutting.',
    difficulty: 'easy',
  },
  {
    id: 'q10', subjectId: 'reasoning', chapterId: 'ch-series', topicId: null,
    text: 'Complete the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '46'],
    correctIndex: 1,
    explanation: 'Pattern: differences are 4, 6, 8, 10, 12. Next term = 30 + 12 = 42.',
    difficulty: 'medium',
  },
  {
    id: 'q11', subjectId: 'reasoning', chapterId: 'ch-coding', topicId: null,
    text: 'If APPLE is coded as ELPPA, then MANGO is coded as:',
    options: ['OGNAM', 'GNAMO', 'NAMOG', 'OGANM'],
    correctIndex: 0,
    explanation: 'The word is reversed. MANGO reversed = OGNAM.',
    difficulty: 'easy',
  },
  {
    id: 'q12', subjectId: 'reasoning', chapterId: 'ch-blood', topicId: null,
    text: 'Pointing to a photograph, a man says "She is the daughter of my grandfather\'s only son." How is the person in the photograph related to the man?',
    options: ['Mother', 'Sister', 'Daughter', 'Aunt'],
    correctIndex: 1,
    explanation: 'Grandfather\'s only son = Father. Father\'s daughter = Sister.',
    difficulty: 'medium',
  },
  // English
  {
    id: 'q13', subjectId: 'english', chapterId: 'ch-vocab', topicId: 't-synonyms',
    text: 'Choose the synonym of "Benevolent":',
    options: ['Cruel', 'Kind', 'Harsh', 'Greedy'],
    correctIndex: 1,
    explanation: 'Benevolent means well-meaning and kindly. The synonym is "Kind".',
    difficulty: 'easy',
  },
  {
    id: 'q14', subjectId: 'english', chapterId: 'ch-vocab', topicId: 't-antonyms',
    text: 'Choose the antonym of "Abundant":',
    options: ['Plentiful', 'Scarce', 'Surplus', 'Ample'],
    correctIndex: 1,
    explanation: 'Abundant means existing in large quantities. The antonym is "Scarce".',
    difficulty: 'easy',
  },
  {
    id: 'q15', subjectId: 'english', chapterId: 'ch-grammar', topicId: null,
    text: 'Choose the correct sentence:',
    options: [
      'He don\'t know the answer.',
      'He doesn\'t knows the answer.',
      'He doesn\'t know the answer.',
      'He don\'t knows the answer.'
    ],
    correctIndex: 2,
    explanation: '"Doesn\'t" is used with third person singular (he/she/it) and is followed by the base form of the verb.',
    difficulty: 'easy',
  },
  {
    id: 'q16', subjectId: 'english', chapterId: 'ch-vocab', topicId: 't-idioms',
    text: '"To burn the midnight oil" means:',
    options: ['To waste resources', 'To work late at night', 'To set fire', 'To be lazy'],
    correctIndex: 1,
    explanation: 'This idiom means to work or study late into the night.',
    difficulty: 'easy',
  },
  // GK
  {
    id: 'q17', subjectId: 'gk', chapterId: 'ch-indian-history', topicId: null,
    text: 'Who was the first Emperor of the Maurya Dynasty?',
    options: ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Brihadratha'],
    correctIndex: 2,
    explanation: 'Chandragupta Maurya founded the Maurya Dynasty in 322 BCE with the help of Chanakya.',
    difficulty: 'easy',
  },
  {
    id: 'q18', subjectId: 'gk', chapterId: 'ch-science-gk', topicId: null,
    text: 'What is the chemical formula of common salt?',
    options: ['NaOH', 'NaCl', 'KCl', 'Na₂CO₃'],
    correctIndex: 1,
    explanation: 'Common salt is Sodium Chloride with the chemical formula NaCl.',
    difficulty: 'easy',
  },
  {
    id: 'q19', subjectId: 'gk', chapterId: 'ch-world-geo', topicId: null,
    text: 'Which is the longest river in the world?',
    options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
    correctIndex: 1,
    explanation: 'The Nile River, at approximately 6,650 km, is the longest river in the world.',
    difficulty: 'easy',
  },
  {
    id: 'q20', subjectId: 'gk', chapterId: 'ch-indian-polity-gk', topicId: null,
    text: 'How many Fundamental Rights are guaranteed by the Indian Constitution?',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation: 'The Indian Constitution guarantees 6 Fundamental Rights: Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural and Educational Rights, Right to Constitutional Remedies.',
    difficulty: 'medium',
  },
  // More questions for bulk
  {
    id: 'q21', subjectId: 'quant', chapterId: 'ch-algebra', topicId: null,
    text: 'If x + 1/x = 5, find the value of x² + 1/x².',
    options: ['23', '25', '27', '29'],
    correctIndex: 0,
    explanation: '(x + 1/x)² = x² + 2 + 1/x². So x² + 1/x² = 25 - 2 = 23.',
    difficulty: 'hard',
  },
  {
    id: 'q22', subjectId: 'quant', chapterId: 'ch-geometry', topicId: null,
    text: 'The area of a circle with radius 7 cm is:',
    options: ['154 cm²', '148 cm²', '132 cm²', '156 cm²'],
    correctIndex: 0,
    explanation: 'Area = πr² = 22/7 × 7 × 7 = 154 cm².',
    difficulty: 'easy',
  },
  {
    id: 'q23', subjectId: 'reasoning', chapterId: 'ch-direction', topicId: null,
    text: 'A man walks 5 km towards south and then turns left. After walking 3 km he turns left again and walks 5 km. In which direction is he now from his starting point?',
    options: ['North', 'South', 'East', 'West'],
    correctIndex: 2,
    explanation: 'Starting → South 5 km → Left (East) 3 km → Left (North) 5 km. He is 3 km East of start.',
    difficulty: 'medium',
  },
  {
    id: 'q24', subjectId: 'reasoning', chapterId: 'ch-syllogism', topicId: null,
    text: 'Statements: All roses are flowers. Some flowers are red.\nConclusion: Some roses are red.',
    options: ['Definitely true', 'Probably true', 'Definitely false', 'Does not follow'],
    correctIndex: 3,
    explanation: 'From "All roses are flowers" and "Some flowers are red", we cannot conclude that "Some roses are red" — the red flowers may not be roses.',
    difficulty: 'hard',
  },
  {
    id: 'q25', subjectId: 'english', chapterId: 'ch-comprehension', topicId: null,
    text: 'Fill in the blank: "The teacher _____ the students for their excellent performance."',
    options: ['praised', 'scolded', 'ignored', 'punished'],
    correctIndex: 0,
    explanation: '"Excellent performance" suggests a positive response, so "praised" is the correct word.',
    difficulty: 'easy',
  },
];

// ==================== TESTS ====================
export const tests = [
  {
    id: 'test-1',
    title: 'SSC CGL Tier 1 — Full Mock Test',
    type: 'mock',
    examId: 'ssc',
    subjectId: null,
    questionCount: 25,
    duration: 60,
    difficulty: 'medium',
    questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'q22', 'q23', 'q24', 'q25'],
    attempts: 342,
    avgScore: 68,
  },
  {
    id: 'test-2',
    title: 'Quantitative Aptitude — Quick Quiz',
    type: 'quiz',
    examId: 'ssc',
    subjectId: 'quant',
    questionCount: 10,
    duration: 15,
    difficulty: 'easy',
    questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q21', 'q22'],
    attempts: 1256,
    avgScore: 72,
  },
  {
    id: 'test-3',
    title: 'Reasoning Ability — Practice Set',
    type: 'quiz',
    examId: 'ssc',
    subjectId: 'reasoning',
    questionCount: 8,
    duration: 12,
    difficulty: 'medium',
    questionIds: ['q9', 'q10', 'q11', 'q12', 'q23', 'q24', 'q9', 'q10'],
    attempts: 890,
    avgScore: 65,
  },
  {
    id: 'test-4',
    title: 'English Language — Vocabulary Test',
    type: 'quiz',
    examId: 'banking',
    subjectId: 'english',
    questionCount: 6,
    duration: 10,
    difficulty: 'easy',
    questionIds: ['q13', 'q14', 'q15', 'q16', 'q25', 'q13'],
    attempts: 2100,
    avgScore: 78,
  },
  {
    id: 'test-5',
    title: 'General Knowledge — PYQ 2024',
    type: 'pyq',
    examId: 'ssc',
    subjectId: 'gk',
    questionCount: 5,
    duration: 8,
    difficulty: 'medium',
    questionIds: ['q17', 'q18', 'q19', 'q20', 'q17'],
    attempts: 567,
    avgScore: 60,
  },
  {
    id: 'test-6',
    title: 'Daily Practice — Mixed Questions',
    type: 'daily_practice',
    examId: null,
    subjectId: null,
    questionCount: 10,
    duration: 15,
    difficulty: 'medium',
    questionIds: ['q1', 'q5', 'q9', 'q13', 'q17', 'q3', 'q7', 'q11', 'q15', 'q19'],
    attempts: 4500,
    avgScore: 70,
  },
  {
    id: 'test-7',
    title: 'Banking IBPS PO — Full Mock',
    type: 'mock',
    examId: 'banking',
    subjectId: null,
    questionCount: 20,
    duration: 45,
    difficulty: 'hard',
    questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20'],
    attempts: 210,
    avgScore: 58,
  },
  {
    id: 'test-8',
    title: 'Railway RRB — Number System Quiz',
    type: 'quiz',
    examId: 'railway',
    subjectId: 'quant',
    questionCount: 8,
    duration: 12,
    difficulty: 'easy',
    questionIds: ['q1', 'q2', 'q3', 'q5', 'q7', 'q8', 'q22', 'q4'],
    attempts: 780,
    avgScore: 74,
  },
];

// ==================== TEST TYPES ====================
export const testTypes = [
  { id: 'quiz', name: 'Quiz', sort: 1 },
  { id: 'mock', name: 'Mock Test', sort: 2 },
  { id: 'pyq', name: 'Previous Year Questions', sort: 3 },
  { id: 'daily_practice', name: 'Daily Practice', sort: 4 },
];

// ==================== DOUBTS ====================
export const doubts = [
  {
    id: 'd1',
    title: 'How to find HCF using division method?',
    body: 'I understand the prime factorization method, but the continuous division method confuses me. Can someone explain with an example?',
    examId: 'ssc',
    subjectId: 'quant',
    status: 'answered',
    author: 'Rahul S.',
    authorAvatar: '🧑‍🎓',
    createdAt: '2026-08-25T10:30:00',
    replies: [
      {
        id: 'r1', author: 'Priya M. (Teacher)', authorAvatar: '👩‍🏫', isTeacher: true,
        body: 'Great question! In the continuous division method:\n1. Divide the larger number by the smaller\n2. Divide the divisor by the remainder\n3. Continue until remainder = 0\n4. The last divisor is the HCF\n\nExample: HCF(48, 36)\n48 ÷ 36 = 1 remainder 12\n36 ÷ 12 = 3 remainder 0\nHCF = 12',
        createdAt: '2026-08-25T11:15:00',
      }
    ],
    replyCount: 1,
  },
  {
    id: 'd2',
    title: 'Difference between Simple and Compound Interest?',
    body: 'When should I use SI formula vs CI formula? Are there shortcuts for competitive exams?',
    examId: 'banking',
    subjectId: 'quant',
    status: 'answered',
    author: 'Sneha K.',
    authorAvatar: '👩‍🎓',
    createdAt: '2026-08-24T14:20:00',
    replies: [
      {
        id: 'r2', author: 'Amit T. (Teacher)', authorAvatar: '👨‍🏫', isTeacher: true,
        body: 'SI = P×R×T/100 (interest is always on principal)\nCI = P(1+R/100)^T - P (interest is on principal + accumulated interest)\n\nShortcut: For 2 years, CI - SI = P×(R/100)²\nFor 3 years, CI - SI = P×R²(300+R)/100³',
        createdAt: '2026-08-24T15:00:00',
      },
      {
        id: 'r3', author: 'Deepak V.', authorAvatar: '🧑', isTeacher: false,
        body: 'Thanks for the shortcuts! The formula for 2 years is really helpful.',
        createdAt: '2026-08-24T16:30:00',
      },
    ],
    replyCount: 2,
  },
  {
    id: 'd3',
    title: 'Best approach for Syllogism questions?',
    body: 'I always get confused with syllogism in reasoning. Venn diagrams vs rules — which method is better for SSC?',
    examId: 'ssc',
    subjectId: 'reasoning',
    status: 'open',
    author: 'Vikram P.',
    authorAvatar: '🧑‍💻',
    createdAt: '2026-08-26T09:00:00',
    replies: [],
    replyCount: 0,
  },
  {
    id: 'd4',
    title: 'Important Articles of Indian Constitution for UPSC',
    body: 'Which articles should I focus on for UPSC prelims? There are too many to memorize.',
    examId: 'upsc',
    subjectId: 'polity',
    status: 'resolved',
    author: 'Ananya R.',
    authorAvatar: '👩',
    createdAt: '2026-08-23T08:45:00',
    replies: [
      {
        id: 'r4', author: 'Dr. Sharma (Teacher)', authorAvatar: '👨‍🏫', isTeacher: true,
        body: 'Focus on these key articles:\n• Art 12-35: Fundamental Rights\n• Art 36-51: Directive Principles\n• Art 51A: Fundamental Duties\n• Art 72: President\'s pardoning power\n• Art 123: Ordinance power\n• Art 352-360: Emergency provisions\n• Art 368: Amendment procedure',
        createdAt: '2026-08-23T10:00:00',
      },
    ],
    replyCount: 1,
  },
  {
    id: 'd5',
    title: 'How to improve Reading Comprehension speed?',
    body: 'I take too long on RC passages in banking exams. Any tips to read faster while maintaining comprehension?',
    examId: 'banking',
    subjectId: 'english',
    status: 'answered',
    author: 'Meera J.',
    authorAvatar: '👩‍🎓',
    createdAt: '2026-08-22T16:00:00',
    replies: [
      {
        id: 'r5', author: 'Ravi K. (Teacher)', authorAvatar: '👨‍🏫', isTeacher: true,
        body: '1. Read the questions first before reading the passage\n2. Skim for main ideas, don\'t read every word\n3. Focus on first and last sentences of each paragraph\n4. Practice with a timer daily\n5. Build vocabulary — less time looking up words',
        createdAt: '2026-08-22T17:30:00',
      },
    ],
    replyCount: 1,
  },
];

export const doubtStatuses = [
  { id: 'open', name: 'Open', sort: 1 },
  { id: 'answered', name: 'Answered', sort: 2 },
  { id: 'resolved', name: 'Resolved', sort: 3 },
];

// ==================== LIVE CLASSES ====================
export const liveClasses = [
  {
    id: 'lc1', title: 'Number System — Masterclass', subject: 'Quantitative Aptitude',
    teacher: 'Priya Mathur', teacherAvatar: '👩‍🏫',
    date: '2026-08-27', time: '10:00 AM', duration: 90,
    status: 'upcoming', enrolled: 456, examId: 'ssc',
  },
  {
    id: 'lc2', title: 'Reasoning Tricks for SSC', subject: 'Reasoning Ability',
    teacher: 'Amit Tiwari', teacherAvatar: '👨‍🏫',
    date: '2026-08-27', time: '2:00 PM', duration: 75,
    status: 'upcoming', enrolled: 320, examId: 'ssc',
  },
  {
    id: 'lc3', title: 'Banking Awareness — Current Affairs', subject: 'Current Affairs',
    teacher: 'Dr. Neha Sharma', teacherAvatar: '👩‍🏫',
    date: '2026-08-28', time: '11:00 AM', duration: 60,
    status: 'upcoming', enrolled: 189, examId: 'banking',
  },
  {
    id: 'lc4', title: 'English Grammar — Error Spotting', subject: 'English Language',
    teacher: 'Ravi Kumar', teacherAvatar: '👨‍🏫',
    date: '2026-08-28', time: '4:00 PM', duration: 60,
    status: 'upcoming', enrolled: 275, examId: 'ssc',
  },
  {
    id: 'lc5', title: 'Profit & Loss — Short Tricks', subject: 'Quantitative Aptitude',
    teacher: 'Priya Mathur', teacherAvatar: '👩‍🏫',
    date: '2026-08-25', time: '10:00 AM', duration: 90,
    status: 'recorded', enrolled: 890, examId: 'ssc', views: 2340,
  },
  {
    id: 'lc6', title: 'Indian Polity — Fundamental Rights', subject: 'Indian Polity',
    teacher: 'Dr. Sharma', teacherAvatar: '👨‍🏫',
    date: '2026-08-24', time: '3:00 PM', duration: 75,
    status: 'recorded', enrolled: 567, examId: 'upsc', views: 1890,
  },
  {
    id: 'lc7', title: 'Coding-Decoding — Complete Session', subject: 'Reasoning Ability',
    teacher: 'Amit Tiwari', teacherAvatar: '👨‍🏫',
    date: '2026-08-23', time: '11:00 AM', duration: 60,
    status: 'recorded', enrolled: 432, examId: 'ssc', views: 1560,
  },
  {
    id: 'lc8', title: 'Data Interpretation Basics', subject: 'Quantitative Aptitude',
    teacher: 'Priya Mathur', teacherAvatar: '👩‍🏫',
    date: '2026-08-22', time: '10:00 AM', duration: 90,
    status: 'recorded', enrolled: 678, examId: 'banking', views: 3100,
  },
];

// ==================== PLANNER ====================
export const defaultPlannerEntries = [
  { id: 'pl1', day: 'Mon', timeSlot: '6:00 AM – 8:00 AM', subjectId: 'quant', chapter: 'Number System', color: '#6366F1' },
  { id: 'pl2', day: 'Mon', timeSlot: '9:00 AM – 10:30 AM', subjectId: 'reasoning', chapter: 'Analogy', color: '#8B5CF6' },
  { id: 'pl3', day: 'Mon', timeSlot: '4:00 PM – 5:30 PM', subjectId: 'english', chapter: 'Vocabulary', color: '#06B6D4' },
  { id: 'pl4', day: 'Tue', timeSlot: '6:00 AM – 8:00 AM', subjectId: 'gk', chapter: 'Indian History', color: '#10B981' },
  { id: 'pl5', day: 'Tue', timeSlot: '9:00 AM – 10:30 AM', subjectId: 'current', chapter: 'Current Affairs', color: '#F59E0B' },
  { id: 'pl6', day: 'Tue', timeSlot: '4:00 PM – 5:30 PM', subjectId: 'quant', chapter: 'Percentage', color: '#6366F1' },
  { id: 'pl7', day: 'Wed', timeSlot: '6:00 AM – 8:00 AM', subjectId: 'reasoning', chapter: 'Series Completion', color: '#8B5CF6' },
  { id: 'pl8', day: 'Wed', timeSlot: '9:00 AM – 10:30 AM', subjectId: 'english', chapter: 'Grammar', color: '#06B6D4' },
  { id: 'pl9', day: 'Wed', timeSlot: '4:00 PM – 5:30 PM', subjectId: 'polity', chapter: 'Indian Constitution', color: '#EF4444' },
  { id: 'pl10', day: 'Thu', timeSlot: '6:00 AM – 8:00 AM', subjectId: 'quant', chapter: 'Profit & Loss', color: '#6366F1' },
  { id: 'pl11', day: 'Thu', timeSlot: '9:00 AM – 10:30 AM', subjectId: 'gk', chapter: 'Science & Tech', color: '#10B981' },
  { id: 'pl12', day: 'Thu', timeSlot: '4:00 PM – 5:30 PM', subjectId: 'reasoning', chapter: 'Coding-Decoding', color: '#8B5CF6' },
  { id: 'pl13', day: 'Fri', timeSlot: '6:00 AM – 8:00 AM', subjectId: 'quant', chapter: 'Ratio & Proportion', color: '#6366F1' },
  { id: 'pl14', day: 'Fri', timeSlot: '9:00 AM – 10:30 AM', subjectId: 'english', chapter: 'Comprehension', color: '#06B6D4' },
  { id: 'pl15', day: 'Fri', timeSlot: '4:00 PM – 5:30 PM', subjectId: 'current', chapter: 'Weekly Revision', color: '#F59E0B' },
  { id: 'pl16', day: 'Sat', timeSlot: '6:00 AM – 9:00 AM', subjectId: null, chapter: 'Full Mock Test', color: '#EF4444' },
  { id: 'pl17', day: 'Sat', timeSlot: '10:00 AM – 12:00 PM', subjectId: null, chapter: 'Test Analysis & Revision', color: '#EC4899' },
  { id: 'pl18', day: 'Sun', timeSlot: '6:00 AM – 8:00 AM', subjectId: null, chapter: 'Weak Areas Revision', color: '#F97316' },
  { id: 'pl19', day: 'Sun', timeSlot: '9:00 AM – 10:00 AM', subjectId: 'current', chapter: 'Weekly Current Affairs', color: '#F59E0B' },
];

// ==================== USER PROFILE ====================
export const defaultUserProfile = {
  name: 'Aryan Jaiswal',
  email: 'aryan.jaiswal@example.com',
  avatar: '🎓',
  selectedExamId: 'ssc',
  joinedDate: '2026-07-15',
  streak: 12,
  totalQuestionsSolved: 847,
  totalTestsTaken: 23,
  accuracy: 72,
  rank: 1245,
  totalStudyHours: 156,
  badges: ['🔥 12-Day Streak', '📚 100 Questions', '🏆 First Mock Test', '⚡ Speed Demon'],
};

// ==================== PROGRESS DATA (for charts) ====================
export const progressData = {
  weeklyAccuracy: [
    { day: 'Mon', accuracy: 68 },
    { day: 'Tue', accuracy: 72 },
    { day: 'Wed', accuracy: 65 },
    { day: 'Thu', accuracy: 78 },
    { day: 'Fri', accuracy: 74 },
    { day: 'Sat', accuracy: 82 },
    { day: 'Sun', accuracy: 70 },
  ],
  subjectPerformance: [
    { subject: 'Quant', accuracy: 75, attempted: 320 },
    { subject: 'Reasoning', accuracy: 80, attempted: 210 },
    { subject: 'English', accuracy: 68, attempted: 180 },
    { subject: 'GK', accuracy: 62, attempted: 137 },
  ],
  monthlyTests: [
    { month: 'Jul', tests: 8, avgScore: 65 },
    { month: 'Aug', tests: 15, avgScore: 72 },
  ],
  streakCalendar: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(2026, 7, i + 1).toISOString().slice(0, 10),
    active: i < 26 ? Math.random() > 0.25 : false,
  })),
  weakTopics: [
    { topic: 'Syllogism', accuracy: 45, attempted: 40 },
    { topic: 'Compound Interest', accuracy: 50, attempted: 30 },
    { topic: 'Reading Comprehension', accuracy: 52, attempted: 25 },
    { topic: 'Successive Percentage', accuracy: 55, attempted: 20 },
    { topic: 'Blood Relations', accuracy: 58, attempted: 35 },
  ],
};

// ==================== AI ASSISTANT SUGGESTED PROMPTS ====================
export const aiSuggestedPrompts = [
  'Explain the concept of HCF and LCM with examples',
  'What are the important formulas for Time & Work?',
  'Tips for solving Coding-Decoding questions quickly',
  'Explain Article 370 of the Indian Constitution',
  'How to identify the correct answer in Syllogism?',
  'Difference between Economy and Finance for UPSC',
  'Short tricks for Percentage calculations',
  'Important dates in Indian Freedom Movement',
];
