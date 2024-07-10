import { HomeIcon, LucideAtom } from 'lucide-react';
import React, { useMemo } from 'react';
import { IoDocuments } from 'react-icons/io5';

export interface NavigationBarItem {
  label: string;
  icon: React.ReactNode | JSX.Element;
  href: string;
}

export const useGetNavigationBarItems = () => {
  const items = useMemo(
    () => [
      {
        label: 'Dashboard',
        icon: <HomeIcon className="size-3 lg:size-3 md:size-4" />,
        href: '/',
      },
      {
        label: 'Physics Olympiad',
        icon: <LucideAtom className="size-3 lg:size-3 md:size-4" />,
        href: '/physics-olympiad',
      },
      {
        label: 'Scientific Writing',
        icon: <IoDocuments className="size-3 lg:size-3 md:size-4" />,
        href: '/scientific-writing',
      },
    ],
    [],
  ) as NavigationBarItem[];
  return items;
};
