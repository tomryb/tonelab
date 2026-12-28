import { Router } from "express";
import { authRouter } from "./auth.js";
import { communityRouter } from "./community.js";
import { gearRouter } from "./gear.js";
import { healthRouter } from "./health.js";
import { pedalboardsRouter } from "./pedalboards.js";
import { powerRouter } from "./power.js";
import { presetsRouter } from "./presets.js";
import { toneAssistantRouter } from "./tone-assistant.js";
import { toneRecipesRouter } from "./tone-recipes.js";
import { userGearRouter } from "./user-gear.js";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/gear", gearRouter);
apiRouter.use("/pedalboards", pedalboardsRouter);
apiRouter.use("/power", powerRouter);
apiRouter.use("/presets", presetsRouter);
apiRouter.use("/tone-recipes", toneRecipesRouter);
apiRouter.use("/tone-assistant", toneAssistantRouter);
apiRouter.use("/community", communityRouter);
apiRouter.use("/user-gear", userGearRouter);
