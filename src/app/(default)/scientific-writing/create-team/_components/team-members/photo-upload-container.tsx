'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { DropFile } from '-/components/drop-file';
import { Button, buttonVariants } from '-/components/shadcn-ui/button';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { useUpdateSelfPhoto } from '../../_hooks/use-update-self-photo';

export const PhotoUploadContainer = ({
  existingProof,
  identityNumber,
}: {
  existingProof: TSelectScientificWritingMembers['selfPhoto'];
  identityNumber: TSelectScientificWritingMembers['identityNumber'];
}) => {
  const [currentProof, setCurrentProof] = useState(existingProof);
  const { mutation } = useUpdateSelfPhoto(identityNumber, setCurrentProof);
  const { mutate, isPending } = mutation;

  if (currentProof)
    return (
      <div className="flex items-center gap-2">
        <Link
          aria-label="See currently uploaded proof"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href={currentProof}
        >
          See uploaded file
        </Link>
        <Button onClick={() => setCurrentProof(null)}>Edit</Button>
      </div>
    );

  return (
    <DropFile
      rootClassName="hover:border-white/30 h-full min-h-24 flex w-full items-center justify-center"
      accept={{
        'image/*': ['.jpeg', '.jpg', '.png', '.PNG', '.JPG'],
      }}
      insideInputComponent={
        isPending ? (
          'Uploading...'
        ) : (
          <p className="text-center">
            Click here to upload
            <br />
            <span className="text-neutral-500">Accepts: .jpg, .jpeg, .png</span>
          </p>
        )
      }
      onDropRejected={() => toast.error('Failed to drop file')}
      onDropAccepted={(file: File[]) => {
        if (!file[0]) {
          return toast.error('No file provided!');
        }

        mutate(file[0]);
      }}
    />
  );
};
