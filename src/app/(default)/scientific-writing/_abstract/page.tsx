import dayjs, { extend } from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';

import { Badge } from '-/components/shadcn-ui/badge';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { AbstractUpload } from './_components/abstract-upload';

extend(localizedFormat);

const AbstractSubmissionPage = async () => {
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, session.user.id),
    columns: { teamId: true },
  });

  if (!userData) return;

  const submission = await db.query.scientificWritingSubmission.findFirst({
    where: (submission, { eq }) =>
      userData.teamId ? eq(submission.teamId, userData.teamId) : undefined,
  });

  return (
    <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-5 w-full max-w-[80ch]">
      <div className="flex flex-col  pt-6 gap-3">
        <h1 className="text-2xl font-bold">Abstract Submission</h1>
        <p className="leading-loose">
          Periode submisi abstrak telah dimulai! Silakan unggah dokumen abstrak
          kalian pada tempat yang telah disediakan di bawah ini. Selain itu,
          pastikan kalian telah mengikuti panduan yang tertera pada{' '}
          <em>guidebook</em> pelaksanaan kompetisi Scientific Writing.
        </p>
      </div>
      <div className="flex flex-col py-4 gap-4">
        <h1 className="text-2xl font-bold">Submission</h1>
        {userData.teamId ? (
          <AbstractUpload
            initialValue={submission?.abstractSubmission}
            teamId={userData.teamId}
          />
        ) : (
          'Please create/join a team first!'
        )}
        <div className="flex items-center gap-4">
          Status:{' '}
          <Badge variant={submission ? 'default' : 'destructive'}>
            {submission
              ? `Submitted at ${dayjs(submission.abstractTimestamp).format('LLL')}`
              : 'No submission'}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default AbstractSubmissionPage;
