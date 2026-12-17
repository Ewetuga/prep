import DashboardShell from '../components/navigation/DashboardShell';
import { adminNav } from '../data/navigation';

export default function AdminLayout() {
  return <DashboardShell nav={adminNav} roleLabel="Admin area" homePath="/admin" />;
}
