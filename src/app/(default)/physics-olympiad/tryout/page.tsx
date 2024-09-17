import Link from 'next/link';
import { IoInformationCircle } from 'react-icons/io5';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '-/components/shadcn-ui/alert';
import { Button } from '-/components/shadcn-ui/button';
import { sibitiPasswords } from '-/lib/constants';
import { auth } from '-/lib/server/auth/auth';

const PhysicsOlympiadTryoutPage = async () => {
  const session = await auth();
  const password = session?.user.id
    ? sibitiPasswords[session.user.id]
    : undefined;

  if (!password)
    return (
      <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
        <div className="flex flex-col pt-6 gap-3">
          <h1 className="text-2xl font-bold">Tryout Olimpiade</h1>
          <p className="leading-loose">
            Maaf, kamu tidak dapat mengakses atau mengikuti tryout. Harap{' '}
            <em>log out</em> dan <em>login</em> ulang apabila kamu merasa ini
            merupakan kesalahan, atau kontak kami.
          </p>
        </div>
        <Button asChild>
          <Link href="/physics-olympiad">Kembali ke halaman olimpiade</Link>
        </Button>
      </div>
    );

  return (
    <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
      <div className="flex flex-col pt-6 gap-3">
        <h1 className="text-2xl font-bold">Tryout Olimpiade</h1>
        <p className="leading-loose">
          Periode tryout olimpiade akan dimulai pada tanggal 17 September pukul
          19.00 WIB, dan akan berlangsung hingga 21 September 2024 pukul 00.00
          WIB.
        </p>
      </div>
      <div className="flex flex-col py-4 gap-4">
        <Alert className="border-yellow-500/30" variant="default">
          <IoInformationCircle className="h-4 w-4" />
          <AlertTitle>Informasi akun platform ujian</AlertTitle>
          <AlertDescription className="flex flex-col gap-3">
            Kamu dapat menggunakan akun berikut untuk memasuki platform ujian:
            <ul>
              <li>
                <strong>E-mail: </strong>
                <pre className="inline">{session?.user.email}</pre>
              </li>
              <li>
                <strong>Password: </strong>
                <pre className="inline">{password}</pre>
              </li>
            </ul>
          </AlertDescription>
        </Alert>
        <Button asChild>
          <Link href="https://exam.eurekaitb.com/">
            Menuju ke halaman tryout
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default PhysicsOlympiadTryoutPage;
