import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Input } from '-/components/shadcn-ui/input';
import { upsertTeamMembers } from '-/lib/repositories/upsert-team-members';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { SelfMemberForm } from './self-member-form';

export const TeamMembersCardForm = ({
  data,
  teamId,
}: {
  data: TSelectScientificWritingMembers | undefined;
  teamId: TSelectScientificWritingMembers['teamId'];
}) => {
  if (!data) {
    return (
      <form
        action={upsertTeamMembers}
        className="w-full flex flex-col gap-4 h-full border rounded-lg p-6"
      >
        <Input
          aria-hidden
          hidden
          readOnly
          className="hidden"
          name="teamId"
          value={teamId}
        />
        <FormItem label="Identity number" name="identityNumber">
          <Input
            id="identityNumber"
            name="identityNumber"
            placeholder="Enter team member's identity number"
          />
        </FormItem>
        <ActionSubmitButton
          className="w-full"
          loadingChildren={<Loader2Icon className="size-4 animate-spin" />}
        >
          Add member
        </ActionSubmitButton>
      </form>
    );
  }
  return (
    <form
      action={upsertTeamMembers}
      className="w-full flex flex-col gap-4 h-full border rounded-lg p-6"
    >
      <SelfMemberForm data={data} />
    </form>
  );
};
