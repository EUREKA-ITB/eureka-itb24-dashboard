'use client';

import React from 'react';
import Dropzone, { type DropzoneProps, type DropzoneRef } from 'react-dropzone';
import { toast } from 'sonner';

import { getErrorMessage } from '-/lib/repositories/error-handler';
import { cn } from '-/lib/utils/shadcn-utils';

type DropFileProps = DropzoneProps &
  React.RefAttributes<DropzoneRef> & {
    containerClassName?: string;
    rootClassName?: string;
    inputClassName?: string;
    insideInputComponent?: React.ReactNode;
  };

export const DropFile = ({
  insideInputComponent = <p>Drag and drop files here.</p>,
  ...props
}: DropFileProps) => {
  return (
    <Dropzone
      maxSize={5000000}
      onDropRejected={(file) =>
        toast.error(getErrorMessage(file[0]?.errors[0]?.message))
      }
      {...props}
    >
      {({ getRootProps, getInputProps }) => (
        <div
          {...getRootProps()}
          className={cn(
            'p-6 border border-dashed rounded-xl cursor-pointer',
            props.rootClassName,
          )}
        >
          <input {...getInputProps()} className={cn(props.inputClassName)} />
          {insideInputComponent}
        </div>
      )}
    </Dropzone>
  );
};
