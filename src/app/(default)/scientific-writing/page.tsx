import React from 'react';

import { EmailCheckAlert } from '../_components/email-check-alert';

import { ScientificWritingBreadcrumb } from './_components/scientific-writing-breadcrumb';
import { ScientificWritingMainSection } from './_components/scientific-writing-main-section';
import { ScientificWritingPageHeader } from './_components/scientific-writing-page-header';
import { ScientificWritingStatusSection } from './_components/scientific-writing-status-section';

const ScientificWritingPage = ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  const showPayment = searchParams.payment as string | undefined;
  const isPaymentShown = showPayment === 'show';

  return (
    <>
      <ScientificWritingPageHeader />
      <div className="px-8 py-6 flex-grow flex flex-col gap-8">
        <ScientificWritingBreadcrumb />

        <EmailCheckAlert />

        <div className="grid grid-flow-row gap-8 lg:grid-cols-[60%_35%] w-full">
          <ScientificWritingMainSection />

          <ScientificWritingStatusSection isPaymentShown={isPaymentShown} />
        </div>
      </div>
    </>
  );
};

export default ScientificWritingPage;
