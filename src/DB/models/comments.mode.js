import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import userModel from "./user.model.js";
import postModel from "./posts.model.js";

class commentsModel extends Model {}

commentsModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    modelName: "Comment",
  },
);

commentsModel.belongsTo(postModel, {
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

postModel.hasMany(commentsModel, {
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

commentsModel.belongsTo(userModel, {
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

userModel.hasOne(commentsModel, {
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

export default commentsModel;
