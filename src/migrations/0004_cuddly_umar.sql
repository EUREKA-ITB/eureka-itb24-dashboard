DO $$ BEGIN
 CREATE TYPE "public"."tier" AS ENUM('pt', 'sma', 'judge', 'committee');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "tier" "tier" DEFAULT 'sma';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "institution" text DEFAULT 'institusi';