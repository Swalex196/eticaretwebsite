import express from "express";
import connectDB from "./db.js";

const app = express();
connectDB();

app.get("/", (req, res) => res.send("API çalışıyor!"));

app.listen(5000, () => console.log("🚀 Server http://localhost:5000 üzerinde çalışıyor"));
