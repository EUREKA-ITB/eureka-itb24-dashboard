import dayjs, { extend } from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';

import { Alert } from '-/components/shadcn-ui/alert';
import { Badge } from '-/components/shadcn-ui/badge';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { FullPaperUpload } from './_components/full-paper-upload';

extend(localizedFormat);

const FullPaperSubmissionPage = async () => {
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
      <div className="flex flex-col pt-6 gap-3">
        <h1 className="text-2xl font-bold">Full Paper Submission</h1>
        <p className="leading-loose">
          Periode submisi full paper telah dimulai! Silakan unggah dokumen full
          paper kalian pada tempat yang telah disediakan di bawah ini. Selain
          itu, pastikan kalian telah mengikuti panduan yang tertera pada{' '}
          <em>guidebook</em> pelaksanaan kompetisi Scientific Writing.
        </p>
      </div>
      {submission?.advanceToFullPaper === false ||
      submission?.advanceToFullPaper === undefined ? (
        <div className="w-full">
          <Alert variant="destructive">
            Tim kamu tidak lolos ke tahap full paper.
          </Alert>
        </div>
      ) : (
        <div className="flex flex-col py-4 gap-4">
          <h1 className="text-2xl font-bold">Submission</h1>
          {userData.teamId ? (
            <FullPaperUpload
              initialValue={submission.fullPaperSubmission}
              teamId={userData.teamId}
            />
          ) : (
            'Please create/join a team first!'
          )}
          <div className="flex items-center gap-4">
            Status:{' '}
            <Badge
              variant={
                submission.fullPaperSubmission ? 'default' : 'destructive'
              }
            >
              {submission.fullpaperTimestamp
                ? `Submitted at ${dayjs(submission.fullpaperTimestamp).format('LLL')}`
                : 'No submission'}
            </Badge>
          </div>
        </div>
      )}
    </div>
  );
};

export default FullPaperSubmissionPage;
