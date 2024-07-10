'use client';

import Link from 'next/link';
import React from 'react';

import { useActiveNavbarMenu } from '-/lib/hooks/use-active-navbar-menu';
import type { NavigationBarItem as NavigationBarItemType } from '-/lib/hooks/use-get-navigation-bar-items';
import { cn } from '-/lib/utils/shadcn-utils';

import { buttonVariants } from '../shadcn-ui/button';

export const NavigationBarItem = ({
  item,
}: {
  item: NavigationBarItemType;
}) => {
  const isActive = useActiveNavbarMenu(item.href);

  return (
    <Link
      key={item.href}
      aria-label={item.label}
      href={item.href}
      className={cn(
        buttonVariants({
          variant: isActive ? 'default' : 'outline',
          class: 'flex items-center gap-2 text-xs',
        }),
        'justify-start',
      )}
    >
      {item.icon} <span className="md:hidden lg:block">{item.label}</span>
    </Link>
  );
};
