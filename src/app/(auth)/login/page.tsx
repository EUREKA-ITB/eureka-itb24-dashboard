import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';

import { LoginForm } from './_components/forms/login/login-form';
import { LoginFormContainer } from './_components/forms/login/login-form-container';

const LoginPage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-screen place-items-center">
      <div className="hidden md:flex size-full p-16">tes</div>

      <LoginFormContainer>
        <LoginForm />

        <ActionSubmitButton
          className="w-full"
          loadingChildren="Signing you in..."
        >
          Sign in
        </ActionSubmitButton>
      </LoginFormContainer>
    </div>
  );
};

export default LoginPage;
