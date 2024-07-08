import type { TInsertUser } from '-/lib/types/user';

export const formatRegisterPayload = (formData: FormData) => {
  return {
    email: formData.get('email') as TInsertUser['email'],
    fullName: formData.get('fullName') as TInsertUser['fullName'],
    tier: formData.get('tier') as TInsertUser['tier'],
    institution: formData.get('institution') as TInsertUser['institution'],
    identityNumber: formData.get('identityNumber') as string,
  };
};
