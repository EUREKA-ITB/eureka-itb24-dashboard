'use client';

import dayjs, { extend } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import Link from 'next/link';
import { toast } from 'sonner';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '-/components/shadcn-ui/card';

extend(utc);

interface CardProps {
  title: string;
  href: string;
  startTime: string;
  endTime: string;
  isAllowed: boolean;
}

export const OlympiadTugasCard = ({
  title,
  href,
  startTime,
  endTime,
  isAllowed,
}: CardProps) => {
  const localStartTime = dayjs(startTime).local();
  const localEndTime = dayjs(endTime).local();

  const isBeforeStartTime = dayjs().isBefore(localStartTime);
  const isAfterStartTime = dayjs().isAfter(localEndTime);

  const disabled = isBeforeStartTime || isAfterStartTime;

  if (!isAllowed)
    return (
      <Card
        className="w-full hover:border-yellow-500/30 hover:cursor-pointer"
        onClick={() => toast.error('Kamu tidak memiliki akses ke laman ini!')}
      >
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{`${localStartTime.format('DD MMMM YYYY[,] HH:mm [WIB]')} - ${localEndTime.format('HH:mm [WIB]')}`}</CardDescription>
        </CardHeader>
      </Card>
    );

  if (!disabled) {
    return (
      <Link href={href}>
        <Card className="w-full hover:border-yellow-500/30 hover:cursor-pointer">
          <CardHeader>
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription>{`${localStartTime.format('DD MMMM YYYY[,] HH:mm [WIB]')} - ${localEndTime.format('HH:mm [WIB]')}`}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    );
  }

  const toastMessage = isBeforeStartTime
    ? `${title} belum dimulai!`
    : `${title} telah ditutup!`;

  return (
    <Card
      className="w-full hover:border-yellow-500/30 hover:cursor-pointer"
      onClick={() => toast.error(toastMessage)}
    >
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{`${localStartTime.format('DD MMMM YYYY[,] HH:mm [WIB]')} - ${localEndTime.format('HH:mm [WIB]')}`}</CardDescription>
      </CardHeader>
    </Card>
  );
};
