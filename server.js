import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("MarketTracker API is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
