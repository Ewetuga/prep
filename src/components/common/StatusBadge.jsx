import Badge from './Badge';

const map = {
  Active: 'success', Successful: 'success', Paid: 'success', Converted: 'success', Published: 'success', Available: 'success',
  Trial: 'brand', Pending: 'warning', Draft: 'warning', 'Coming soon': 'warning',
  Expired: 'neutral', Failed: 'danger', Suspended: 'danger', Easy: 'success', Medium: 'warning', Hard: 'danger',
};
export default function StatusBadge({ status }) {
  return <Badge tone={map[status] || 'neutral'}>{status}</Badge>;
}
