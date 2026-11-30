-- Learner Google sign-in subject and address fields used by POST /api/auth/google.
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "googleSub" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "addressLine1" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "addressLine2" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "state" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "pincode" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "placeId" TEXT;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "latitude" DOUBLE PRECISION;
ALTER TABLE "Learner" ADD COLUMN IF NOT EXISTS "longitude" DOUBLE PRECISION;

CREATE UNIQUE INDEX IF NOT EXISTS "Learner_googleSub_key" ON "Learner"("googleSub");
