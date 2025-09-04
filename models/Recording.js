const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Recording = sequelize.define("Recording", {
  filename: { type: DataTypes.STRING, allowNull: false },
  size: { type: DataTypes.INTEGER, allowNull: false },
  url: { type: DataTypes.STRING, allowNull: false },
}, {
  timestamps: true,
});

module.exports = Recording;
