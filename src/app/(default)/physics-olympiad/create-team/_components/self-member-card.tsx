import { upsertParticipants } from '-/lib/repositories/upsert-participants';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { SelfMemberForm } from './self-member-form';

export const SelfMemberCard = async () => {
  const session = await auth();
  if (!session) return;

  const data = await db.query.olympiadParticipants.findFirst({
    where: (members, { eq }) =>
      eq(members.identityNumber, session.user.identityNumber),
  });

  if (!data) return;

  return (
    <form
      action={upsertParticipants}
      className="w-full flex flex-col gap-4 h-full border rounded-lg p-6"
    >
      <SelfMemberForm data={data} />
    </form>
  );
};
