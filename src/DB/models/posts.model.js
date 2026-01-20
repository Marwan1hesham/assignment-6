import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import userModel from "./user.model.js";

class postModel extends Model {}

postModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: userModel,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Post",
  },
);

export default postModel;
