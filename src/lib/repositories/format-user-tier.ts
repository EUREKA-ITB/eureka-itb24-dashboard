import type { TUserTierEnum } from '../types/user';

export const formatUserTier = (tier?: TUserTierEnum) => {
  if (!tier) return '???';

  switch (tier) {
    case 'sma':
      return `${tier.toUpperCase()}/MA`;
    case 'pt':
      return tier.toUpperCase();
    default:
      return tier.charAt(0).toUpperCase() + tier.slice(1);
  }
};
