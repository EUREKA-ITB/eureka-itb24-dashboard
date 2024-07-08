import { Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { buttonVariants } from '-/components/shadcn-ui/button';
import { Input } from '-/components/shadcn-ui/input';
import { Label } from '-/components/shadcn-ui/label';
import { cn } from '-/lib/utils/shadcn-utils';

export const LoginForm = () => {
  return (
    <div className="w-full flex flex-col gap-2 relative">
      <FormItem label="E-mail" name="email">
        <Input
          required
          autoComplete="email"
          id="email"
          name="email"
          placeholder="Enter your email here"
          type="email"
        />
      </FormItem>

      <FormItem
        className="flex flex-col gap-0"
        label="Password"
        name="password"
        customLabel={
          <div className="flex items-center justify-between w-full">
            <Label htmlFor="password">Password</Label>
            <Link
              href="/forgot-password"
              tabIndex={-1}
              className={cn(
                buttonVariants({ variant: 'link' }),
                'text-xs self-end px-0 text-neutral-500 hover:text-foreground',
              )}
            >
              Forgot your password?
            </Link>
          </div>
        }
      >
        <Input
          required
          autoComplete="current-password"
          id="password"
          name="password"
          placeholder="Enter your password here"
          type="password"
        />
      </FormItem>

      <ActionSubmitButton
        className="w-full"
        loadingChildren={
          <div className="flex items-center gap-2">
            <Loader2Icon className="animate-spin" size={12} />
            Signing in...
          </div>
        }
      >
        Sign in
      </ActionSubmitButton>
    </div>
  );
};
