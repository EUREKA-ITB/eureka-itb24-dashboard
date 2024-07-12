import { Loader2Icon } from 'lucide-react';
import React from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { FormItem } from '-/components/form-item';
import { Input } from '-/components/shadcn-ui/input';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { updateAdvisors } from '../_repositories/update-advisors';

export const AdditionalDocuments = async () => {
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    columns: { teamId: true },
    where: (users, { eq }) => eq(users.id, session.user.id),
  });

  if (!userData?.teamId) return;

  const data = await db.query.scientificWritingTeams.findFirst({
    where: (teams, { eq }) => eq(teams.id, userData.teamId ?? ''),
  });

  return (
    <form
      action={updateAdvisors}
      className="flex flex-col gap-4 w-full items-end"
    >
      <FormItem label="Advisor Name (Pembimbing)" name="advisorName">
        <Input
          required
          className="w-full"
          defaultValue={data?.advisorName ?? undefined}
          id="advisorName"
          name="advisorName"
          placeholder="Enter your advisor name here"
        />
      </FormItem>
      <FormItem label="Advisor Email" name="advisorEmail">
        <Input
          required
          className="w-full"
          defaultValue={data?.advisorEmail ?? undefined}
          id="advisorEmail"
          name="advisorEmail"
          placeholder="Enter your advisor email here"
          type="email"
        />
      </FormItem>
      <ActionSubmitButton
        className="w-full"
        loadingChildren={<Loader2Icon className="animate-spin size-4" />}
      >
        Save
      </ActionSubmitButton>
    </form>
  );
};
