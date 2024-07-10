import type { BadgeProps } from '-/components/shadcn-ui/badge';

import type { TSelectOlympiadParticipants } from '../types/teams';

export const getStatusVariant = (
  status: TSelectOlympiadParticipants['paymentStatus'],
): BadgeProps['variant'] => {
  switch (status) {
    case 'empty':
      return 'destructive';
    case 'rejected':
      return 'destructive';
    case 'accepted':
      return 'success';
    case 'review':
      return 'warning';
  }
};
