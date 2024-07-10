import { Skeleton } from '-/components/shadcn-ui/skeleton';

import { LoadingPageHeader } from './_components/loading-page-header';

const Loading = () => {
  return (
    <>
      <LoadingPageHeader />
      <div className="px-8 py-6 flex-grow flex flex-col gap-8">
        <Skeleton className="w-full h-20 rounded-xl" />

        <div className="grid grid-flow-row gap-8 lg:grid-cols-[60%_35%] w-full">
          <div className="flex flex-col order-last gap-4 lg:order-first">

            <Skeleton className="max-w-xs h-8 rounded-full" />
            <Skeleton className="max-w-lg h-16 rounded-xl" />
          </div>

        </div>
      </div>
    </>
  );
};

export default Loading;