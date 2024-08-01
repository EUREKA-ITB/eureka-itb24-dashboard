CREATE TABLE IF NOT EXISTS "scientific_writing_submission" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"team_id" uuid NOT NULL,
	"abstract_submission" text,
	"abstract_timestamp" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "scientific_writing_submission" ADD CONSTRAINT "scientific_writing_submission_team_id_scientific_writing_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."scientific_writing_teams"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
