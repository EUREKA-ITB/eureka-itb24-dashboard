DO $$ BEGIN
 CREATE TYPE "public"."status" AS ENUM('empty', 'rejected', 'review', 'accepted');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "olympiad_participants" (
	"id" uuid PRIMARY KEY NOT NULL,
	"identity_number" text NOT NULL,
	"advisor_name" text,
	"advisor_email" text,
	"payment_proof" text,
	"payment_submission_note" text,
	"document_submission_note" text,
	"payment_status" "status" DEFAULT 'empty' NOT NULL,
	"document_status" "status" DEFAULT 'empty' NOT NULL,
	CONSTRAINT "olympiad_participants_identity_number_unique" UNIQUE("identity_number")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "scientific_writing_members" (
	"team_id" uuid,
	"full_name" text,
	"phone_number" text,
	"institution" text NOT NULL,
	"identity_number" text PRIMARY KEY NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "scientific_writing_teams" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"institution" text,
	"advisor_name" text,
	"advisor_email" text,
	"payment_proof" text,
	"payment_submission_note" text,
	"document_submission_note" text,
	"payment_status" "status" DEFAULT 'empty' NOT NULL,
	"document_status" "status" DEFAULT 'empty' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "identity_number" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "team_id" uuid;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "olympiad_participants" ADD CONSTRAINT "olympiad_participants_id_users_id_fk" FOREIGN KEY ("id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "scientific_writing_members" ADD CONSTRAINT "scientific_writing_members_team_id_scientific_writing_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."scientific_writing_teams"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "identity_number_idx" ON "olympiad_participants" USING btree ("identity_number");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "olympiad_document_status_idx" ON "olympiad_participants" USING btree ("document_status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "olympiad_payment_status_idx" ON "olympiad_participants" USING btree ("payment_status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "team_id_idx" ON "scientific_writing_members" USING btree ("team_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "institution_idx" ON "scientific_writing_members" USING btree ("institution");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "scientific_document_status_idx" ON "scientific_writing_teams" USING btree ("document_status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "scientific_payment_status_idx" ON "scientific_writing_teams" USING btree ("payment_status");--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "users" ADD CONSTRAINT "users_team_id_scientific_writing_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."scientific_writing_teams"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "email_idx" ON "users" USING btree ("email");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "tier_idx" ON "users" USING btree ("tier");--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_email_unique" UNIQUE("email");