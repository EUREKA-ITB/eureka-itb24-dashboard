'use client';

import dayjs, { extend } from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';

import { Badge } from '-/components/shadcn-ui/badge';

extend(localizedFormat);

export const SubmissionTime = ({ timestamp }: { timestamp?: Date | null }) => {
  return (
    <Badge variant={timestamp ? 'default' : 'destructive'}>
      {timestamp
        ? `Submitted at ${dayjs(timestamp).format('LLL')}`
        : 'No submission'}
    </Badge>
  );
};
