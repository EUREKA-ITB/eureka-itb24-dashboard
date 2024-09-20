import Link from 'next/link';
import { IoInformationCircle } from 'react-icons/io5';
import { BiLogoZoom } from 'react-icons/bi';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '-/components/shadcn-ui/alert';
import { Button } from '-/components/shadcn-ui/button';
import { sibitiPasswords } from '-/lib/constants';
import { auth } from '-/lib/server/auth/auth';

const PhysicsOlympiadEliminationPage = async () => {
  const session = await auth();
  const password = session?.user.id
    ? sibitiPasswords[session.user.id]
    : undefined;

  if (!password)
    return (
      <div className="md:min-h-dvh px-16 grid grid-rows-[auto_1fr] gap-x-16 gap-y-2 w-full max-w-[80ch]">
        <div className="flex flex-col pt-6 gap-3">
          <h1 className="text-2xl font-bold">Penyisihan Olimpiade</h1>
          <p className="leading-loose">
            Maaf, kamu tidak dapat mengakses atau mengikuti penyisihan. Harap{' '}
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
        <h1 className="text-2xl font-bold">Penyisihan Olimpiade</h1>
        <p className="leading-loose">
          Periode penyisihan olimpiade akan dimulai pada tanggal 21 September
          2024 pukul 09.00-11.00 WIB.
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
            Password di atas adalah password default. Jika kamu telah mengganti
            password pada platform ujian harap gunakan password terbaru yang
            kamu buat.
            <div className="flex flex-col gap-[6px]">
              <strong>Zoom Ujian Penyisihan</strong>

              <Button
                asChild
                className="max-w-36 bg-[#0B5CFF] text-white hover:bg-[#FAFAFA] hover:text-black"
              >
                <Link
                  href="https://us06web.zoom.us/j/85785683076?pwd=JuWzkonqUOA7ECQvBjWtvffPN47o7L.1"
                  className="gap-2 flex"
                >
                  <BiLogoZoom />
                  Join Zoom
                </Link>
              </Button>
              <ul>
                <li>
                  <strong>Meeting ID: </strong>
                  <pre className="inline">857 8568 3076</pre>
                </li>
                <li>
                  <strong>Password: </strong>
                  <pre className="inline">eureka24</pre>
                </li>
              </ul>
            </div>
          </AlertDescription>
        </Alert>
        <Button asChild>
          <Link href="https://exam.eurekaitb.com/">
            Menuju ke halaman ujian
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default PhysicsOlympiadEliminationPage;
