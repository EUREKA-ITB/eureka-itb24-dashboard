import { Loader2Icon } from 'lucide-react';

import { ActionSubmitButton } from '-/components/action-submit-button';
import { buttonVariants } from '-/components/shadcn-ui/button';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { Separator } from '-/components/shadcn-ui/separator';
import { createOlympiadParticipant } from '-/lib/repositories/create-olympiad-participant';

export const OlympiadTeamStatusCardEmpty = () => {
  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0">
        <div className="flex items-center justify-between gap-4">
          You haven&apos;t created a team
          <form action={createOlympiadParticipant}>
            <ActionSubmitButton
              disabled
              aria-label="Create an olympiad team"
              className={buttonVariants({
                variant: 'default',
                class: 'lg:hidden',
              })}
              loadingChildren={
                <Loader2Icon className="animate-spin" size={12} />
              }
            >
              Create a team
            </ActionSubmitButton>
          </form>
        </div>
      </CardContent>

      <Separator className="lg:block hidden" />

      <div className="w-full px-6 lg:block hidden">
        <form action={createOlympiadParticipant}>
          <ActionSubmitButton
            disabled
            aria-label="Create a scientific writing team"
            loadingChildren={<Loader2Icon className="animate-spin" size={12} />}
            className={buttonVariants({
              variant: 'default',
              class: 'w-full',
            })}
          >
            Create a team
          </ActionSubmitButton>
        </form>
      </div>
    </Card>
  );
};
