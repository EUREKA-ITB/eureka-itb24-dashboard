import React from 'react';
import { IoInformationCircle } from 'react-icons/io5';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '-/components/shadcn-ui/alert';

export const EmailCheckAlert = () => {
  return (
    <Alert className="border-yellow-500/30" variant="default">
      <IoInformationCircle className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        Please regularly check this dashboard and your email.
      </AlertDescription>
    </Alert>
  );
};
