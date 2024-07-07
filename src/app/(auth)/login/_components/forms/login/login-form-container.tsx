'use client';

import { cn } from '-/lib/utils/shadcn-utils';

import { useLoginAction } from '../../../_hooks/use-login-action';

export const LoginFormContainer = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { action } = useLoginAction();

  return (
    <form
      action={action}
      className={cn(
        'space-y-3 size-full flex items-center justify-center flex-col p-16 max-w-lg',
        className,
      )}
    >
      {children}
    </form>
  );
};
