import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { cn } from '-/lib/utils/shadcn-utils';

import { Copyright } from '../_components/copyright';

import { ForgotPasswordForm } from './_components/form/forgot-password/forgot-password-form';
import { ForgotPasswordFormContainer } from './_components/form/forgot-password/forgot-password-form-container';
import { PageHeader } from './_components/page-header';
import { SectionTitle } from './_components/section-title';

const ForgotPasswordPage = () => {
  return (
    <ForgotPasswordFormContainer className="relative">
      <PageHeader />

      <div className="flex flex-col gap-8 w-full">
        <SectionTitle />
        <ForgotPasswordForm />
      </div>

      <Link
        className={cn(buttonVariants({ variant: 'secondary' }), 'w-full')}
        href="/register"
      >
        Create an account
      </Link>

      <Copyright />
    </ForgotPasswordFormContainer>
  );
};

export default ForgotPasswordPage;
