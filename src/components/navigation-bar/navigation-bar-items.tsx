import React from 'react';

import { useGetNavigationBarItems } from '-/lib/hooks/use-get-navigation-bar-items';

import { NavigationBarItem } from './navigation-bar-item';

export const NavigationBarItems = () => {
  const items = useGetNavigationBarItems();

  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <NavigationBarItem key={item.href} item={item} />
      ))}
    </div>
  );
};
