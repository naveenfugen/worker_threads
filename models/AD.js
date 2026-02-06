const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelizerDatabase");

const Ad = sequelize.define(
  "Ad",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    company: { type: DataTypes.STRING },
    offer: { type: DataTypes.STRING },
    ad_type: { type: DataTypes.STRING },
    location_range: { type: DataTypes.STRING },
    start_date: { type: DataTypes.DATE },
    end_date: { type: DataTypes.DATE },
    url: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2) },
    location: { type: DataTypes.STRING },
    latitude: { type: DataTypes.DECIMAL(10, 7) },
    longitude: { type: DataTypes.DECIMAL(10, 7) },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: { isIn: [[0, 1]] },
    },
    image: { type: DataTypes.STRING },
  },
  {
    tableName: "all_ads",

    timestamps: true,        // ✅ enable timestamps
    paranoid: true,          // ✅ enable deleted_at
    underscored: true,       // 🔥 snake_case everywhere

    createdAt: "created_at", // 🔥 explicit mapping
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  }
);

module.exports = Ad;
