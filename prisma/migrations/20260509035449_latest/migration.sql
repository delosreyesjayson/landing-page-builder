/*
  Warnings:

  - Changed the type of `position` on the `ProjectBlock` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "ProjectBlock" DROP COLUMN "position",
ADD COLUMN     "position" INTEGER NOT NULL;
