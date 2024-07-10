'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { DropFile } from '-/components/drop-file';
import { Button, buttonVariants } from '-/components/shadcn-ui/button';
import { useUploadPayment } from '-/lib/hooks/use-upload-payment';

export const ScientificWritingTeamPaymentContainer = ({
  existingProof,
}: {
  existingProof: string | null;
}) => {
  const [currentProof, setCurrentProof] = useState(existingProof);
  const { mutation } = useUploadPayment('scientific');
  const { mutate, isPending } = mutation;

  if (currentProof)
    return (
      <div className="flex items-center gap-2">
        <Link
          aria-label="See currently uploaded proof"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href={currentProof}
        >
          See uploaded proof
        </Link>
        <Button onClick={() => setCurrentProof(null)}>Edit</Button>
      </div>
    );

  return (
    <DropFile
      rootClassName="w-full hover:border-white/30"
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
