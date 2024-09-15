import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { Separator } from '-/components/shadcn-ui/separator';
import { db } from '-/lib/server/db';
import type { User } from '-/lib/types/user';

import { OlympiadTeamPaymentContainer } from './olympiad-team-payment-container';
import { OlympiadTeamStatusCardEmpty } from './olympiad-team-status-card-empty';

export const OlympiadTeamPaymentStatus = async ({
  identityNumber,
}: {
  identityNumber: User['identityNumber'];
}) => {
  if (!identityNumber) return <OlympiadTeamStatusCardEmpty />;

  const payment = await db.query.olympiadParticipants.findFirst({
    where: (teams, { eq }) => eq(teams.identityNumber, identityNumber),
    columns: {
      paymentProof: true,
      paymentStatus: true,
      paymentSubmissionNote: true,
    },
  });

  if (!payment) return <OlympiadTeamStatusCardEmpty />;

  const hidePaymentButton = payment.paymentStatus === 'empty';

  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0 flex flex-col gap-5">
        {!hidePaymentButton && (
          <OlympiadTeamPaymentContainer existingProof={payment.paymentProof} />
        )}
        <div className="flex flex-col gap-2 w-full">
          <div className="flex flex-col items-start gap-1 w-full flex-wrap">
            <span className="font-bold">Bank BCA</span> 7772963087 (Tessa
            Santika)
          </div>
          <div className="flex flex-col items-start gap-1 w-full flex-wrap">
            <span className="font-bold">Biaya</span> Rp149.000,00
          </div>
        </div>
      </CardContent>

      <Separator className="lg:block hidden" />

      <div className="w-full px-6 flex items-center gap-2">
        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href="/physics-olympiad"
        >
          Team detail
        </Link>

        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'default', class: 'w-full' })}
          href="/physics-olympiad/create-team"
        >
          Edit team
        </Link>
      </div>
    </Card>
  );
};
