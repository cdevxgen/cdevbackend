import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { connectDB } from "./db/db.js";
import galleryRouter from "./routes/gallery.router.js";
import authRouter from "./routes/auth.router.js";
import annadataRouter from "./routes/annadata.router.js";
import serviceRoutes from "./routes/service.router.js";
import visitorRoutes from "./routes/visitor.router.js";

const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();

// ✅ Enable CORS for both localhost and production frontend
app.use(
  cors({
    origin: [
      "http://localhost:3000", // Local frontend
      "https://www.doddaghattachandresh.in",
      "https://doddaghattachandresh.in",
      "https://doddaghattachandresh.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

connectDB();

app.use("/api/auth", authRouter);

app.use("/api/gallery", galleryRouter);
app.use("/api/annadata", annadataRouter);
app.use("/api/services", serviceRoutes);
app.use("/api/v4/visitors", visitorRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(8080, () => {
  console.log("server running 8080");
});
