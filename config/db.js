const { Sequelize } = require('sequelize');
require('dotenv').config();

// Use DB_URI if available, otherwise fallback to separate config variables
const sequelize = process.env.DATABASE_URL 
  ? new Sequelize(process.env.DATABASE_URL, { dialect: 'postgres', logging: false })
  : new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
      host: process.env.DB_HOST || '127.0.0.1',
      dialect: 'postgres',
      logging: false, // Set to console.log to see raw SQL queries
    });

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('🚀 PostgreSQL Database connected successfully via Sequelize.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };