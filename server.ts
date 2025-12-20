import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import sliderRoutes from "./routes/slider";
import userRoutes from "./routes/user";
import bookRoutes from "./routes/book";
import adminRoutes from "./routes/admin";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON bodies

app.use("/api/sliders", sliderRoutes);

// Routes
app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/admin", adminRoutes);

// Default route for checking server
app.get("/", (_req, res) => {
  res.send("API is running...");
});

// Use PORT from environment or fallback to 4000
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
