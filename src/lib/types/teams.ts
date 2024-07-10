import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

import type {
  olympiadParticipants,
  scientificWritingMembers,
  scientificWritingTeams,
} from '../server/db/schema';

export type TSelectScientificWritingTeams = InferSelectModel<
  typeof scientificWritingTeams
>;

export type TSelectOlympiadParticipants = InferSelectModel<
  typeof olympiadParticipants
>;

export type TSelectScientificWritingMembers = InferSelectModel<
  typeof scientificWritingMembers
>;

export type TInsertScientificWritingTeams = InferInsertModel<
  typeof scientificWritingTeams
>;

export type TInsertOlympiadTeams = InferInsertModel<
  typeof olympiadParticipants
>;

export type TInsertScientificWritingMembers = InferInsertModel<
  typeof scientificWritingMembers
>;
