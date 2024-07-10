ALTER TABLE "users" DROP CONSTRAINT "users_team_id_scientific_writing_teams_id_fk";
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "users" ADD CONSTRAINT "users_team_id_scientific_writing_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."scientific_writing_teams"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
