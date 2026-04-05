import express from "express";
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT;

const app = express();

app.get("/", async (req, res) => {
  res.send("Server is ready!");
});

app.listen(PORT, () => {
  console.log(`Server has started on port ${PORT}`);
});
