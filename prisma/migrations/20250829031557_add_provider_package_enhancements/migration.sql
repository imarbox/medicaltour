-- AlterTable
ALTER TABLE "Lead" ADD COLUMN "dateFrom" DATETIME;
ALTER TABLE "Lead" ADD COLUMN "dateTo" DATETIME;
ALTER TABLE "Lead" ADD COLUMN "packageId" TEXT;
ALTER TABLE "Lead" ADD COLUMN "providerId" TEXT;

-- AlterTable
ALTER TABLE "Package" ADD COLUMN "deletedAt" DATETIME;
ALTER TABLE "Package" ADD COLUMN "images" JSONB;

-- AlterTable
ALTER TABLE "Provider" ADD COLUMN "deletedAt" DATETIME;
ALTER TABLE "Provider" ADD COLUMN "logoUrl" TEXT;
ALTER TABLE "Provider" ADD COLUMN "reviewsCount" INTEGER DEFAULT 0;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Review" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "userEmail" TEXT NOT NULL,
    "userName" TEXT,
    "userCountry" TEXT,
    "rating" INTEGER NOT NULL,
    "text" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "deletedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Review_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Provider" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Review" ("createdAt", "entityId", "entityType", "id", "rating", "status", "text", "userEmail") SELECT "createdAt", "entityId", "entityType", "id", "rating", "status", "text", "userEmail" FROM "Review";
DROP TABLE "Review";
ALTER TABLE "new_Review" RENAME TO "Review";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
