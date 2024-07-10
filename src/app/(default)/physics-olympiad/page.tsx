import React from 'react';

import { EmailCheckAlert } from '../_components/email-check-alert';

import { OlympiadBreadcrumb } from './_components/olympiad-breadcrumb';
import { OlympiadMainSection } from './_components/olympiad-main-section';
import { OlympiadPageHeader } from './_components/olympiad-page-header';
import { OlympiadStatusSection } from './_components/olympiad-status-section';

const PhysicsOlympiadPage = ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  const showPayment = searchParams.payment as string | undefined;
  const isPaymentShown = showPayment === 'show';

  return (
    <>
      <OlympiadPageHeader />
      <div className="px-8 py-6 flex-grow flex flex-col gap-8">
        <OlympiadBreadcrumb />

        <EmailCheckAlert />

        <div className="grid grid-flow-row gap-8 lg:grid-cols-[60%_35%] w-full">
          <OlympiadMainSection />

          <OlympiadStatusSection isPaymentShown={isPaymentShown} />
        </div>
      </div>
    </>
  );
};

export default PhysicsOlympiadPage;
