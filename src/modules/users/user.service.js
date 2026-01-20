import { where } from "sequelize";
import userModel from "../../DB/models/user.model.js";

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const userExists = await userModel.findOne({ where: { email } });
    if (userExists) {
      return res.status(409).json({ message: "Email already exists" });
    }
    const user = userModel.build({ name, email, password, role });
    await user.save();
    return res.status(201).json({ message: "Done", user });
  } catch (error) {
    console.log(error);
  }
};

export const createByPK = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const { id } = req.params;
    const user = await userModel.upsert({ name, email, password, role });
    return res.status(200).json({ message: "Done", user });
  } catch (error) {
    console.log(error);
  }
};

export const findByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    const user = await userModel.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "Done", user });
  } catch (error) {
    console.log(error);
  }
};

export const getByPK = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userModel.findByPk(id, {
      attributes: { exclude: ["role"] },
    });
    return res.status(200).json({ message: "Done", user });
  } catch (error) {
    console.log(error);
  }
};
