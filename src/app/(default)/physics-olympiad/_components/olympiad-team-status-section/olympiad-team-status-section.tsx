import { IoInformationCircle } from 'react-icons/io5';

import { Alert, AlertTitle } from '-/components/shadcn-ui/alert';
import { auth } from '-/lib/server/auth/auth';

import { OlympiadTeamPaymentStatus } from './olympiad-team-payment-status';
import { OlympiadTeamStatusCard } from './olympiad-team-status-card';

export const OlympiadTeamStatus = async ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  const session = await auth();
  if (!session) return;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      <Alert className="border-yellow-500/30">
        <IoInformationCircle className="h-4 w-4" />
        <AlertTitle>Pengumuman</AlertTitle>
        Pendaftaran cabang Physics Olympiad telah ditutup. Silakan menunggu
        pemberitahuan selanjutnya.
      </Alert>

      {isPaymentShown ? (
        <OlympiadTeamPaymentStatus
          identityNumber={session.user.identityNumber}
        />
      ) : (
        <OlympiadTeamStatusCard identityNumber={session.user.identityNumber} />
      )}
    </div>
  );
};
