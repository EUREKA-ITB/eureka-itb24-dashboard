import type React from 'react';

import { cn } from '-/lib/utils/shadcn-utils';

import { Label } from './shadcn-ui/label';

interface FormItemProps {
  name: string;
  label: string;
  customLabel?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormItem = (props: FormItemProps) => {
  return (
    <div className={cn('flex flex-col gap-2 w-full', props.className)}>
      {props.customLabel ?? <Label htmlFor={props.name}>{props.label}</Label>}
      {props.children}
    </div>
  );
};
