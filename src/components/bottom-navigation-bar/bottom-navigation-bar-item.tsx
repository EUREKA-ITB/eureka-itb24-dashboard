'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';

import { useActiveNavbarMenu } from '-/lib/hooks/use-active-navbar-menu';
import type { NavigationBarItem } from '-/lib/hooks/use-get-navigation-bar-items';

import { buttonVariants } from '../shadcn-ui/button';

export const BottomNavigationBarItem = ({
  item,
}: {
  item: NavigationBarItem;
}) => {
  const isActive = useActiveNavbarMenu(item.href);

  return (
    <Link
      key={item.href}
      aria-label={item.label}
      href={item.href}
      className={buttonVariants({
        variant: isActive ? 'default' : 'ghost',
        class: 'flex items-center gap-2 text-xs w-full transition-all',
      })}
    >
      {item.icon}{' '}
      {isActive ? (
        <motion.span
          animate={{ translateX: 0 }}
          className="md:hidden lg:block"
          initial={{ translateX: -15 }}
        >
          {item.label}
        </motion.span>
      ) : null}
    </Link>
  );
};
