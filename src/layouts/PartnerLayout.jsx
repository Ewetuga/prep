import DashboardShell from '../components/navigation/DashboardShell';
import { partnerNav } from '../data/navigation';

export default function PartnerLayout() {
  return <DashboardShell nav={partnerNav} roleLabel="Partner area" homePath="/partner" />;
}
