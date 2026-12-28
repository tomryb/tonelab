import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import { PrismaClient } from "../src/generated/prisma/client.js";

config({ path: "../../.env" });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to seed ToneLab.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

async function main() {
  // Without SEED_LOCAL_USER_PASSWORD the seeded moderator cannot sign in with a password.
  const seedPassword = process.env.SEED_LOCAL_USER_PASSWORD;
  const localPasswordHash = seedPassword ? await bcrypt.hash(seedPassword, 12) : null;
  await prisma.user.upsert({
    where: { email: "local@tonelab.dev" },
    update: {
      isModerator: true,
      ...(localPasswordHash ? { passwordHash: localPasswordHash } : {}),
    },
    create: {
      email: "local@tonelab.dev",
      displayName: "Tone Explorer",
      isModerator: true,
      passwordHash: localPasswordHash,
    },
  });

  const stompbox = await prisma.gearCategory.upsert({
    where: { slug: "stompbox" },
    update: {},
    create: { name: "Stompbox", slug: "stompbox" },
  });

  const brand = await prisma.brand.upsert({
    where: { slug: "tonelab-reference" },
    update: {},
    create: {
      name: "ToneLab Reference",
      slug: "tonelab-reference",
      website: null,
    },
  });

  const referenceDevice = await prisma.gearDevice.upsert({
    where: { slug: "reference-vintage-overdrive" },
    update: {},
    create: {
      name: "Vintage Overdrive",
      slug: "reference-vintage-overdrive",
      effectType: "Overdrive",
      description: "Example development model used to validate ToneLab workflows.",
      verificationStatus: "UNVERIFIED",
      brandId: brand.id,
      categoryId: stompbox.id,
      controls: {
        create: [
          { name: "Drive", sortOrder: 0 },
          { name: "Tone", sortOrder: 1 },
          { name: "Level", sortOrder: 2 },
        ],
      },
      powerRequirement: {
        create: {
          voltage: 9,
          currentMilliAmps: 25,
          currentType: "DC",
          polarity: "CENTER_NEGATIVE",
          connector: "2.1 mm",
        },
      },
    },
  });

  await Promise.all([
    prisma.toneRecipe.upsert({
      where: { id: "recipe-vintage-breakup" },
      update: {},
      create: {
        id: "recipe-vintage-breakup",
        name: "Vintage Breakup",
        goal: "Touch-sensitive blues rock overdrive",
        genre: "Blues",
        character: "Warm",
        description:
          "A dynamic starting point built around a low-gain overdrive and subtle ambience.",
        isPublic: true,
        steps: {
          create: [
            {
              sortOrder: 0,
              effectType: "Overdrive",
              alternatives: ["Distortion"],
              controlHints: { drive: "low", tone: "mid", level: "unity" },
              explanation:
                "Set a low gain value and let the guitar volume control shape the breakup.",
            },
            {
              sortOrder: 1,
              effectType: "Delay",
              controlHints: { mix: "low", feedback: "low" },
              explanation: "Use a subtle repeat to add depth without masking picking dynamics.",
            },
          ],
        },
      },
    }),
    prisma.toneRecipe.upsert({
      where: { id: "recipe-psychedelic-fuzz" },
      update: {},
      create: {
        id: "recipe-psychedelic-fuzz",
        name: "Psychedelic Fuzz",
        goal: "Textured psychedelic lead and rhythm",
        genre: "Psychedelic",
        character: "Experimental",
        description: "A structured fuzz chain that leaves room for modulation experiments.",
        isPublic: true,
        steps: {
          create: [
            {
              sortOrder: 0,
              effectType: "Fuzz",
              alternatives: ["Overdrive", "Distortion"],
              controlHints: { gain: "high", texture: "open" },
              explanation: "Start with an open, sustained fuzz voice.",
            },
            {
              sortOrder: 1,
              effectType: "Phaser",
              controlHints: { rate: "slow", depth: "medium" },
              explanation: "Add moderate movement without overwhelming the fuzz.",
            },
            {
              sortOrder: 2,
              effectType: "Delay",
              controlHints: { feedback: "medium", mix: "medium" },
              explanation:
                "Let repeats extend the modulation while retaining a clear first attack.",
            },
          ],
        },
      },
    }),
    prisma.toneRecipe.upsert({
      where: { id: "recipe-midnight-clean" },
      update: {},
      create: {
        id: "recipe-midnight-clean",
        name: "Midnight Clean",
        goal: "Spacious clean tone with a clear attack",
        genre: "Ambient",
        character: "Atmospheric",
        description:
          "A clean ambient chain focused on defined delay repeats and a wide reverb tail.",
        isPublic: true,
        steps: {
          create: [
            {
              sortOrder: 0,
              effectType: "Compressor",
              alternatives: ["Overdrive"],
              controlHints: { sustain: "low", blend: "high" },
              explanation: "Even out dynamics while preserving most of the dry signal.",
            },
            {
              sortOrder: 1,
              effectType: "Delay",
              controlHints: { feedback: "low", mix: "low" },
              explanation: "Use restrained delay to keep chord shapes readable.",
            },
            {
              sortOrder: 2,
              effectType: "Reverb",
              controlHints: { decay: "medium", mix: "medium" },
              explanation: "Add the main sense of space after the delay.",
            },
          ],
        },
      },
    }),
  ]);

  await prisma.preset.upsert({
    where: { id: "preset-vintage-overdrive-baseline" },
    update: {},
    create: {
      id: "preset-vintage-overdrive-baseline",
      name: "Vintage Breakup Baseline",
      description: "A restrained overdrive starting point for a dynamic rhythm and lead setup.",
      character: "Warm",
      genre: "Blues",
      authorName: "ToneLab Editorial",
      isPublic: true,
      devices: {
        create: {
          gearDeviceId: referenceDevice.id,
          sortOrder: 0,
          controlValues: {
            create: [
              { controlName: "Drive", value: "2.5" },
              { controlName: "Tone", value: "5.0" },
              { controlName: "Level", value: "6.0" },
            ],
          },
        },
      },
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
