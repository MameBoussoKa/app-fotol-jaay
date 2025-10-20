import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import config from "./config/env.js";
import corsOptions, { corsDevOptions } from "./config/cors.js";
import router from "./routes/index.routes.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  config.NODE_ENV === "development" ? cors(corsDevOptions) : cors(corsOptions)
);
app.use(helmet());
app.use(morgan("dev"));

// Static uploads (photos)
app.use("/uploads", express.static("uploads"));

app.use("/api", router);

// Error handler (last middleware)
app.use(errorHandler);

export default app;
