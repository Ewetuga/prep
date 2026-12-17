import toast from 'react-hot-toast';
import { CalendarClock, Receipt } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import PricingCards from '../../components/cards/PricingCards';
import EmptyState from '../../components/common/EmptyState';
import { plans } from '../../data/mock';
import { useAuth } from '../../context/AuthContext';
export default function Subscription() {
const { user, updateUser } = useAuth();
  const currentPlan = plans.find((plan) => plan.id === user?.plan);
const isFreeTrial = user?.plan === 'trial';
const hasUsedTrial = Boolean(user?.trialStartedAt);
const paymentPending = user?.paymentStatus === 'pending';
  const trialEndsAt = user?.trialEndsAt ? new Date(user.trialEndsAt) : null;
const now = new Date();

const daysRemaining = trialEndsAt
  ? Math.max(0, Math.ceil((trialEndsAt - now) / (1000 * 60 * 60 * 24)))
  : 0;
const trialExpired = isFreeTrial && (!trialEndsAt || now >= trialEndsAt);

const daysUsed = Math.min(7, Math.max(0, 7 - daysRemaining));
const progress = (daysUsed / 7) * 100;
  return (
    <div className="container-page">
      <PageHeader title="Subscription" subtitle="Manage your plan. Payments are not connected in this preview." />
   <Card className="mb-6">
  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-start gap-4">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-light text-brand">
        <CalendarClock className="h-6 w-6" />
      </span>

      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-lg">
            {currentPlan?.name || 'No plan selected'}
          </h3>

          <Badge tone={paymentPending ? 'warning' : trialExpired ? 'danger' : 'success'}>
            {paymentPending ? 'Payment pending' : trialExpired ? 'Expired' : 'Active'}
          </Badge>
        </div>

        {isFreeTrial ? (
          <>
            <p className="text-sm text-ink-muted">
              {trialExpired
                ? 'Your 7-day free trial has ended.'
                : `${daysRemaining} of 7 days remaining`}
            </p>

            {trialEndsAt && (
              <p className="mt-1 text-xs text-ink-muted">
                Trial ends: {trialEndsAt.toLocaleDateString()}
              </p>
            )}
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-muted">
      {paymentPending
  ? `₦${currentPlan?.price?.toLocaleString()} / ${currentPlan?.period}. Complete payment to activate your subscription.`
  : `₦${currentPlan?.price?.toLocaleString()} / ${currentPlan?.period} subscription`}
          </p>
        )}
      </div>
    </div>
{currentPlan?.features?.length > 0 && (
  <div className="mt-3">
    <p className="text-sm font-medium text-ink">Plan features</p>
    <ul className="mt-2 space-y-1">
      {currentPlan.features.map((feature) => (
        <li key={feature} className="text-sm text-ink-muted">
          • {feature}
        </li>
      ))}
    </ul>
  </div>
)}
    {isFreeTrial && (
      <div className="w-full sm:w-64">
        <ProgressBar value={progress} />
        <p className="mt-1 text-right text-xs text-ink-muted">
          {trialExpired ? 'Trial completed' : `${daysRemaining} days remaining`}
        </p>
      </div>
    )}
  </div>
</Card>
      <h4 className="mb-3">Upgrade your plan</h4>
      <PricingCards list={plans.filter((p) => p.id !== 'school')} currentId={user?.plan}onSelect={(p) => {
  if (p.id === 'trial' && hasUsedTrial) {
    toast.error('You have already used your free trial.');
    return;
  }

  const confirmed = window.confirm(
    `Are you sure you want to switch to the ${p.name} plan?`
  );

  if (!confirmed) return;

 const now = new Date();
const trialEndsAt = new Date(now);
trialEndsAt.setDate(trialEndsAt.getDate() + 7);

updateUser({
  plan: p.id,
  subscriptionStatus: p.id === 'trial' ? 'active' : 'pending',
  paymentStatus: p.id === 'trial' ? 'not_required' : 'pending',
  ...(p.id === 'trial'
    ? {
        trialStartedAt: now.toISOString(),
        trialEndsAt: trialEndsAt.toISOString(),
      }
    : {}),
});

  toast.success(
    p.id === 'trial'
      ? 'Free trial selected.'
      : `${p.name} selected. Payment is pending.`
  );
}}/>
      <h4 className="mb-3 mt-8">Billing history</h4>
      <EmptyState icon={Receipt} title="No payments yet" description="Your receipts will appear here after your first payment." />
    </div>
  );
}
