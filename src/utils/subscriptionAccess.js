
const subscriptionLevels = {
  trial: 1,
  monthly: 2,
  quarterly: 3,
};

export function getSubscriptionLevel(user) {
  if (!user) return 0;

  // Temporary local preview mode for testing subscription features.
  if (user.previewPlan === true) {
    return subscriptionLevels[user.plan] || 0;
  }

  if (user.subscriptionStatus !== 'active') {
    return 0;
  }

  if (
    user.plan !== 'trial' &&
    user.paymentStatus !== 'successful'
  ) {
    return 0;
  }

  return subscriptionLevels[user.plan] || 0;
}

export function hasSubscriptionAccess(user, requiredLevel) {
  return getSubscriptionLevel(user) >= requiredLevel;
}
