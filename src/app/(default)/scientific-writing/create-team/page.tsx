import React from 'react';

import { AdditionalDocuments } from './_components/additional-documents';
import { TeamMembersCardContainer } from './_components/team-members/team-members-card-container';
import { TeamName } from './_components/team-name/team-name';

const ScientificWritingCreateTeamPage = () => {
  return (
    <div className="flex flex-col min-h-screen px-8 py-6 gap-4">
      <TeamName />

      <div className="flex flex-col gap-4 w-full">
        <p className="text-2xl font-bold text-yellow-500">Team Advisors</p>
        <AdditionalDocuments />
        <TeamMembersCardContainer />
      </div>
    </div>
  );
};

export default ScientificWritingCreateTeamPage;
