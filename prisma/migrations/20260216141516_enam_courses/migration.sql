/*
  Warnings:

  - Changed the type of `level` on the `Courses` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Courses" DROP COLUMN "level",
ADD COLUMN     "level" "CourseLevel" NOT NULL;
