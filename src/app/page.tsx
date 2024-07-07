import { AuthButton } from '-/components/auth-button';
import { auth } from '-/lib/server/auth/auth';

const Home = async () => {
  const session = await auth();

  return (
    <main className="flex min-h-screen flex-col items-center text-center gap-4 justify-center p-24">
      Hello, from {session ? session.user.fullName : 'who?'}
      <AuthButton
        credentials={{ email: 'dummy@email.com', password: 'password' }}
        logOutRedirect={{ shouldRedirect: true, redirectTo: '/' }}
      />
    </main>
  );
};

export default Home;
