'use client';

import { cn } from '-/lib/utils/shadcn-utils';

import { useForgotPassAction } from '../../../_hooks/use-forgot-pass-action';

export const ForgotPasswordFormContainer = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { action } = useForgotPassAction();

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
