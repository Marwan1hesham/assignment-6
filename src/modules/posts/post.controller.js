import { Router } from "express";
import {
  createPost,
  deleteByID,
  getAllPosts,
  getCommentCount,
} from "./post.service.js";
const postRouter = Router();

postRouter.post("/", createPost);

postRouter.delete("/:id", deleteByID);

postRouter.get("/details", getAllPosts);

postRouter.get("/comments-count", getCommentCount);

export default postRouter;
