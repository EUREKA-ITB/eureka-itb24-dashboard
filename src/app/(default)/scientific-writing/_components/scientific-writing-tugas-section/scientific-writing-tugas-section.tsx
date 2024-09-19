'use client';

import { toast } from 'sonner';

import { ScientificWritingTugasCard } from './scientific-writing-tugas-card';

export const ScientificWritingTugasSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        {assignments.map((assignment) => (
          <ScientificWritingTugasCard
            key={assignment.title}
            description={assignment.description}
            href={assignment.href}
            title={assignment.title}
            onClick={assignment.onClick}
          />
        ))}
      </div>
    </div>
  );
};

const assignments = [
  {
    title: 'Abstract Submission',
    description: 'Deadline: 25/08/2024',
    onClick: () => toast.error('Submisi abstrak telah ditutup!'),
    href: undefined,
  },
  {
    title: 'Full Paper Submission',
    description: 'Deadline: 19/09/2024',
    onClick: () => toast.error('Submisi full paper telah ditutup!'),
    href: undefined,
  },
];
