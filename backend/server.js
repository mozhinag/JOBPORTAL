import express from "express";
import colors from "colors";
import morgan from "morgan";
import dotenv from "dotenv";
import jobRoutes from './routes/jobRoutes.js';
import { connectDB } from "./config/Db.js";


dotenv.config();

connectDB();

const app = express();
app.use(express.json());
// app.use(express.urlencoded({ extended: false }));


// routes
app.use("/api/jobs", jobRoutes);


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`.bgCyan.bold.black)
})
