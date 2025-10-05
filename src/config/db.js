// src/config/db.js
require("dotenv").config();
const { createConnection } = require('typeorm');
const Department = require('../models/Department');
const Employee = require('../models/Employee');
const LeaveRequest = require('../models/LeaveRequest');

const connectDB = async () => {
  try {
    const connection = await createConnection({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [Department, Employee, LeaveRequest],
      synchronize: false, // Use migrations in production
      logging: process.env.NODE_ENV === 'development',
      migrations: ['migrations/*.js'],
      cli: {
        migrationsDir: 'migrations',
      },
    });
    console.log('MySQL connected');
    return connection;
  } catch (err) {
    console.error('DB connection error:', err);
    process.exit(1);
  }
};

module.exports = { connectDB };