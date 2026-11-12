import express from "express";
import cors from "cors";

import applicationRoutes from "./routes/applicationRoutes.js";

import requestLogger from "./middleware/requestLogger.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json());

app.use(requestLogger);

app.use("/api/applications", applicationRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;