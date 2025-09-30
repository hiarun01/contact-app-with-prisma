import express from "express";
import contactRoutes from "./routes/contact.route.js";
import "dotenv/config";
import {connectDB} from "./config/db.js";
import cors from "cors";
import authRoutes from "./routes/auth.route.js";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

// cors
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// api routes
app.use("/api/", contactRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});
