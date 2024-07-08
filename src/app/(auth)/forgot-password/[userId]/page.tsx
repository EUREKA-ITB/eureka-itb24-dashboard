import React from 'react';

import { Copyright } from '../../_components/copyright';

import { ResetPasswordForm } from './_components/form/reset-password/reset-password-form';
import { ResetPasswordFormContainer } from './_components/form/reset-password/reset-password-form-container';
import { PageHeader } from './_components/page-header';
import { SectionTitle } from './_components/section-title';

const ForgotPasswordUserIdPage = ({
  params,
}: {
  params: { userId: string };
}) => {
  return (
    <ResetPasswordFormContainer className="relative">
      <PageHeader />

      <div className="flex flex-col gap-6 w-full flex-grow justify-center py-12">
        <SectionTitle />
        <ResetPasswordForm userId={params.userId} />
      </div>

      <Copyright />
    </ResetPasswordFormContainer>
  );
};

export default ForgotPasswordUserIdPage;
