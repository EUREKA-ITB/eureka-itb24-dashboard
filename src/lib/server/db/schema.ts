import {
  boolean,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const tierEnum = pgEnum('tier', ['pt', 'sma', 'judge', 'committee']);
export const statusEnum = pgEnum('status', [
  'empty',
  'rejected',
  'review',
  'accepted',
]);

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    fullName: text('full_name').notNull(),
    tier: tierEnum('tier').notNull(),
    institution: text('institution').notNull(),
    identityNumber: text('identity_number').notNull(),
    teamId: uuid('team_id').references(() => scientificWritingTeams.id, {
      onDelete: 'set null',
    }),
    sibitiPassword: text('sibiti_password'),
  },
  (table) => {
    return {
      emailIdx: uniqueIndex('email_idx').on(table.email),
      tierIdx: index('tier_idx').on(table.tier),
      teamIdIdx: index('team_id_user_idx').on(table.teamId),
    };
  },
);

export const passwords = pgTable('passwords', {
  id: uuid('id')
    .references(() => users.id, { onDelete: 'cascade' })
    .primaryKey(),
  password: text('password').notNull(),
  resetToken: varchar('reset_token', { length: 6 }),
});

export const olympiadParticipants = pgTable(
  'olympiad_participants',
  {
    id: uuid('id')
      .primaryKey()
      .references(() => users.id, { onDelete: 'cascade' }),
    fullName: text('full_name'),
    identityNumber: text('identity_number').unique().notNull(),
    phoneNumber: text('phone_number'),
    institution: text('institution'),
    selfPhoto: text('self_photo'),
    identityCard: text('identity_card'),
    registerLetter: text('register_letter'),
    twibbonLink: text('twibbon_link'),
    advisorName: text('advisor_name'),
    advisorEmail: text('advisor_email'),
    paymentProof: text('payment_proof'),
    paymentSubmissionNote: text('payment_submission_note'),
    documentSubmissionNote: text('document_submission_note'),
    paymentStatus: statusEnum('payment_status').notNull().default('empty'),
    documentStatus: statusEnum('document_status').notNull().default('empty'),
  },
  (table) => {
    return {
      identityNumberIdx: uniqueIndex('identity_number_idx').on(
        table.identityNumber,
      ),
      documentStatusIdx: index('olympiad_document_status_idx').on(
        table.documentStatus,
      ),
      paymentStatusIdx: index('olympiad_payment_status_idx').on(
        table.paymentStatus,
      ),
    };
  },
);

export const olympiadSubmission = pgTable(
  'olympiad_submission',
  {
    id: uuid('id')
      .primaryKey()
      .references(() => users.id, { onDelete: 'cascade' }),
    finalSubmission: text('final_submission'),
    finalSubmissionTimestamp: timestamp('final_submission_timestamp', {
      withTimezone: true,
    }),
  },
  (table) => {
    return {
      idIdx: index('id_idx').on(table.id),
    };
  },
);

export const scientificWritingTeams = pgTable(
  'scientific_writing_teams',
  {
    id: uuid('id').primaryKey().notNull().defaultRandom(),
    teamName: text('team_name'),
    institution: text('institution'),
    advisorName: text('advisor_name'),
    advisorEmail: text('advisor_email'),
    paymentProof: text('payment_proof'),
    paymentSubmissionNote: text('payment_submission_note'),
    documentSubmissionNote: text('document_submission_note'),
    paymentStatus: statusEnum('payment_status').notNull().default('empty'),
    documentStatus: statusEnum('document_status').notNull().default('empty'),
  },
  (table) => {
    return {
      documentStatusIdx: index('scientific_document_status_idx').on(
        table.documentStatus,
      ),
      paymentStatusIdx: index('scientific_payment_status_idx').on(
        table.paymentStatus,
      ),
    };
  },
);

export const scientificWritingMembers = pgTable(
  'scientific_writing_members',
  {
    teamId: uuid('team_id')
      .references(() => scientificWritingTeams.id, { onDelete: 'cascade' })
      .notNull(),
    fullName: text('full_name'),
    phoneNumber: text('phone_number'),
    institution: text('institution'),
    identityNumber: text('identity_number').primaryKey(),
    selfPhoto: text('self_photo'),
    identityCard: text('identity_card'),
    registerLetter: text('register_letter'),
    twibbonLink: text('twibbon_link'),
  },
  (table) => {
    return {
      teamIdIdx: index('team_id_idx').on(table.teamId),
      institutionIdx: index('institution_idx').on(table.institution),
    };
  },
);

export const scientificWritingSubmission = pgTable(
  'scientific_writing_submission',
  {
    id: uuid('id').primaryKey().notNull().defaultRandom(),
    teamId: uuid('team_id')
      .references(() => scientificWritingTeams.id, {
        onDelete: 'cascade',
      })
      .notNull()
      .unique(),
    abstractSubmission: text('abstract_submission'),
    abstractTimestamp: timestamp('abstract_timestamp', {
      withTimezone: true,
    }).defaultNow(),
    advanceToFullPaper: boolean('advance_to_fullpaper').default(false),
    fullPaperSubmission: text('fullpaper_submission'),
    fullpaperTimestamp: timestamp('fullpaper_timestamp', {
      withTimezone: true,
    }),
  },
  (table) => {
    return {
      teamIdIdx: index('team_id_abstract_idx').on(table.teamId),
    };
  },
);
