import React from 'react';

import { Copyright } from '../_components/copyright';

import { RegisterForm } from './_components/forms/register/register-form';
import { RegisterFormContainer } from './_components/forms/register/register-form-container';
import { PageHeader } from './_components/page-header';
import { SectionTitle } from './_components/section-title';

const RegisterPage = () => {
  return (
    <RegisterFormContainer className="relative">
      <PageHeader />

      <div className="flex flex-col gap-6 w-full flex-grow justify-center py-12">
        <SectionTitle />
        <RegisterForm />
      </div>

      <Copyright />
    </RegisterFormContainer>
  );
};

export default RegisterPage;
