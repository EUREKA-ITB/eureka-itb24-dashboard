import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Input } from '-/components/shadcn-ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '-/components/shadcn-ui/select';

export const RegisterForm = () => {
  return (
    <div className="w-full flex flex-col gap-4 relative">
      <FormItem label="Full name" name="fullName">
        <Input
          required
          autoComplete="name"
          id="fullName"
          name="fullName"
          placeholder="Example: Johnny"
          type="text"
        />
      </FormItem>

      <div className="grid grid-cols-[60%_40%] gap-2">
        <FormItem label="School / Institution" name="institution">
          <Input
            required
            autoComplete="off"
            id="institution"
            name="institution"
            placeholder="Example: SMA Negeri 1 New York"
            type="text"
          />
        </FormItem>

        <FormItem label="Level" name="tier">
          <Select required name="tier">
            <SelectTrigger className="w-full" id="tier" name="tier">
              <SelectValue placeholder="-" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pt">Mahasiswa/i</SelectItem>
              <SelectItem value="sma">SMA/MA</SelectItem>
            </SelectContent>
          </Select>
        </FormItem>
      </div>

      <FormItem label="Identity number (NISN/NIM)" name="identityNumber">
        <Input
          required
          autoComplete="off"
          id="identityNumber"
          name="identityNumber"
          placeholder="You can use your NISN / NIM"
          type="text"
        />
      </FormItem>

      <FormItem label="E-mail" name="email">
        <Input
          required
          autoComplete="email"
          id="email"
          name="email"
          placeholder="Example: johnny@gmail.com"
          type="email"
        />
      </FormItem>

      <div className="flex items-center xs:gap-2 xs:flex-row flex-col gap-3">
        <FormItem label="Password" name="password">
          <Input
            required
            autoComplete="current-password"
            id="password"
            name="password"
            placeholder="Create your password"
            type="password"
          />
        </FormItem>

        <FormItem label="Confirm password" name="confirmPassword">
          <Input
            required
            autoComplete="new-password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            type="password"
          />
        </FormItem>
      </div>

      <ActionSubmitButton
        className="w-full"
        loadingChildren={
          <div className="flex items-center gap-2">
            <Loader2Icon className="animate-spin" size={12} />
            Creating your account...
          </div>
        }
      >
        Create your account
      </ActionSubmitButton>
    </div>
  );
};
