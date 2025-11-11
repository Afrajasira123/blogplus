import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import path from "path";
import blogRouter from "./routers/blogRouter.js";

const app = express();
const port = 4000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("/public"));
app.use("/posts", blogRouter);

try {
  await mongoose.connect(
    "mongodb+srv://afrajasira20:afrajasiramongo@cluster0.jmaysda.mongodb.net/BLOGAPITESTING2?appName=Cluster0"
  );
  console.log("Database successfully connected");
  app.listen(port, () => {
    console.log(`API is running at http://localhost:${port}`);
  });
} catch (error) {
  console.log(error);
  process.exit(1);
}
