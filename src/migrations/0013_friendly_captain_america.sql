ALTER TABLE "olympiad_participants" DROP CONSTRAINT "olympiad_participants_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "scientific_writing_members" DROP CONSTRAINT "scientific_writing_members_team_id_scientific_writing_teams_id_fk";
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "olympiad_participants" ADD CONSTRAINT "olympiad_participants_id_users_id_fk" FOREIGN KEY ("id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "scientific_writing_members" ADD CONSTRAINT "scientific_writing_members_team_id_scientific_writing_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."scientific_writing_teams"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
ALTER TABLE "olympiad_participants" ADD CONSTRAINT "olympiad_participants_identity_number_unique" UNIQUE("identity_number");