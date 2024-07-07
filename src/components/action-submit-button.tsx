'use client';

import { useFormStatus } from 'react-dom';

import { Button, type ButtonProps } from '-/components/shadcn-ui/button';

interface ActionSubmitButtonProps extends ButtonProps {
  loadingChildren: string;
  children: string;
}

export const ActionSubmitButton = (props: ActionSubmitButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <Button {...props} disabled={pending} type="submit">
      {pending ? props.loadingChildren : props.children}
    </Button>
  );
};
