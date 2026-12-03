import { DataTypes } from "sequelize";
import sequelize from "../../config/configDB.js";
import { STATUSES } from "../../constants/index.js";

const Task = sequelize.define("Task", {
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: { notEmpty: true },
  },
  description: { type: DataTypes.TEXT, allowNull: false, defaultValue: "" },
  status: {
    type: DataTypes.ENUM(...STATUSES),
    allowNull: false,
    defaultValue: "todo",
  },
  userId: { type: DataTypes.INTEGER, allowNull: false },
});

Task.STATUSES = STATUSES;

export default Task;
