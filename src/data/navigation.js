import {
  LayoutDashboard, FileText, PenLine, Timer, ClipboardCheck, LineChart, CreditCard, User, Settings,
  HelpCircle, BookOpen, GraduationCap, Users, Wallet, BarChart3, Handshake, Link2, Banknote, ArrowDownToLine,  CalendarDays,
} from 'lucide-react';

export const publicNav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/examinations', label: 'Examinations' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

export const studentNav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/past-questions', label: 'Past Questions', icon: FileText },
  { to: '/dashboard/practice', label: 'Practice', icon: PenLine },
  { to: '/dashboard/mock-exams', label: 'Mock Exams', icon: Timer },
  { to: '/dashboard/results', label: 'Results', icon: ClipboardCheck },
  { to: '/dashboard/performance', label: 'Performance', icon: LineChart },
  { to: '/dashboard/subscription', label: 'Subscription', icon: CreditCard },
  { to: '/dashboard/profile', label: 'Profile', icon: User },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const adminNav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/questions', label: 'Questions', icon: HelpCircle },
  { to: '/admin/subjects', label: 'Subjects', icon: BookOpen },
  { to: '/admin/exam-years', label: 'Exam Years', icon: CalendarDays },
  { to: '/admin/examinations', label: 'Examinations', icon: GraduationCap },
  { to: '/admin/students', label: 'Students', icon: Users },
  { to: '/admin/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { to: '/admin/payments', label: 'Payments', icon: Wallet },
  { to: '/admin/partners', label: 'Partners', icon: Handshake },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export const partnerNav = [
  { to: '/partner', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/partner/referrals', label: 'Referrals', icon: Link2 },
  { to: '/partner/earnings', label: 'Earnings', icon: Banknote },
  { to: '/partner/withdrawals', label: 'Withdrawals', icon: ArrowDownToLine },
  { to: '/partner/settings', label: 'Settings', icon: Settings },
];
