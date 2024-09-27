'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { DropFile } from '-/components/drop-file';
import { Button, buttonVariants } from '-/components/shadcn-ui/button';

import { useUploadFinalSubmission } from '../_hooks/use-upload-final-submission';

export const FinalSubmissionUpload = ({
  initialValue,
  teamId,
}: {
  initialValue?: string | null;
  teamId: string;
}) => {
  const [initial, setInitial] = useState(initialValue);
  const { mutate, isPending } = useUploadFinalSubmission({ teamId });

  if (initial)
    return (
      <div className="flex items-center gap-2 w-full">
        <Link
          aria-label="See currently uploaded submission"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href={initial}
        >
          See uploaded document
        </Link>
        <Button onClick={() => setInitial(null)}>Edit</Button>
      </div>
    );

  return (
    <DropFile
      maxSize={15000000}
      rootClassName="w-full hover:border-white/30"
      accept={{
        'application/pdf': ['.pdf'],
      }}
      insideInputComponent={
        isPending ? (
          'Uploading...'
        ) : (
          <p className="text-center">
            Click here to upload
            <br />
            <span className="text-neutral-500">Accepts: .pdf</span>
          </p>
        )
      }
      onDropAccepted={(file: File[]) => {
        if (!file[0]) {
          return toast.error('No file provided!');
        }

        mutate(file[0]);
      }}
    />
  );
};
