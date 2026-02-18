/*
  Warnings:

  - The `week_day` column on the `Groups` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Groups" DROP COLUMN "week_day",
ADD COLUMN     "week_day" TEXT[];

-- AlterTable
ALTER TABLE "Rooms" ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'active';
