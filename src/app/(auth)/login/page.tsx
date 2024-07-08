import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { cn } from '-/lib/utils/shadcn-utils';

import { Copyright } from '../_components/copyright';

import { LoginForm } from './_components/forms/login/login-form';
import { LoginFormContainer } from './_components/forms/login/login-form-container';
import { PageHeader } from './_components/page-header';
import { SectionTitle } from './_components/section-title';

const LoginPage = () => {
  return (
    <LoginFormContainer className="relative">
      <PageHeader />

      <div className="flex flex-col gap-6 w-full flex-grow justify-center py-12">
        <SectionTitle />

        <div className="flex flex-col gap-3">
          <LoginForm />
          <Link
            className={cn(buttonVariants({ variant: 'secondary' }), 'w-full')}
            href="/register"
          >
            Create an account
          </Link>
        </div>
      </div>

      <Copyright />
    </LoginFormContainer>
  );
};

export default LoginPage;
