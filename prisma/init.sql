-- DROP TYPE IF EXISTS "CodeStatus" CASCADE;
-- CREATE TYPE "CodeStatus" AS ENUM ('IN_STOCK', 'DAMAGED', 'RESERVE', 'SHIPPED');

-- DROP TYPE IF EXISTS "ReportStatus" CASCADE;
-- CREATE TYPE "ReportStatus" AS ENUM ('IN_STOCK', 'RESERVE', 'SHIPPED');

-- DROP TYPE IF EXISTS "PalletStatus" CASCADE;
-- CREATE TYPE "PalletStatus" AS ENUM ('ACTIVE', 'SHIPPED', 'EMPTY', 'ARCHIVED');

-- DROP TYPE IF EXISTS "BoxStatus" CASCADE;
-- CREATE TYPE "BoxStatus" AS ENUM ('ACTIVE', 'SHIPPED', 'EMPTY', 'ARCHIVED');


-- CREATE TABLE IF NOT EXISTS "reports" (
--  "id" TEXT PRIMARY KEY,
--   "agent" TEXT,
--   "batch" TEXT,
--   "name" TEXT,
--   "description" TEXT,
--   "full_name" TEXT,
--   "product_barcode" TEXT,
--   "volume" TEXT,
--   "contractor_egais_id" TEXT,
--   "expiration_date" TEXT,
--   "alcohol_percent" TEXT,
--   "label_box" TEXT,
--   "label_pallet" TEXT,
--   "date_manufacture" TEXT,
--   "production_plan" TEXT,
--   "order_number" TEXT,
--   "quality_certificate" TEXT,
--   "pieces_per_package" TEXT,
--   "packaging_per_pallet" TEXT,
--   "labels_per_box" TEXT,
--   "labels_per_pallet" TEXT,
--   "nl" TEXT,
--   "ad_info1" TEXT,
--   "ad_info2" TEXT,
--   "operating_hours" TEXT,
--   "db" TEXT,
--   "doc_id" TEXT,

--   "status" "ReportStatus" DEFAULT 'IN_STOCK',
--   "createdAt" TIMESTAMP DEFAULT now(),
--   "updatedAt" TIMESTAMP DEFAULT now()
-- );

-- CREATE TABLE IF NOT EXISTS "pallets" (
--   "id" TEXT PRIMARY KEY,
--   "pallet_number" INT,
--   "pallet_label" TEXT,
--   "status" "PalletStatus" DEFAULT 'ACTIVE',
--   "report_id" TEXT NOT NULL REFERENCES "reports"("id") ON DELETE CASCADE,
--   "createdAt" TIMESTAMP DEFAULT now(),
--   "updatedAt" TIMESTAMP DEFAULT now()
-- );

-- CREATE TABLE IF NOT EXISTS "boxes" (
--   "id" TEXT PRIMARY KEY,
--   "box_number" INT,
--   "box_label" TEXT,
--   "status" "BoxStatus" DEFAULT 'ACTIVE',
--   "report_id" TEXT NOT NULL REFERENCES "reports"("id") ON DELETE CASCADE,
--   "pallet_id" TEXT REFERENCES "pallets"("id") ON DELETE SET NULL,
--   "createdAt" TIMESTAMP DEFAULT now(),
--   "updatedAt" TIMESTAMP DEFAULT now()
-- );

-- CREATE TABLE IF NOT EXISTS "codes" (
--   "id" TEXT PRIMARY KEY,
--   "code" TEXT UNIQUE NOT NULL,
--   "akciz" TEXT NOT NULL,
--   "box_number" INT,
--   "box_label" TEXT,
--   "pallet_number" INT,
--   "pallet_label" TEXT,
--   "status" "CodeStatus" DEFAULT 'IN_STOCK',
--   "report_id" TEXT NOT NULL REFERENCES "reports"("id") ON DELETE CASCADE,
--   "box_id" TEXT REFERENCES "boxes"("id") ON DELETE SET NULL
-- );


-- CREATE TABLE IF NOT EXISTS "contractors" (
--   "id" TEXT PRIMARY KEY,
--   "code" TEXT NOT NULL,
--   "name" TEXT NOT NULL,
--   "displayName" TEXT,
--   "exportFormat" TEXT NOT NULL,
--   "barcodeType" TEXT NOT NULL,
--   "fileNameFormat" TEXT NOT NULL,
--   "lineNumber" TEXT,
--   "contractorEgaisId" TEXT,
--   "shipperEgaisId" TEXT,
--   "shipperName" TEXT,
--   "recipientEgaisId" TEXT,
--   "recipientName" TEXT,
--   "ssccExtension" TEXT,
--   "gs1Code" TEXT,
--   "additionalInfo" TEXT,
--   "createdAt" TIMESTAMP DEFAULT now(),
--   "updatedAt" TIMESTAMP DEFAULT now()
-- );

-- CREATE TABLE IF NOT EXISTS "nomenclatures" (
--   "id" TEXT PRIMARY KEY,
--   "code" TEXT  NOT NULL,
--   "name" TEXT NOT NULL,
--   "displayName" TEXT NOT NULL,
--   "productBarcode" TEXT  NOT NULL,
--   "volume" TEXT NOT NULL,
--   "egaisCode" TEXT  NOT NULL,
--   "externalCode" TEXT,
--   "expirationDate" TEXT,
--   "alcoholPercent" TEXT NOT NULL,
--   "contractorId" TEXT REFERENCES "contractors"("id") ON DELETE SET NULL,
--   "labelBox" TEXT,
--   "labelPallet" TEXT,
--   "adInfo1" TEXT,
--   "adInfo2" TEXT,
--   "createdAt" TIMESTAMP DEFAULT now(),
--   "updatedAt" TIMESTAMP DEFAULT now()
-- );

