import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

const app = express();

dotenv.config();

const PORT = process.env.PORT || 7000;

const MONGOURL = process.env.MONGO_URL;

mongoose.connect(MONGOURL).then(() => {
  console.log("Database koneksaun no susesu.");
  app.listen(PORT, () => {
    console.log(`Server lao hela iha port ${PORT}`);
  });
});

const userSchema = new mongoose.Schema({
  naran: String,
  sexu: String,
  idade: Number,
});

const UserModel = mongoose.model("c_identidades", userSchema);
app.get("/getUsers", async (req, res) => {
  const userData = await UserModel.find();
  res.json(userData);
});
