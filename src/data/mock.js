// Realistic SAMPLE data for UI demonstration only. No backend, no real students.
import { diagrams } from '../utils/diagrams';

export const mockExams = [
  { id: 1, name: 'JAMB UTME', status: 'Available', subjects: 4 },
  { id: 2, name: 'WAEC SSCE', status: 'Available', subjects: 9 },
  { id: 3, name: 'NECO SSCE', status: 'Available', subjects: 9 },
  { id: 4, name: 'Post-UTME', status: 'Coming soon', subjects: 4 },
];
export const mockScores = [
  { week: 'W1', score: 42 }, { week: 'W2', score: 51 }, { week: 'W3', score: 58 },
  { week: 'W4', score: 63 }, { week: 'W5', score: 71 }, { week: 'W6', score: 76 },
];

export const examTypes = [
  { key: 'JAMB', name: 'JAMB UTME', full: 'Unified Tertiary Matriculation Examination', desc: 'Computer-based test for university admission. Four subjects, timed, 400-point scale.', duration: 120, subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'], years: '2010–2024', status: 'Available' },
  { key: 'WAEC', name: 'WAEC SSCE', full: 'West African Senior School Certificate Examination', desc: 'Objective and theory practice across core and elective subjects.', duration: 90, subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'], years: '2008–2024', status: 'Available' },
  { key: 'NECO', name: 'NECO SSCE', full: 'National Examinations Council SSCE', desc: 'Past questions and timed practice aligned to the NECO syllabus.', duration: 90, subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'], years: '2009–2024', status: 'Available' },
  { key: 'POST-UTME', name: 'Post-UTME', full: 'University screening tests', desc: 'University-specific screening practice, being prepared.', duration: 60, subjects: ['English', 'Mathematics'], years: '—', status: 'Coming soon' },
];

export const subjects = [
  { name: 'English', topics: ['Lexis', 'Grammar', 'Oral English', 'Idioms'], color: 'bg-blue-100 text-blue-700' },
  { name: 'Mathematics', topics: ['Algebra', 'Geometry', 'Logarithms', 'Percentages'], color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Physics', topics: ['Kinematics', 'Units', 'Dynamics', 'Vectors'], color: 'bg-sky-100 text-sky-700' },
  { name: 'Chemistry', topics: ['Atomic Structure', 'Acids & Bases', 'Gases', 'Periodic Table'], color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Biology', topics: ['Cell Biology', 'Nutrition in Plants', 'Genetics', 'Physiology'], color: 'bg-green-100 text-green-700' },
];

const q = (id, exam, year, subject, topic, text, options, answer, explanation, difficulty, image) =>
  ({ id, exam, year, subject, topic, text, options, answer, explanation, difficulty, image: image ? diagrams[image] : null });

export const questionBank = [
  q(1, 'JAMB', 2022, 'English', 'Lexis', 'Choose the option nearest in meaning to the word "ephemeral".', ['Short-lived', 'Eternal', 'Beautiful', 'Heavy'], 0, 'Ephemeral describes something that lasts for a very short time.', 'Easy'),
  q(2, 'WAEC', 2021, 'English', 'Grammar', 'Neither of the students ___ present at the assembly.', ['was', 'were', 'are', 'have been'], 0, '"Neither" takes a singular verb, so "was" is correct.', 'Medium'),
  q(3, 'JAMB', 2023, 'English', 'Oral English', 'Choose the word that rhymes with "bear".', ['fare', 'fear', 'far', 'fur'], 0, '"Bear" and "fare" share the /eə/ ending sound.', 'Medium'),
  q(4, 'NECO', 2020, 'English', 'Idioms', 'He has been burning the candle at both ends. This means he has been', ['working or playing too hard', 'saving money', 'wasting candles', 'sleeping early'], 0, 'The idiom means exhausting oneself by doing too much.', 'Easy'),
  q(5, 'JAMB', 2022, 'Mathematics', 'Algebra', 'Solve for x: 2x + 5 = 17.', ['5', '6', '7', '8'], 1, '2x = 17 − 5 = 12, so x = 6.', 'Easy'),
  q(6, 'WAEC', 2023, 'Mathematics', 'Geometry', 'In the diagram, find the value of x.', ['4 cm', '5 cm', '6 cm', '7 cm'], 1, 'By Pythagoras: x² = 3² + 4² = 25, so x = 5 cm.', 'Medium', 'triangle'),
  q(7, 'JAMB', 2021, 'Mathematics', 'Logarithms', 'Evaluate log₂ 32.', ['4', '5', '6', '3'], 1, '2⁵ = 32, therefore log₂ 32 = 5.', 'Medium'),
  q(8, 'NECO', 2022, 'Mathematics', 'Percentages', 'What is 15% of 240?', ['30', '36', '40', '24'], 1, '0.15 × 240 = 36.', 'Easy'),
  q(9, 'JAMB', 2023, 'Physics', 'Kinematics', 'The graph shows the motion of a body. Calculate its acceleration during the first 4 seconds.', ['2 m/s²', '4 m/s²', '5 m/s²', '20 m/s²'], 2, 'Acceleration = change in velocity ÷ time = 20 ÷ 4 = 5 m/s².', 'Medium', 'velocity'),
  q(10, 'WAEC', 2020, 'Physics', 'Units', 'The SI unit of power is the', ['Joule', 'Watt', 'Newton', 'Pascal'], 1, 'Power is energy per unit time, measured in watts.', 'Easy'),
  q(11, 'JAMB', 2022, 'Physics', 'Dynamics', 'A body of mass 5 kg accelerates at 4 m/s². The resultant force is', ['9 N', '1.25 N', '20 N', '0.8 N'], 2, 'F = ma = 5 × 4 = 20 N.', 'Easy'),
  q(12, 'NECO', 2021, 'Physics', 'Vectors', 'Which of the following is a vector quantity?', ['Speed', 'Mass', 'Velocity', 'Energy'], 2, 'Velocity has both magnitude and direction.', 'Easy'),
  q(13, 'WAEC', 2022, 'Chemistry', 'Atomic Structure', 'The atomic number of carbon is', ['4', '6', '8', '12'], 1, 'Carbon has 6 protons, so its atomic number is 6.', 'Easy'),
  q(14, 'JAMB', 2021, 'Chemistry', 'Acids & Bases', 'The pH of a neutral solution at 25°C is', ['0', '14', '7', '1'], 2, 'Neutral solutions have equal H⁺ and OH⁻ concentrations: pH 7.', 'Easy'),
  q(15, 'NECO', 2023, 'Chemistry', 'Gases', 'The gas commonly used in fire extinguishers is', ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Nitrogen dioxide'], 1, 'CO₂ is denser than air and does not support combustion.', 'Medium'),
  q(16, 'JAMB', 2020, 'Chemistry', 'Periodic Table', 'Which of the following is an alkali metal?', ['Calcium', 'Sodium', 'Chlorine', 'Iron'], 1, 'Sodium is in Group 1, the alkali metals.', 'Easy'),
  q(17, 'WAEC', 2021, 'Biology', 'Cell Biology', 'The organelle known as the powerhouse of the cell is the', ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi body'], 2, 'Mitochondria release energy through respiration.', 'Easy'),
  q(18, 'JAMB', 2022, 'Biology', 'Nutrition in Plants', 'The process by which green plants manufacture food is', ['Respiration', 'Photosynthesis', 'Digestion', 'Transpiration'], 1, 'Plants use light, CO₂ and water to produce glucose.', 'Easy'),
  q(19, 'NECO', 2022, 'Biology', 'Genetics', 'Which blood group is the universal donor?', ['A', 'B', 'AB', 'O'], 3, 'Group O red cells lack A and B antigens.', 'Medium'),
  q(20, 'WAEC', 2023, 'Biology', 'Physiology', 'Insulin is produced by the', ['Liver', 'Pancreas', 'Kidney', 'Stomach'], 1, 'Beta cells in the pancreas secrete insulin.', 'Easy'),
];

export const mockExamSets = [
  { id: 'jamb-1', exam: 'JAMB', title: 'JAMB UTME Full Mock 1', subjects: ['English', 'Mathematics', 'Physics', 'Chemistry'], minutes: 20 },
  { id: 'jamb-2', exam: 'JAMB', title: 'JAMB UTME Science Mock', subjects: ['Physics', 'Chemistry', 'Biology', 'English'], minutes: 20 },
  { id: 'waec-1', exam: 'WAEC', title: 'WAEC Core Subjects Mock', subjects: ['English', 'Mathematics', 'Biology'], minutes: 15 },
  { id: 'neco-1', exam: 'NECO', title: 'NECO Practice Mock', subjects: ['English', 'Mathematics', 'Physics'], minutes: 15 },
];

export const plans = [
  { id: 'trial', name: 'Free Trial', price: 0, period: '1 week', blurb: 'Try PrepUp before you pay.', features: ['Full access for 1 week', 'Past questions practice', '2 mock examinations', 'Basic performance report'], cta: 'Start free' },
  { id: 'monthly', name: 'Monthly', price: 2000, period: 'month', blurb: 'Flexible monthly access.', features: ['All past questions', 'Unlimited practice sessions', 'Unlimited mock exams', 'Detailed analytics', 'Answer explanations'], cta: 'Choose Monthly' },
  { id: 'quarterly', name: 'Quarterly', price: 5500, period: '3 months', blurb: 'Best for one exam cycle.',features: [
  'Everything in Monthly',
  '3-month performance tracking',
  'Performance improvement comparisons',
  'Weak-topic recommendations',
  'Personalised study recommendations',
  'Printable result reports',
  'Priority support'
], cta: 'Choose Quarterly', popular: true },
  { id: 'school', name: 'School', price: null, period: 'custom', blurb: 'For schools and tutorial centres.', features: ['Bulk student accounts', 'Teacher dashboard', 'Class performance reports', 'Dedicated onboarding'], cta: 'Contact us' },
];

export const faqs = [
  { q: 'Is PrepUp free to try?', a: 'Yes. New students get a 1-week free trial before choosing a paid plan.' },
  { q: 'Which examinations are supported?', a: 'JAMB UTME, WAEC SSCE and NECO SSCE are available, with Post-UTME being prepared.' },
  { q: 'Can I use PrepUp on my phone?', a: 'Yes. The whole platform, including the CBT interface, works on phones, tablets and computers.' },
  { q: 'Do you offer plans for schools?', a: 'Yes. Contact us for bulk accounts and teacher reporting.' },
  { q: 'Are answers explained?', a: 'Every question includes an explanation so you can learn from your mistakes.' },
];

// ---------- Student demo ----------
export const studentStats = { questionsAnswered: 486, avgScore: 72, mocksTaken: 6, streak: 9 };
export const subjectProgress = [
  { subject: 'English', score: 78, done: 120, total: 180 },
  { subject: 'Mathematics', score: 64, done: 95, total: 200 },
  { subject: 'Physics', score: 70, done: 80, total: 160 },
  { subject: 'Chemistry', score: 81, done: 110, total: 150 },
  { subject: 'Biology', score: 69, done: 81, total: 140 },
];
export const recentActivity = [
  { id: 1, text: 'Completed JAMB Mathematics practice', meta: '18/25 correct', when: '2 hours ago', tone: 'success' },
  { id: 2, text: 'Started JAMB UTME Full Mock 1', meta: 'Not finished', when: 'Yesterday', tone: 'warning' },
  { id: 3, text: 'Reviewed WAEC Chemistry 2022 past questions', meta: '30 questions', when: '2 days ago', tone: 'brand' },
  { id: 4, text: 'Completed NECO English practice', meta: '21/25 correct', when: '3 days ago', tone: 'success' },
];
export const resultsHistory = [
  { id: 'r1', title: 'JAMB UTME Full Mock 1', exam: 'JAMB', date: '24 Nov 2026', score: 68, total: 100, minutes: 108 },
  { id: 'r2', title: 'WAEC Core Subjects Mock', exam: 'WAEC', date: '19 Nov 2026', score: 74, total: 100, minutes: 81 },
  { id: 'r3', title: 'JAMB Science Mock', exam: 'JAMB', date: '12 Nov 2026', score: 71, total: 100, minutes: 112 },
  { id: 'r4', title: 'NECO Practice Mock', exam: 'NECO', date: '05 Nov 2026', score: 63, total: 100, minutes: 85 },
];
export const weakTopics = [
  { topic: 'Logarithms', subject: 'Mathematics', score: 45 },
  { topic: 'Vectors', subject: 'Physics', score: 52 },
  { topic: 'Genetics', subject: 'Biology', score: 58 },
];

// ---------- Admin demo ----------
export const adminStudents = [
  ['Chinedu Okafor', 'chinedu.o@example.com', 'JAMB', 'Quarterly', 'Active', '12 Nov 2026'],
  ['Aisha Bello', 'aisha.b@example.com', 'WAEC', 'Monthly', 'Active', '14 Nov 2026'],
  ['Tunde Adeyemi', 'tunde.a@example.com', 'JAMB', 'Free Trial', 'Trial', '20 Nov 2026'],
  ['Ngozi Eze', 'ngozi.e@example.com', 'NECO', 'Monthly', 'Expired', '02 Oct 2026'],
  ['Ibrahim Musa', 'ibrahim.m@example.com', 'JAMB', 'Quarterly', 'Active', '18 Oct 2026'],
  ['Folake Johnson', 'folake.j@example.com', 'WAEC', 'Free Trial', 'Trial', '24 Nov 2026'],
  ['Emeka Nwosu', 'emeka.n@example.com', 'JAMB', 'Monthly', 'Active', '01 Nov 2026'],
  ['Zainab Yusuf', 'zainab.y@example.com', 'NECO', 'Free Trial', 'Trial', '26 Nov 2026'],
  ['Segun Balogun', 'segun.b@example.com', 'WAEC', 'Monthly', 'Suspended', '09 Sep 2026'],
  ['Blessing Udo', 'blessing.u@example.com', 'JAMB', 'Quarterly', 'Active', '05 Nov 2026'],
].map((r, i) => ({ id: i + 1, name: r[0], email: r[1], exam: r[2], plan: r[3], status: r[4], joined: r[5] }));

export const adminPayments = [
  ['PAY-1042', 'Chinedu Okafor', 7500, 'Card', 'Successful', '12 Nov 2026'],
  ['PAY-1043', 'Aisha Bello', 3000, 'Bank transfer', 'Successful', '14 Nov 2026'],
  ['PAY-1044', 'Ibrahim Musa', 7500, 'Card', 'Successful', '18 Oct 2026'],
  ['PAY-1045', 'Emeka Nwosu', 3000, 'Card', 'Pending', '01 Nov 2026'],
  ['PAY-1046', 'Segun Balogun', 3000, 'Card', 'Failed', '09 Sep 2026'],
  ['PAY-1047', 'Blessing Udo', 7500, 'Bank transfer', 'Successful', '05 Nov 2026'],
].map((r) => ({ id: r[0], student: r[1], amount: r[2], method: r[3], status: r[4], date: r[5] }));

export const revenueData = [
  { month: 'Jun', revenue: 42000 }, { month: 'Jul', revenue: 58000 }, { month: 'Aug', revenue: 91000 },
  { month: 'Sep', revenue: 124000 }, { month: 'Oct', revenue: 156000 }, { month: 'Nov', revenue: 189000 },
];
export const signupData = [
  { month: 'Jun', signups: 18 }, { month: 'Jul', signups: 34 }, { month: 'Aug', signups: 61 },
  { month: 'Sep', signups: 88 }, { month: 'Oct', signups: 112 }, { month: 'Nov', signups: 140 },
];
export const adminPartners = [
  ['Bright Minds Tutorials', 'Ikeja, Lagos', 'BRIGHT10', 24, 36000, 'Active'],
  ['Elite Scholars Academy', 'Abeokuta, Ogun', 'ELITE10', 17, 25500, 'Active'],
  ['Mrs. Adaobi (Teacher)', 'Enugu', 'ADAOBI10', 9, 13500, 'Active'],
  ['Campus Reps Ibadan', 'Ibadan, Oyo', 'CAMPUS10', 6, 9000, 'Pending'],
].map((r, i) => ({ id: i + 1, name: r[0], location: r[1], code: r[2], referrals: r[3], earned: r[4], status: r[5] }));

export const examsAdmin = [
  { id: 1, name: 'JAMB UTME', subjects: 5, questions: 0, status: 'Published' },
  { id: 2, name: 'WAEC SSCE', subjects: 5, questions: 0, status: 'Published' },
  { id: 3, name: 'NECO SSCE', subjects: 5, questions: 0, status: 'Published' },
  { id: 4, name: 'Post-UTME', subjects: 2, questions: 0, status: 'Draft' },
];

// ---------- Partner demo ----------
export const partnerReferrals = [
  ['Tola A.', '12 Nov 2026', 'Quarterly', 'Converted', 750],
  ['Kelechi O.', '14 Nov 2026', 'Monthly', 'Converted', 300],
  ['Hauwa S.', '17 Nov 2026', 'Free Trial', 'Trial', 0],
  ['Daniel E.', '19 Nov 2026', 'Quarterly', 'Converted', 750],
  ['Funmi B.', '22 Nov 2026', 'Free Trial', 'Trial', 0],
  ['Yakubu M.', '25 Nov 2026', 'Monthly', 'Converted', 300],
  ['Precious N.', '27 Nov 2026', 'Free Trial', 'Expired', 0],
].map((r, i) => ({ id: i + 1, name: r[0], date: r[1], plan: r[2], status: r[3], commission: r[4] }));
export const partnerEarnings = [
  { month: 'Jun', amount: 4500 }, { month: 'Jul', amount: 7800 }, { month: 'Aug', amount: 12000 },
  { month: 'Sep', amount: 15300 }, { month: 'Oct', amount: 21000 }, { month: 'Nov', amount: 26400 },
];
export const partnerWithdrawals = [
  { id: 'WD-201', amount: 20000, bank: 'GTBank ••••4821', status: 'Paid', date: '02 Nov 2026' },
  { id: 'WD-188', amount: 15000, bank: 'GTBank ••••4821', status: 'Paid', date: '05 Oct 2026' },
  { id: 'WD-170', amount: 8000, bank: 'GTBank ••••4821', status: 'Paid', date: '04 Sep 2026' },
];
