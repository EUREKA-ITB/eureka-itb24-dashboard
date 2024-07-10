import type { TInsertScientificWritingMembers } from '../types/teams';

export const formatMembersData = (
  formData: FormData,
): TInsertScientificWritingMembers => {
  return {
    teamId: formData.get('teamId') as string,
    identityNumber: formData.get('identityNumber') as string,
    fullName: formData.get('fullName') as string | null,
    institution: formData.get('institution') as string | null,
    phoneNumber: formData.get('phoneNumber') as string | null,
    twibbonLink: formData.get('twibbonLink') as string | null,
  };
};
