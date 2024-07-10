import type { InferSelectModel } from 'drizzle-orm';

import type {
  olympiadParticipants,
  scientificWritingTeams,
} from '../server/db/schema';

export type TSelectScientificWritingTeams = InferSelectModel<
  typeof scientificWritingTeams
>;

export type TSelectOlympiadParticipants = InferSelectModel<
  typeof olympiadParticipants
>;
