'use client';

import { Loader2Icon, LogOutIcon } from 'lucide-react';
import React from 'react';

import { logOut } from '-/lib/repositories/log-out-action';

import { ActionSubmitButton } from './action-submit-button';
import { type ButtonProps } from './shadcn-ui/button';

interface LogOutButtonProps extends ButtonProps {
  text?: string;
}

export const LogOutButton = (props: LogOutButtonProps) => {
  return (
    <form action={logOut}>
      <ActionSubmitButton
        {...props}
        className="shrink-0"
        loadingChildren={<Loader2Icon className="animate-spin" size={12} />}
        size={props.text ? 'default' : 'icon'}
        variant="destructive"
      >
        {props.text ? props.text : null} <LogOutIcon size={12} />
      </ActionSubmitButton>
    </form>
  );
};
