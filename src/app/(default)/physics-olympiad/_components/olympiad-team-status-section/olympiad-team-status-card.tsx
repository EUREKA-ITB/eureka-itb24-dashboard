import Link from 'next/link';
import React from 'react';

import { Badge } from '-/components/shadcn-ui/badge';
import { buttonVariants } from '-/components/shadcn-ui/button';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { Separator } from '-/components/shadcn-ui/separator';
import { formatStatus } from '-/lib/repositories/format-status';
import { getStatusVariant } from '-/lib/repositories/get-status-variant';
import { db } from '-/lib/server/db';
import type { User } from '-/lib/types/user';

import { OlympiadTeamStatusCardEmpty } from './olympiad-team-status-card-empty';

export const OlympiadTeamStatusCard = async ({
  identityNumber,
}: {
  identityNumber: User['identityNumber'];
}) => {
  if (!identityNumber) return <OlympiadTeamStatusCardEmpty />;

  const team = await db.query.olympiadParticipants.findFirst({
    where: (teams, { eq }) => eq(teams.identityNumber, identityNumber),
    columns: {
      advisorName: true,
      paymentStatus: true,
      documentStatus: true,
      institution: true,
      documentSubmissionNote: true,
      paymentSubmissionNote: true,
    },
  });

  if (!team) return <OlympiadTeamStatusCardEmpty />;

  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0">
        <div className="flex flex-col gap-3 w-full line-clamp-1 overflow-hidden">
          <div className="flex items-center gap-4 justify-between overflow-hidden">
            <span className="font-bold">Advisor</span>
            <p className="line-clamp-1 text-right text-ellipsis">
              {team.advisorName ?? 'No advisor data'}
            </p>
          </div>
          <div className="flex items-center gap-4 justify-between overflow-hidden">
            <span className="font-bold">Institution</span>
            <p className="line-clamp-1 text-right text-ellipsis">
              {team.institution ?? 'No advisor data'}
            </p>
          </div>
          <div className="flex items-center gap-4 justify-between">
            <span className="font-bold">Document</span>
            <Badge variant={getStatusVariant(team.documentStatus)}>
              {formatStatus(team.documentStatus)}
            </Badge>
          </div>
          <div className="flex items-center gap-4 justify-between">
            <span className="font-bold">Payment</span>
            <Badge variant={getStatusVariant(team.paymentStatus)}>
              {formatStatus(team.paymentStatus)}
            </Badge>
          </div>
          {team.documentSubmissionNote &&
          team.documentSubmissionNote.length > 1 ? (
            <div className="flex flex-col gap-1">
              <span className="font-bold">Document comment</span>
              <p className="w-full text-justify">
                {team.documentSubmissionNote}
              </p>
            </div>
          ) : null}
          {team.paymentSubmissionNote &&
          team.paymentSubmissionNote.length > 1 ? (
            <div className="flex flex-col gap-1">
              <span className="font-bold">Payment comment</span>
              <p className="w-full text-justify">
                {team.paymentSubmissionNote}
              </p>
            </div>
          ) : null}
          <div className="flex flex-col gap-1">
            <span className="font-bold">WhatsApp Group</span>
            <Link
              aria-label="Create a scientific writing team"
              className={buttonVariants({
                variant: 'secondary',
                class: 'w-full',
              })}
              href="https://chat.whatsapp.com/EuSaqNA5AipLio5wuPZiEp"
            >
              Join WhatsApp Group
            </Link>
          </div>
        </div>
      </CardContent>

      <Separator />

      <div className="w-full px-6 flex items-center gap-2">
        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href="/physics-olympiad?payment=show"
        >
          Payment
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
