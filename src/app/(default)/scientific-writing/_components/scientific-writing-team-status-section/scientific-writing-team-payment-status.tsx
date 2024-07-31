import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { Separator } from '-/components/shadcn-ui/separator';
import { db } from '-/lib/server/db';
import type { User } from '-/lib/types/user';

import { ScientificWritingTeamPaymentContainer } from './scientific-writing-team-payment-container';
import { ScientificWritingTeamStatusCardEmpty } from './scientific-writing-team-status-card-empty';

export const ScientificWritingTeamPaymentStatus = async ({
  teamId,
}: {
  teamId: User['teamId'];
}) => {
  if (!teamId) return <ScientificWritingTeamStatusCardEmpty />;

  const payment = await db.query.scientificWritingTeams.findFirst({
    where: (teams, { eq }) => eq(teams.id, teamId),
    columns: {
      paymentProof: true,
      paymentStatus: true,
      paymentSubmissionNote: true,
    },
  });

  if (!payment) return <ScientificWritingTeamStatusCardEmpty />;

  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0 flex flex-col gap-5">
        <ScientificWritingTeamPaymentContainer
          existingProof={payment.paymentProof}
        />
        <div className="flex flex-col gap-2 w-full">
          <div className="flex flex-col items-start gap-1 w-full flex-wrap">
            <span className="font-bold">Bank BCA</span> 7772963087 (Tessa
            Santika)
          </div>
          <div className="flex flex-col items-start gap-1 w-full flex-wrap">
            <span className="font-bold">Biaya</span> Rp125.000,00
          </div>
        </div>
      </CardContent>

      <Separator className="lg:block hidden" />

      <div className="w-full px-6 flex items-center gap-2">
        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href="/scientific-writing"
        >
          Team detail
        </Link>

        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'default', class: 'w-full' })}
          href="/scientific-writing/create-team"
        >
          Edit team
        </Link>
      </div>
    </Card>
  );
};
