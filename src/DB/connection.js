import { Sequelize } from "sequelize";
import {
  DB_NAME,
  DB_HOST,
  DB_PASSWORD,
  DB_USER,
} from "../../config/config.service.js";

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: "mysql",
});

export const checkDBConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.");
  } catch (error) {
    console.log("Database Failed to connect");
  }
};

export const checkDBSync = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("Database synchronized successfully.");
  } catch (error) {
    console.log("Database Failed to synchronize");
  }
};