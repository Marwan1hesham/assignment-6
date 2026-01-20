import { Router } from "express";
import {
  createComments,
  findOrCreateComment,
  GetCommentByPK,
  GetCommentByWord,
  mostRecent,
  updateComment,
} from "./comment.service.js";
const commentRouter = Router();

commentRouter.post("/", createComments);

commentRouter.patch("/:id", updateComment);

commentRouter.get("/find-or-create", findOrCreateComment);

commentRouter.get("/search", GetCommentByWord);

commentRouter.get("/newest/:postId", mostRecent);

commentRouter.get("/details/:id", GetCommentByPK);

export default commentRouter;
