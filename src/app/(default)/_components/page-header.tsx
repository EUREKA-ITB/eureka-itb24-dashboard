import { LogOut } from 'lucide-react';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '-/components/shadcn-ui/avatar';
import { Button } from '-/components/shadcn-ui/button';
import { logOut } from '-/lib/repositories/log-out-action';
import { auth } from '-/lib/server/auth/auth';

export const PageHeader = async () => {
  const session = await auth();

  return (
    <div className="flex items-center gap-8 justify-between border-b w-full px-8 py-4">
      <div className="flex items-center gap-5">
        <Avatar className="size-16 border-yellow-500 border-2 drop-shadow-blue-glow-sm">
          <AvatarImage
            alt="Schrodi"
            className="object-cover"
            src="/schrodi-1.png"
            style={{ width: 84, height: 84 }}
          />
          <AvatarFallback>{session?.user.fullName[0]}</AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-0">
          <p className="text-xl font-bold line-clamp-1 max-w-[40ch] text-yellow-500">
            {session?.user.fullName}
          </p>
          <div className="flex items-center gap-2">
            <p className="text-sm inline-flex">{session?.user.institution}</p>
          </div>
          <div className="block md:hidden mt-2">
            <form action={logOut}>
              <Button
                className="flex items-center gap-2"
                size="sm"
                type="submit"
                variant="destructive"
              >
                <LogOut size="1rem" /> Logout
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
