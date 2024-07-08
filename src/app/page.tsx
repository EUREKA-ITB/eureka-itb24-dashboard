import Link from 'next/link';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { auth } from '-/lib/server/auth/auth';

const Home = async () => {
  const session = await auth();

  return (
    <main className="flex min-h-screen flex-col items-center text-center gap-4 justify-center p-24">
      Hello, from {session ? session.user.fullName : 'who?'}
      {session ? (
        <Link className={buttonVariants()} href="/api/auth/signout">
          Sign Out
        </Link>
      ) : null}
    </main>
  );
};

export default Home;
