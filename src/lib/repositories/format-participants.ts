import type { TInsertOlympiadTeams } from '../types/teams';

export const formatParticipants = (
  formData: FormData,
): TInsertOlympiadTeams => {
  return {
    id: formData.get('id') as string,
    identityNumber: formData.get('identityNumber') as string,
    fullName: formData.get('fullName') as string | null,
    institution: formData.get('institution') as string | null,
    phoneNumber: formData.get('phoneNumber') as string | null,
    twibbonLink: formData.get('twibbonLink') as string | null,
  };
};
