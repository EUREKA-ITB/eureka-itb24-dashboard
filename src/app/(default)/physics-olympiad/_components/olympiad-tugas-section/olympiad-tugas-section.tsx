import dayjs, { extend } from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

import {
  finalTime,
  olympiadFinalPT,
  olympiadFinalSMA,
  sibitiPasswords,
} from '-/lib/constants';
import { auth } from '-/lib/server/auth/auth';

import { OlympiadTugasCard } from './olympiad-tugas-card';

extend(utc);
extend(timezone);

export const OlympiadTugasSection = async () => {
  const session = await auth();
  if (!session) throw new Error('Harap login ulang!');

  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        {assignments.map((assignment) => {
          const isAllowed = assignment.allowed.includes(session.user.id);
          return (
            <OlympiadTugasCard
              key={assignment.title}
              description={assignment.description}
              endTime={assignment.endTime}
              href={assignment.href}
              isAllowed={isAllowed}
              startTime={assignment.startTime}
              title={assignment.title}
            />
          );
        })}
      </div>
    </div>
  );
};

const assignments = [
  {
    title: 'Tryout Olimpiade',
    description: '17 September 2024, 19.00 WIB - 21 September 2024, 00.00 WIB',
    href: '/physics-olympiad/tryout',
    startTime: dayjs
      .tz('2024-09-17 19:00:00', 'Asia/Jakarta')
      .utc()
      .toISOString(),
    endTime: dayjs
      .tz('2024-09-21 00:00:00', 'Asia/Jakarta')
      .utc()
      .toISOString(),
    allowed: Object.keys(sibitiPasswords),
  },
  {
    title: 'Babak Penyisihan Olimpiade',
    description: '21 September 2024, 09.00 WIB - 11.00 WIB',
    href: '/physics-olympiad/elimination',
    startTime: dayjs
      .tz('2024-09-21 09:00:00', 'Asia/Jakarta')
      .utc()
      .toISOString(),
    endTime: dayjs
      .tz('2024-09-21 11:00:00', 'Asia/Jakarta')
      .utc()
      .toISOString(),
    allowed: Object.keys(sibitiPasswords),
  },
  {
    title: 'Babak Final Olimpiade SMA',
    description: `${dayjs.tz(finalTime.startTime, 'Asia/Jakarta').format('DD MMMM YYYY[,] HH:mm WIB')} - ${dayjs.tz(finalTime.endTime, 'Asia/Jakarta').local().format('HH:mm WIB')}`,
    href: '/physics-olympiad/final',
    startTime: finalTime.startTime,
    endTime: finalTime.endTime,
    allowed: olympiadFinalSMA,
  },
  {
    title: 'Babak Final Olimpiade PT',
    description: `${dayjs.tz(finalTime.startTime, 'Asia/Jakarta').local().format('DD MMMM YYYY[,] HH:mm WIB')} - ${dayjs.tz(finalTime.endTime, 'Asia/Jakarta').local().format('HH:mm WIB')}`,
    href: '/physics-olympiad/final',
    startTime: finalTime.startTime,
    endTime: finalTime.endTime,
    allowed: olympiadFinalPT,
  },
];
