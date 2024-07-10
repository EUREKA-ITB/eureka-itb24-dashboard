import { OlympiadTeamStatus } from './olympiad-team-status-section/olympiad-team-status-section';

export const OlympiadStatusSection = ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  return (
    <div className="flex flex-col gap-4">
      <OlympiadTeamStatus isPaymentShown={isPaymentShown} />
    </div>
  );
};
