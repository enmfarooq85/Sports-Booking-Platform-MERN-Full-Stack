import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import compression from "compression";

import connectDB from "../db/db.js";
import router from "../routes/routes.js";
import { ALLOWED_ORIGINS } from "../secrets/secrets.js";
import ApiResponse from "../utils/api-response.js";
import { generalLimiter } from "../middlewares/rate-limiting.js";

// Express App
const app = express();

// Global Middlewares
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS!"));
      }
    },
    credentials: true,
  }),
);
app.use(compression());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

// Db Connection
connectDB();

// Creating Main Route For All Request
app.use("/api/v1/", generalLimiter, router);

// No Routes Foud
app.use((_, res) => {
  return res.status(404).send({ message: "No Routes Found." });
});
// Global Error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof Error) {
    res.status(400).send(
      new ApiResponse({
        data: null,
        message: err?.message,
        statusCode: 400,
        success: false,
      }),
    );
  } else {
    res.status(500).send(
      new ApiResponse({
        data: null,
        message: err?.message,
        statusCode: 500,
        success: false,
      }),
    );
  }
});

export default app;
