import Image from 'next/image';
import Link from 'next/link';

export const NavigationBarLogo = () => {
  return (
    <Link
      aria-label="Go back to homepage"
      className="flex items-center text-lg font-bold [text-shadow:4px_2px_16px_white]"
      href="https://eurekaitb.com"
    >
      <Image
        unoptimized
        alt="Logo EUREKA! ITB"
        className="lg:hidden"
        height="0"
        src="/logo_e.png"
        style={{ height: 48, width: 'auto' }}
        unselectable="on"
        width="0"
      />
      <div className="hidden lg:flex items-center">
        EUREKA
        <span className="ml-[0.5] -rotate-12 text-xl text-orange-200">!</span>
        <span className="ml-1">ITB</span>
      </div>
    </Link>
  );
};
