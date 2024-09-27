import dayjs, { extend } from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { DownloadIcon } from 'lucide-react';
import Link from 'next/link';

import { Button } from '-/components/shadcn-ui/button';
import { finalTime, olympiadFinalPT, olympiadFinalSMA } from '-/lib/constants';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { FinalSubmissionUpload } from './_components/final-submission-upload';
import { SubmissionTime } from './_components/submission-time';

extend(timezone);
extend(utc);

const PhysicsOlympiadFinalPage = async () => {
  const session = await auth();
  if (!session) throw new Error('Harap login ulang!');

  const allowed =
    olympiadFinalSMA.includes(session.user.id) ||
    olympiadFinalPT.includes(session.user.id);

  const timeNowInVenue = dayjs().tz('Asia/Jakarta');
  const isOutOfTime =
    timeNowInVenue.isBefore(finalTime.startTime) ||
    timeNowInVenue.isAfter(finalTime.endTime);

  if (!allowed)
    return (
      <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
        <div className="flex flex-col pt-6 gap-3">
          <h1 className="text-2xl font-bold">Babak Final Olimpiade</h1>
          <p className="leading-loose">
            Maaf, kamu tidak dapat mengakses atau mengikuti babak final
            olimpiade. Harap <em>log out</em> dan <em>login</em> ulang apabila
            kamu merasa ini merupakan kesalahan, atau kontak kami.
          </p>
        </div>
        <Button asChild>
          <Link href="/physics-olympiad">Kembali ke halaman olimpiade</Link>
        </Button>
      </div>
    );

  if (isOutOfTime)
    return (
      <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
        <div className="flex flex-col pt-6 gap-3">
          <h1 className="text-2xl font-bold">Babak Final Olimpiade</h1>
          <p className="leading-loose">
            Waktu babak final olimpiade belum dimulai atau telah berakhir!
          </p>
        </div>
        <Button asChild>
          <Link href="/physics-olympiad">Kembali ke halaman olimpiade</Link>
        </Button>
      </div>
    );

  const userData = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, session.user.id),
    columns: { id: true },
  });

  if (!userData)
    return (
      <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
        <div className="flex flex-col pt-6 gap-3">
          <h1 className="text-2xl font-bold">Babak Final Olimpiade</h1>
          <p className="leading-loose">
            Terjadi suatu kesalahan, harap login ulang.
          </p>
        </div>
        <Button asChild>
          <Link href="/login">Ke halaman login</Link>
        </Button>
      </div>
    );

  const submission = await db.query.olympiadSubmission.findFirst({
    where: (submission, { eq }) =>
      userData.id ? eq(submission.id, userData.id) : undefined,
  });

  return (
    <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
      <div className="flex flex-col pt-6 gap-3">
        <h1 className="text-2xl font-bold">Babak Final Olimpiade</h1>
        <p className="leading-loose">
          Berikut terlampir soal babak final olimpiade, kemudian silakan
          kumpulkan hasil pengerjaan atau coret-coretan Anda pada tempat yang
          telah disediakan!
        </p>
      </div>
      <div className="flex flex-col py-4 gap-4">
        <h1 className="text-2xl font-bold">Final Problems</h1>
        {session.user.tier === 'sma' && (
          <Link
            className="p-4 rounded-lg border hover:border-white/50 flex items-center justify-between"
            href="https://bit.ly/NaskahSoal-FinalSMA"
          >
            Naskah Soal Final SMA
            <DownloadIcon />
          </Link>
        )}
        {session.user.tier === 'pt' && (
          <Link
            className="p-4 rounded-lg border hover:border-white/50 flex items-center justify-between"
            href="https://bit.ly/NaskahSoal-FinalPT"
          >
            Naskah Soal Final PT
            <DownloadIcon />
          </Link>
        )}

        <h1 className="text-2xl font-bold">Submission</h1>
        <FinalSubmissionUpload
          initialValue={submission?.finalSubmission}
          teamId={userData.id}
        />
        <div className="flex items-center gap-4">
          Status:{' '}
          <SubmissionTime timestamp={submission?.finalSubmissionTimestamp} />
        </div>
      </div>
    </div>
  );
};

export default PhysicsOlympiadFinalPage;
