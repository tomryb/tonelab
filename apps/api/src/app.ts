import cors from "cors";
import express from "express";
import helmet from "helmet";
import { config } from "./config.js";
import { authContextMiddleware } from "./lib/auth-session.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";
import { apiRouter } from "./routes/index.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: config.WEB_ORIGIN, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(authContextMiddleware);
app.use("/api", apiRouter);
app.use(notFound);
app.use(errorHandler);
