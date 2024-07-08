import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Input } from '-/components/shadcn-ui/input';

export const ForgotPasswordForm = () => {
  return (
    <div className="w-full flex flex-col gap-4 relative">
      <FormItem label="E-mail" name="email">
        <Input
          required
          autoComplete="email"
          id="email"
          name="email"
          placeholder="We'll send a code to reset your password"
          type="email"
        />
      </FormItem>

      <ActionSubmitButton
        className="w-full"
        loadingChildren={
          <div className="flex items-center gap-2">
            <Loader2Icon className="animate-spin" size={12} />
            Sending you an email...
          </div>
        }
      >
        Send email
      </ActionSubmitButton>
    </div>
  );
};
