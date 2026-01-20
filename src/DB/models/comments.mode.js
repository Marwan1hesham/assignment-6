import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import userModel from "./user.model.js";
import postModel from "./posts.model.js";

class commentsModel extends Model {}
commentsModel.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  postID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: postModel,
      key: "id",
    },
  },
  userID: {
    type: DataTypes.INTEGER,
    allowNullL: false,
    references: {
      model: userModel,
      key: "id",
    },
  },
});
