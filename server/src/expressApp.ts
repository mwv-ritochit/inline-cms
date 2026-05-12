import express from "express";
import cors from "cors";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";

import { swaggerSpec } from "./config/swagger.config.js";
import { env } from "./utils/env.util.js";
import { Forbidden } from "./types/error.types.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app: express.Application = express();
app.disable("x-powered-by");

app.use(express.json({ limit: "10mb" }));
app.use(cors({
    origin: (origin, callback) => {
        if(!origin) {
            return callback(null, true);
        }

        if (!env.CORS_ALLOWED_ORIGINS.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Forbidden("Not allowed by CORS!"), false);
    }
}));
app.use(morgan("dev")); // combined for detailed
app.use(express.urlencoded({ extended: true }));

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// health-route
app.use("/health", (req, res) => {
    res.status(200).json({
        message: "ok"
    });
});


app.use(errorHandler);

export default app;