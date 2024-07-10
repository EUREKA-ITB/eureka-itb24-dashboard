'use client';

import { usePathname } from 'next/navigation';

export const useActiveNavbarMenu = (href: string) => {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.endsWith(href);

  return isActive(href);
};
