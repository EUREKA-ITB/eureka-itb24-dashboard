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

import { ScientificWritingTeamStatusCardEmpty } from './scientific-writing-team-status-card-empty';

export const ScientificWritingTeamStatusCard = async ({
  teamId,
}: {
  teamId: User['teamId'];
}) => {
  if (!teamId) return <ScientificWritingTeamStatusCardEmpty />;

  const team = await db.query.scientificWritingTeams.findFirst({
    where: (teams, { eq }) => eq(teams.id, teamId),
    columns: {
      teamName: true,
      advisorName: true,
      paymentStatus: true,
      documentStatus: true,
      institution: true,
      documentSubmissionNote: true,
      paymentSubmissionNote: true,
    },
  });

  if (!team)
    return (
      <Card className="flex flex-col gap-4 py-4">
        <CardContent className="py-0 my-0 px-6 mx-0">
          No team found!
        </CardContent>
      </Card>
    );

  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0">
        <div className="flex flex-col gap-3 w-full line-clamp-1 overflow-hidden">
          <span className="font-bold text-xl line-clamp-1">
            {team.teamName && team.teamName.length > 0
              ? team.teamName
              : 'No team name yet!'}
          </span>

          <Separator />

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
        </div>
      </CardContent>

      <Separator />

      <div className="w-full px-6 flex items-center gap-2">
        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'secondary', class: 'w-full' })}
          href="/scientific-writing?payment=show"
        >
          Payment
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
