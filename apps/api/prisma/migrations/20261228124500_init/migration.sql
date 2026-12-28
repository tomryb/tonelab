
-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('VERIFIED', 'COMMUNITY', 'UNVERIFIED');

-- CreateEnum
CREATE TYPE "OwnershipStatus" AS ENUM ('OWNED', 'SOLD', 'LOANED');

-- CreateEnum
CREATE TYPE "ConnectionType" AS ENUM ('SIGNAL', 'POWER');

-- CreateEnum
CREATE TYPE "CurrentType" AS ENUM ('AC', 'DC');

-- CreateEnum
CREATE TYPE "Polarity" AS ENUM ('CENTER_NEGATIVE', 'CENTER_POSITIVE');

-- CreateTable
CREATE TABLE "Brand" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "website" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Brand_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "GearCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearDevice" (
    "id" TEXT NOT NULL,
    "brandId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "effectType" TEXT,
    "description" TEXT,
    "imageUrl" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GearDevice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearControl" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "minLabel" TEXT,
    "maxLabel" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "GearControl_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearSpecification" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "unit" TEXT,

    CONSTRAINT "GearSpecification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearPowerRequirement" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "voltage" DECIMAL(5,2),
    "currentMilliAmps" INTEGER,
    "currentType" "CurrentType",
    "polarity" "Polarity",
    "connector" TEXT,
    "notes" TEXT,

    CONSTRAINT "GearPowerRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearConnector" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "direction" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "GearConnector_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearManual" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "language" TEXT,

    CONSTRAINT "GearManual_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GearSource" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "GearSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserGear" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "nickname" TEXT,
    "purchaseDate" TIMESTAMP(3),
    "purchasePrice" DECIMAL(12,2),
    "currency" TEXT,
    "condition" TEXT,
    "serialNumber" TEXT,
    "ownership" "OwnershipStatus" NOT NULL DEFAULT 'OWNED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserGear_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserGearPhoto" (
    "id" TEXT NOT NULL,
    "userGearId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "altText" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserGearPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserGearNote" (
    "id" TEXT NOT NULL,
    "userGearId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserGearNote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pedalboard" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pedalboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PedalboardItem" (
    "id" TEXT NOT NULL,
    "boardId" TEXT NOT NULL,
    "userGearId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "positionX" INTEGER,
    "positionY" INTEGER,

    CONSTRAINT "PedalboardItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PedalboardConnection" (
    "id" TEXT NOT NULL,
    "boardId" TEXT NOT NULL,
    "fromItemId" TEXT NOT NULL,
    "toItemId" TEXT NOT NULL,
    "type" "ConnectionType" NOT NULL DEFAULT 'SIGNAL',

    CONSTRAINT "PedalboardConnection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PedalboardSetting" (
    "id" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "controlName" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "PedalboardSetting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserPowerSupply" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "notes" TEXT,

    CONSTRAINT "UserPowerSupply_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PowerSupplyOutput" (
    "id" TEXT NOT NULL,
    "supplyId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "maxMilliAmps" INTEGER NOT NULL,
    "voltage" DECIMAL(5,2) NOT NULL,
    "currentType" "CurrentType" NOT NULL,
    "polarity" "Polarity",
    "isolated" BOOLEAN NOT NULL DEFAULT false,
    "connector" TEXT,

    CONSTRAINT "PowerSupplyOutput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PowerAssignment" (
    "id" TEXT NOT NULL,
    "supplyId" TEXT NOT NULL,
    "outputId" TEXT NOT NULL,
    "userGearId" TEXT NOT NULL,
    "boardItemId" TEXT,

    CONSTRAINT "PowerAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ToneRecipe" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "name" TEXT NOT NULL,
    "goal" TEXT NOT NULL,
    "genre" TEXT,
    "character" TEXT,
    "description" TEXT,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ToneRecipe_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ToneRecipeStep" (
    "id" TEXT NOT NULL,
    "recipeId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "effectType" TEXT NOT NULL,
    "controlHints" JSONB,
    "explanation" TEXT,
    "alternatives" TEXT[],

    CONSTRAINT "ToneRecipeStep_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Brand_name_key" ON "Brand"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Brand_slug_key" ON "Brand"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "GearCategory_name_key" ON "GearCategory"("name");

-- CreateIndex
CREATE UNIQUE INDEX "GearCategory_slug_key" ON "GearCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "GearDevice_slug_key" ON "GearDevice"("slug");

-- CreateIndex
CREATE INDEX "GearDevice_brandId_categoryId_idx" ON "GearDevice"("brandId", "categoryId");

-- CreateIndex
CREATE INDEX "GearControl_deviceId_idx" ON "GearControl"("deviceId");

-- CreateIndex
CREATE INDEX "GearSpecification_deviceId_idx" ON "GearSpecification"("deviceId");

-- CreateIndex
CREATE UNIQUE INDEX "GearPowerRequirement_deviceId_key" ON "GearPowerRequirement"("deviceId");

-- CreateIndex
CREATE INDEX "GearConnector_deviceId_idx" ON "GearConnector"("deviceId");

-- CreateIndex
CREATE INDEX "GearManual_deviceId_idx" ON "GearManual"("deviceId");

-- CreateIndex
CREATE INDEX "GearSource_deviceId_idx" ON "GearSource"("deviceId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "UserGear_userId_deviceId_idx" ON "UserGear"("userId", "deviceId");

-- CreateIndex
CREATE INDEX "Pedalboard_userId_idx" ON "Pedalboard"("userId");

-- CreateIndex
CREATE INDEX "PedalboardItem_boardId_userGearId_idx" ON "PedalboardItem"("boardId", "userGearId");

-- CreateIndex
CREATE UNIQUE INDEX "PedalboardItem_boardId_sortOrder_key" ON "PedalboardItem"("boardId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "PedalboardSetting_itemId_controlName_key" ON "PedalboardSetting"("itemId", "controlName");

-- CreateIndex
CREATE INDEX "UserPowerSupply_userId_idx" ON "UserPowerSupply"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "PowerSupplyOutput_supplyId_number_key" ON "PowerSupplyOutput"("supplyId", "number");

-- CreateIndex
CREATE UNIQUE INDEX "PowerAssignment_outputId_userGearId_key" ON "PowerAssignment"("outputId", "userGearId");

-- CreateIndex
CREATE INDEX "ToneRecipe_userId_isPublic_idx" ON "ToneRecipe"("userId", "isPublic");

-- CreateIndex
CREATE UNIQUE INDEX "ToneRecipeStep_recipeId_sortOrder_key" ON "ToneRecipeStep"("recipeId", "sortOrder");

-- AddForeignKey
ALTER TABLE "GearDevice" ADD CONSTRAINT "GearDevice_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearDevice" ADD CONSTRAINT "GearDevice_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "GearCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearControl" ADD CONSTRAINT "GearControl_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearSpecification" ADD CONSTRAINT "GearSpecification_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearPowerRequirement" ADD CONSTRAINT "GearPowerRequirement_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearConnector" ADD CONSTRAINT "GearConnector_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearManual" ADD CONSTRAINT "GearManual_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GearSource" ADD CONSTRAINT "GearSource_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserGear" ADD CONSTRAINT "UserGear_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserGear" ADD CONSTRAINT "UserGear_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "GearDevice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserGearPhoto" ADD CONSTRAINT "UserGearPhoto_userGearId_fkey" FOREIGN KEY ("userGearId") REFERENCES "UserGear"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserGearNote" ADD CONSTRAINT "UserGearNote_userGearId_fkey" FOREIGN KEY ("userGearId") REFERENCES "UserGear"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pedalboard" ADD CONSTRAINT "Pedalboard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardItem" ADD CONSTRAINT "PedalboardItem_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "Pedalboard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardItem" ADD CONSTRAINT "PedalboardItem_userGearId_fkey" FOREIGN KEY ("userGearId") REFERENCES "UserGear"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardConnection" ADD CONSTRAINT "PedalboardConnection_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "Pedalboard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardConnection" ADD CONSTRAINT "PedalboardConnection_fromItemId_fkey" FOREIGN KEY ("fromItemId") REFERENCES "PedalboardItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardConnection" ADD CONSTRAINT "PedalboardConnection_toItemId_fkey" FOREIGN KEY ("toItemId") REFERENCES "PedalboardItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedalboardSetting" ADD CONSTRAINT "PedalboardSetting_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "PedalboardItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPowerSupply" ADD CONSTRAINT "UserPowerSupply_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PowerSupplyOutput" ADD CONSTRAINT "PowerSupplyOutput_supplyId_fkey" FOREIGN KEY ("supplyId") REFERENCES "UserPowerSupply"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PowerAssignment" ADD CONSTRAINT "PowerAssignment_supplyId_fkey" FOREIGN KEY ("supplyId") REFERENCES "UserPowerSupply"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PowerAssignment" ADD CONSTRAINT "PowerAssignment_outputId_fkey" FOREIGN KEY ("outputId") REFERENCES "PowerSupplyOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PowerAssignment" ADD CONSTRAINT "PowerAssignment_userGearId_fkey" FOREIGN KEY ("userGearId") REFERENCES "UserGear"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PowerAssignment" ADD CONSTRAINT "PowerAssignment_boardItemId_fkey" FOREIGN KEY ("boardItemId") REFERENCES "PedalboardItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ToneRecipe" ADD CONSTRAINT "ToneRecipe_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ToneRecipeStep" ADD CONSTRAINT "ToneRecipeStep_recipeId_fkey" FOREIGN KEY ("recipeId") REFERENCES "ToneRecipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

