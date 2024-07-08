'use client';

import { cn } from '-/lib/utils/shadcn-utils';

import { useRegisterAction } from '../../../_hooks/use-register-action';

export const RegisterFormContainer = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { action } = useRegisterAction();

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
