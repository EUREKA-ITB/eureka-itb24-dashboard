import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Input } from '-/components/shadcn-ui/input';

export const ResetPasswordForm = ({ userId }: { userId: string }) => {
  return (
    <div className="w-full flex flex-col gap-4 relative">
      <FormItem className="flex flex-col gap-2" label="Reset code" name="code">
        <Input
          required
          autoComplete="off"
          id="code"
          name="code"
          placeholder="Reset code can be obtained from your email"
          type="text"
        />
      </FormItem>

      <FormItem
        className="flex flex-col gap-2"
        label="New password"
        name="newPassword"
      >
        <Input
          required
          autoComplete="current-password"
          id="newPassword"
          name="newPassword"
          placeholder="Enter your new password here"
          type="password"
        />
      </FormItem>

      <FormItem
        className="flex flex-col gap-2"
        label="Confirm password"
        name="confirmPassword"
      >
        <Input
          required
          autoComplete="new-password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm your new password"
          type="password"
        />
      </FormItem>

      <FormItem className="hidden flex-col gap-2" label="User ID" name="userId">
        <Input
          aria-hidden
          hidden
          required
          id="userId"
          name="userId"
          type="text"
          value={userId}
        />
      </FormItem>

      <ActionSubmitButton
        className="w-full"
        loadingChildren={
          <div className="flex items-center gap-2">
            <Loader2Icon className="animate-spin" size={12} />
            Changing your password...
          </div>
        }
      >
        Change password
      </ActionSubmitButton>
    </div>
  );
};
