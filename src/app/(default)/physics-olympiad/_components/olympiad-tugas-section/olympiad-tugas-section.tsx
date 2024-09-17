'use client';

import { toast } from 'sonner';

import { OlympiadTugasCard } from './olympiad-tugas-card';

export const OlympiadTugasSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        {assignments.map((assignment) => (
          <OlympiadTugasCard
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
    title: 'Tryout Olimpiade',
    description: '17 September 2024, 19.00 WIB - 21 September 2024, 00.00 WIB',
    onClick: undefined,
    href: '/physics-olympiad/tryout',
  },
  {
    title: 'Babak Penyisihan Olimpiade',
    description: '21 September 2024, 09.00 WIB - 11.00 WIB',
    onClick: () => toast.error('Babak penyisihan belum dimulai!'),
    href: undefined,
  },
];
