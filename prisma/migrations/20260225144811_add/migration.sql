/*
  Warnings:

  - Made the column `endDate` on table `UserSubscription` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "UserSubscription" ALTER COLUMN "endDate" SET NOT NULL;
