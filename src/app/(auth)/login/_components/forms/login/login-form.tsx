import Link from 'next/link';
import React from 'react';

import { FormItem } from '-/components/form-item';
import { buttonVariants } from '-/components/shadcn-ui/button';
import { Input } from '-/components/shadcn-ui/input';
import { Label } from '-/components/shadcn-ui/label';

export const LoginForm = () => {
  return (
    <>
      <FormItem label="Username" name="username">
        <Input name="username" placeholder="Enter your username here" />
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
              className={buttonVariants({
                variant: 'link',
                className:
                  'text-xs self-end px-0 text-neutral-500 hover:text-foreground',
              })}
            >
              Forgot your password?
            </Link>
          </div>
        }
      >
        <Input
          name="password"
          placeholder="Enter your password here"
          type="password"
        />
      </FormItem>
    </>
  );
};
