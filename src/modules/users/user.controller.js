import { Router } from "express";
import { createByPK, createUser, findByEmail, getByPK } from "./user.service.js";
const userRouter = Router();

userRouter.post("/signup", createUser);

userRouter.put("/:id", createByPK);

userRouter.get("/by-email", findByEmail);

userRouter.get("/:id", getByPK);

export default userRouter;
