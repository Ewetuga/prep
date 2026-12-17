import DataListPage from '../../components/dashboard/DataListPage';
import StatusBadge from '../../components/common/StatusBadge';
import { partnerReferrals } from '../../data/mock';
import { naira } from '../../utils/validators';

export default function Referrals() {
  return <DataListPage title="Referrals" subtitle="Students who signed up with your link (sample)." rows={partnerReferrals} searchKeys={['name', 'plan']} statusKey="status" statusOptions={['Converted', 'Trial', 'Expired']}
    columns={[{ key: 'name', header: 'Student' }, { key: 'date', header: 'Signed up' }, { key: 'plan', header: 'Plan' }, { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }, { key: 'commission', header: 'Commission', render: (r) => naira(r.commission) }]} />;
}
