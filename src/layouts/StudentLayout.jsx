import DashboardShell from '../components/navigation/DashboardShell';
import { studentNav } from '../data/navigation';

export default function StudentLayout() {
  return <DashboardShell nav={studentNav} roleLabel="Student area" homePath="/dashboard" />;
}
