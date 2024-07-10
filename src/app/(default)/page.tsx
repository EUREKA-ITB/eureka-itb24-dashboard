import { Card } from '-/components/shadcn-ui/card';

import { EmailCheckAlert } from './_components/email-check-alert';
import { PageHeader } from './_components/page-header';
import { ParticipantStatus } from './_components/participant-status';


const Home = () => {
  return (
    <>
      <PageHeader />
      <div className="px-8 py-6 flex-grow flex flex-col gap-8">
        <EmailCheckAlert />

        <div className="grid grid-flow-row gap-8 lg:grid-cols-[60%_35%] w-full">
          <div className="flex flex-col order-last gap-4 lg:order-first">
            <p className="text-2xl font-bold drop-shadow-blue-glow">
              Recent Informations
            </p>

            <Card className="w-full p-4">No new information as of now</Card>
          </div>

          <ParticipantStatus />
        </div>
      </div>
    </>
  );
};

export default Home;
