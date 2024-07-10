import React from 'react';

import { ScientificWritingInformationSection } from './scientific-writing-information-section/scientific-writing-information-section';
import { ScientificWritingTugasSection } from './scientific-writing-tugas-section/scientific-writing-tugas-section';

export const ScientificWritingMainSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <ScientificWritingTugasSection />
      <ScientificWritingInformationSection />
    </div>
  );
};
