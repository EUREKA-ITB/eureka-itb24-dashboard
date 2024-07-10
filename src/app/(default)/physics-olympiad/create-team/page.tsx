import { AdditionalDocuments } from './_components/additional-documents';
import { SelfMemberCard } from './_components/self-member-card';

const CreateTeamOlympiadPage = () => {
  return (
    <div className="flex flex-col min-h-screen px-8 py-6 gap-4">
      <p className="text-2xl font-bold text-yellow-500">Team Advisors</p>
      <AdditionalDocuments />
      <p className="text-2xl font-bold text-yellow-500">Team Members</p>
      <SelfMemberCard />
    </div>
  );
};

export default CreateTeamOlympiadPage;
