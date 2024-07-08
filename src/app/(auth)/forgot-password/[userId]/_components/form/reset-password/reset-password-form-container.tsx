'use client';

import { cn } from '-/lib/utils/shadcn-utils';

import { useResetPasswordAction } from '../../../_hooks/use-reset-password-action';

export const ResetPasswordFormContainer = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { action } = useResetPasswordAction();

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
