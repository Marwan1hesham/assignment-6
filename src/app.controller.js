import express from "express";
import { checkConnectionDB, checkSyncDB } from "./DB/connectionDB.js";
import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());

  app.get("/", (req, res, next) => {
    return res.status(200).json({ message: "Welcome on my app" });
  });

  checkConnectionDB();
  checkSyncDB();

  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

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
