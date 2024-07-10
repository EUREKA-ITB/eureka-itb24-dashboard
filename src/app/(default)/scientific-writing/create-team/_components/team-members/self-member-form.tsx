import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Button } from '-/components/shadcn-ui/button';
import { Input } from '-/components/shadcn-ui/input';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { IdentityCardUploadContainer } from './identity-card-upload-container';
import { PhotoUploadContainer } from './photo-upload-container';
import { StatementLetterUploadContainer } from './statement-letter-upload-container';

export const SelfMemberForm = ({
  data,
}: {
  data: TSelectScientificWritingMembers;
}) => {
  return (
    <>
      <Input
        aria-hidden
        hidden
        readOnly
        required
        className="hidden"
        name="teamId"
        value={data.teamId}
      />
      <FormItem label="Full name" name="fullName">
        <Input
          aria-hidden
          hidden
          required
          defaultValue={data.fullName ?? undefined}
          id="fullName"
          name="fullName"
        />
      </FormItem>
      <FormItem label="Institution" name="institution">
        <Input
          aria-hidden
          hidden
          required
          defaultValue={data.institution ?? undefined}
          id="institution"
          name="institution"
        />
      </FormItem>
      <FormItem label="Identity number (NIS/NISN)" name="identityNumber">
        <Input
          aria-hidden
          hidden
          required
          defaultValue={data.identityNumber}
          id="identityNumber"
          name="identityNumber"
        />
      </FormItem>
      <FormItem label="Phone number" name="phoneNumber">
        <Input
          aria-hidden
          hidden
          required
          defaultValue={data.phoneNumber ?? undefined}
          id="phoneNumber"
          name="phoneNumber"
        />
      </FormItem>
      <FormItem label="Twibbon" name="twibbonLink">
        <Input
          aria-hidden
          hidden
          required
          defaultValue={data.twibbonLink ?? undefined}
          id="twibbonLink"
          name="twibbonLink"
        />
      </FormItem>
      <FormItem
        customLabel="Self photo (pas foto)"
        label="Self photo (pas foto)"
        name="selfPhoto"
      >
        <PhotoUploadContainer
          existingProof={data.selfPhoto}
          identityNumber={data.identityNumber}
        />
      </FormItem>
      <FormItem
        customLabel="Identity card"
        label="Identity card"
        name="identityCard"
      >
        <IdentityCardUploadContainer
          existingProof={data.identityCard}
          identityNumber={data.identityNumber}
        />
      </FormItem>
      <FormItem
        customLabel="Statement letter"
        label="Statement letter"
        name="registerLetter"
      >
        <StatementLetterUploadContainer
          existingProof={data.registerLetter}
          identityNumber={data.identityNumber}
        />
      </FormItem>
      <div className="flex items-center gap-2 w-full">
        <Button className="w-full" variant="secondary">
          Cancel
        </Button>
        <ActionSubmitButton
          className="w-full"
          loadingChildren={<Loader2Icon className="size-4 animate-spin" />}
        >
          Save
        </ActionSubmitButton>
      </div>
    </>
  );
};
