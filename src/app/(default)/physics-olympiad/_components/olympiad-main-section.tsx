import React from 'react';

import { OlympiadInformationSection } from './olympiad-information-section/olympiad-information-section';
import { OlympiadTugasSection } from './olympiad-tugas-section/olympiad-tugas-section';

export const OlympiadMainSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <OlympiadTugasSection />
      <OlympiadInformationSection />
    </div>
  );
};
