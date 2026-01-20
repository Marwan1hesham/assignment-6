import express from "express";
import { checkConnectionDB, checkSyncDB } from "./DB/connectionDB.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.get("/", (req, res, next) => {
    return res.status(200).json({ message: "Welcome on my app" });
  });

  checkConnectionDB();
  checkSyncDB();

  app.get("{/*demo}", (req, res, next) => {
    return res
      .status(404)
      .json({ messaege: "404 Page not found", statusCode: 404 });
  });

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

export default bootstrap;
