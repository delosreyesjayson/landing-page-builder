/*
  Warnings:

  - You are about to alter the column `position` on the `ProjectBlock` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Integer`.

*/
-- AlterTable
ALTER TABLE "ProjectBlock" ALTER COLUMN "position" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "image" TEXT,
ALTER COLUMN "avatar_url" DROP NOT NULL;
