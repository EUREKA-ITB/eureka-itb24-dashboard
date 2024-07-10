'use client';

import { Loader2Icon, PencilIcon } from 'lucide-react';
import React, { useState } from 'react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { Button } from '-/components/shadcn-ui/button';
import { Input } from '-/components/shadcn-ui/input';

import { editTeamName } from '../../_repositories/edit-team-name';

export const TeamNameEditContainer = ({
  currentName,
}: {
  currentName: string | null;
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  return (
    <div className="flex items-center w-full justify-between">
      {isEditMode || !currentName ? (
        <form
          className="flex items-center gap-2 w-full"
          action={async (form) => {
            await editTeamName(form);
            setIsEditMode(false);
          }}
        >
          <Input
            className="w-full"
            name="teamName"
            placeholder={
              currentName && currentName.length > 0
                ? currentName
                : 'Enter your team name here'
            }
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsEditMode(false)}
          >
            Cancel
          </Button>
          <ActionSubmitButton
            loadingChildren={<Loader2Icon className="animate-spin" size={12} />}
            variant="secondary"
          >
            Save
          </ActionSubmitButton>
        </form>
      ) : (
        <div className="flex items-center gap-2 -mt-2">
          <p className="text-xl font-medium">
            {currentName && currentName.length > 0
              ? currentName
              : 'No team name yet!'}
          </p>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsEditMode(true)}
          >
            <PencilIcon size={12} />
          </Button>
        </div>
      )}
    </div>
  );
};
