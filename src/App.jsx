import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';
import PartnerLayout from './layouts/PartnerLayout';
import NotFound from './pages/NotFound';
import DesignSystem from './pages/DesignSystem';
import CbtExam from './pages/student/CbtExam';

import Home from './pages/public/Home';
import About from './pages/public/About';
import Features from './pages/public/Features';
import PublicExaminations from './pages/public/Examinations';
import Pricing from './pages/public/Pricing';
import Contact from './pages/public/Contact';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

import StudentOverview from './pages/student/Overview';
import PastQuestions from './pages/student/PastQuestions';
import Practice from './pages/student/Practice';
import MockExams from './pages/student/MockExams';
import Results from './pages/student/Results';
import Performance from './pages/student/Performance';
import Subscription from './pages/student/Subscription';
import Profile from './pages/student/Profile';
import StudentSettings from './pages/student/Settings';

import AdminOverview from './pages/admin/Overview';
import AdminQuestions from './pages/admin/Questions';
import AdminSubjects from './pages/admin/Subjects';
import AdminExamYears from './pages/admin/ExamYears';
import AdminExaminations from './pages/admin/Examinations';
import AdminStudents from './pages/admin/Students';
import AdminSubscriptions from './pages/admin/Subscriptions';
import AdminPayments from './pages/admin/Payments';
import AdminPartners from './pages/admin/Partners';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

import PartnerOverview from './pages/partner/Overview';
import Referrals from './pages/partner/Referrals';
import Earnings from './pages/partner/Earnings';
import Withdrawals from './pages/partner/Withdrawals';
import PartnerSettings from './pages/partner/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/examinations" element={<PublicExaminations />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/design-system" element={<DesignSystem />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route path="/cbt/:mode" element={<CbtExam />} />

      <Route path="/dashboard" element={<StudentLayout />}>
        <Route index element={<StudentOverview />} />
        <Route path="past-questions" element={<PastQuestions />} />
        <Route path="practice" element={<Practice />} />
        <Route path="mock-exams" element={<MockExams />} />
        <Route path="results" element={<Results />} />
        <Route path="performance" element={<Performance />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<StudentSettings />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="questions" element={<AdminQuestions />} />
        <Route path="subjects" element={<AdminSubjects />} />
        <Route path="exam-years" element={<AdminExamYears />} />
        <Route path="examinations" element={<AdminExaminations />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="subscriptions" element={<AdminSubscriptions />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="partners" element={<AdminPartners />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="/partner" element={<PartnerLayout />}>
        <Route index element={<PartnerOverview />} />
        <Route path="referrals" element={<Referrals />} />
        <Route path="earnings" element={<Earnings />} />
        <Route path="withdrawals" element={<Withdrawals />} />
        <Route path="settings" element={<PartnerSettings />} />
      </Route>

      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
