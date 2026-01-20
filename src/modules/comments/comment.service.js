import { Op } from "sequelize";
import commentsModel from "../../DB/models/comments.mode.js";
import userModel from "../../DB/models/user.model.js";
import postModel from "../../DB/models/posts.model.js";

export const createComments = async (req, res, next) => {
  try {
    const { content, userId, PostId } = req.body;
    const comments = await commentsModel.bulkCreate(req.body);
    return res.status(201).json({ message: "Done", comments });
  } catch (error) {
    console.log(error);
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId, content } = req.body;
    const comment = await commentsModel.findByPk(id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    if (comment.userId != userId) {
      return res
        .status(400)
        .json({ message: "You are not authorized to edit this comment" });
    }
    comment.content = content;
    comment.save();
    return res.status(403).json({ message: "Updated", comment });
  } catch (error) {
    console.log(error);
  }
};

export const findOrCreateComment = async (req, res, next) => {
  try {
    const { postId, userId } = req.body;
    const comment = await commentsModel.findOrCreate({
      where: {
        postId,
        userId,
      },
    });
    return res.status(200).json({ message: "Done", comment });
  } catch (error) {
    console.log(error);
  }
};

export const GetCommentByWord = async (req, res, next) => {
  try {
    const { word } = req.query;
    const comment = await commentsModel.findAll({
      where: { content: { [Op.like]: `%${word}%` } },
    });
    return res.status(200).json({ message: "Done", comment });
  } catch (error) {
    console.log(error);
  }
};

export const mostRecent = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const comments = await commentsModel.findAll({
      where: {
        postId,
      },
      limit: 3,
      order: [["createdAt", "DESC"]],
    });
    return res.status(200).json({ message: "Done", comments });
  } catch (error) {
    console.log(error);
  }
};

export const GetCommentByPK = async (req, res, next) => {
  try {
    const { id } = req.params;
    const comment = await commentsModel.findByPk(id, {
      include: [
        {
          model: userModel,
        },
        {
          model: postModel,
        },
      ],
    });
    return res.status(200).json({ message: "Done", comment });
  } catch (error) {
    console.log(error);
  }
};
