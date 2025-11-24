import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import routes from "./routes/routes.js"
import connectDB from "./config/db.js"

import dotenv from "dotenv"
dotenv.config()

// Connect to MongoDB
connectDB();

const app = express();

// CORS setup
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json())
app.use(cookieParser())

// Route
app.use("/api/v1", routes)


// Root Route
app.get("/", (req, res)=>{
    res.send("Server is running..")
})


const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

