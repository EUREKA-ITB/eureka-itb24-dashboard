'use client';

import { useLoginAction } from '../../../_hooks/use-login-action';

export const LoginFormContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { action } = useLoginAction();

  return (
    <form
      action={action}
      className="space-y-3 size-full flex items-center justify-center flex-col p-16 max-w-lg"
    >
      {children}
    </form>
  );
};
