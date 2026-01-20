import commentsModel from "../../DB/models/comments.mode.js";
import postModel from "../../DB/models/posts.model.js";
import userModel from "../../DB/models/user.model.js";

export const createPost = async (req, res, next) => {
  const { title, content, userId } = req.body;
  const post = new postModel({ title, content, userId });
  await post.save();
  return res.status(201).json({ message: "Done", post });
};

export const deleteByID = async (req, res, next) => {
  const { id } = req.params;
  const post = await postModel.destroy({ where: { id } });
  post > 0
    ? res.status(200).json({ message: "Deleted" })
    : res.status(404).json({ message: "Post not found" });
};

export const getAllPosts = async (req, res, next) => {
  const posts = await postModel.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: userModel,
        attributes: ["id", "name"],
      },
      {
        model: commentsModel,
        attributes: ["id", "content"],
      },
    ],
  });
  res.status(200).json({ message: "Done", posts });
};

export const getCommentCount = async (req, res, next) => {
  const posts = await postModel.findAll({
    include: {
      model: commentsModel,
      attributes: ["id"],
    },
  });
  return res.status(200).json({ message: "Done", posts });
};
