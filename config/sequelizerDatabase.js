const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false, // turn off SQL logs
    define: {
      timestamps: true,   // ✅ use timestamps
      paranoid: true,     // ✅ use deleted_at
      underscored: true,  // 🔥 map createdAt → created_at
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

module.exports = sequelize;
