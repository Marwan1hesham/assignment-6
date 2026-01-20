import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("assignment_6", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

export const checkConnectionDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database successfully");
  } catch (error) {
    console.log("Connection to the database failed", error);
  }
};

export const checkSyncDB = async () => {
  try {
    await sequelize.sync({ alter: false });
    console.log("Sync established to the database successfully");
  } catch (error) {
    console.log("Sync the database failed", error);
  }
};
