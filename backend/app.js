import { configDotenv } from "dotenv";
configDotenv();

import bodyParser from "body-parser";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import hpp from "hpp";
import cors from "cors";
import express from "express";
import connectDB from "./utility/connectDB.js";
import router from "./routes/api.js";

connectDB();
const app = express();

// 🧠 Security Middleware
app.use(cors());
app.use(helmet());
app.use(hpp());

// ⚙️ Body Parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(bodyParser.json());

// 🚦 Rate Limiting
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 3000,
	message: "Too many requests, please try again later.",
});
app.use(limiter);

app.use("/api/v1", router);
app.use((req, res) => {
	res.status(404).json({ status: "fail", data: "Not found" });
});

export default app;
