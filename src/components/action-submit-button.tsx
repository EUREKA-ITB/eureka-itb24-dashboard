'use client';

import { useFormStatus } from 'react-dom';

import { Button, type ButtonProps } from '-/components/shadcn-ui/button';

interface ActionSubmitButtonProps extends ButtonProps {
  loadingChildren: React.ReactNode;
  children: React.ReactNode;
}

export const ActionSubmitButton = ({
  loadingChildren,
  children,
  ...props
}: ActionSubmitButtonProps) => {
  const { pending } = useFormStatus();

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (pending) {
      event.preventDefault();
    }
  };

  return (
    <Button
      {...props}
      aria-disabled={pending}
      disabled={pending}
      type="submit"
      onClick={handleClick}
    >
      {pending ? loadingChildren : children}
    </Button>
  );
};
