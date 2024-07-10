import type { TSelectOlympiadParticipants } from '../types/teams';

export const formatStatus = (
  status: TSelectOlympiadParticipants['paymentStatus'],
) => {
  switch (status) {
    case 'accepted':
      return 'Verified';
    case 'empty':
      return 'Not sent';
    case 'rejected':
      return 'Rejected';
    case 'review':
      return 'In review';
  }
};
