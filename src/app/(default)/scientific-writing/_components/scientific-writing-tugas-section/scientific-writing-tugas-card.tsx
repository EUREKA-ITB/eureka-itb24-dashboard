'use client';

import Link from 'next/link';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '-/components/shadcn-ui/card';

interface CardProps {
  title: string;
  description: string;
  onClick?: () => void;
  href?: string;
}

export const ScientificWritingTugasCard = ({
  title,
  description,
  onClick,
  href,
}: CardProps) => {
  if (href) {
    return (
      <Link href={href}>
        <Card className="w-full hover:border-yellow-500/30 hover:cursor-pointer">
          <CardHeader>
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    );
  }

  return (
    <Card
      className="w-full hover:border-yellow-500/30 hover:cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
};
