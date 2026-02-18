/*
  Warnings:

  - The `status` column on the `Groups` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "GroupStatus" ADD VALUE 'cancelled';
ALTER TYPE "GroupStatus" ADD VALUE 'freeze';

-- AlterTable
ALTER TABLE "Groups" DROP COLUMN "status",
ADD COLUMN     "status" "GroupStatus" NOT NULL DEFAULT 'planned';
