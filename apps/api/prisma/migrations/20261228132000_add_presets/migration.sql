-- CreateTable
CREATE TABLE "Preset" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "character" TEXT,
    "genre" TEXT,
    "authorName" TEXT,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Preset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PresetDevice" (
    "id" TEXT NOT NULL,
    "presetId" TEXT NOT NULL,
    "gearDeviceId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "PresetDevice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PresetControlValue" (
    "id" TEXT NOT NULL,
    "presetDeviceId" TEXT NOT NULL,
    "controlName" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "PresetControlValue_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Preset_userId_isPublic_idx" ON "Preset"("userId", "isPublic");

-- CreateIndex
CREATE UNIQUE INDEX "PresetDevice_presetId_sortOrder_key" ON "PresetDevice"("presetId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "PresetControlValue_presetDeviceId_controlName_key" ON "PresetControlValue"("presetDeviceId", "controlName");

-- AddForeignKey
ALTER TABLE "Preset" ADD CONSTRAINT "Preset_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PresetDevice" ADD CONSTRAINT "PresetDevice_presetId_fkey" FOREIGN KEY ("presetId") REFERENCES "Preset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PresetDevice" ADD CONSTRAINT "PresetDevice_gearDeviceId_fkey" FOREIGN KEY ("gearDeviceId") REFERENCES "GearDevice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PresetControlValue" ADD CONSTRAINT "PresetControlValue_presetDeviceId_fkey" FOREIGN KEY ("presetDeviceId") REFERENCES "PresetDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
