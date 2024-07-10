import React from 'react';

import { useGetNavigationBarItems } from '-/lib/hooks/use-get-navigation-bar-items';

import { BottomNavigationBarItem } from './bottom-navigation-bar-item';

export const BottomNavigationBar = () => {
  const items = useGetNavigationBarItems();

  return (
    <div className="sticky bottom-0 bg-background/50 backdrop-blur w-full border-t px-8 py-2 overflow-x-auto no-scrollbar md:hidden">
      <div className="flex items-center gap-2 w-full">
        {items.map((item) => (
          <BottomNavigationBarItem key={item.href} item={item} />
        ))}
      </div>
    </div>
  );
};
