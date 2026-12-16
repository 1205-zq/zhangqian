/*
姓名：张乾  学号：24002120504
时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
说明：MySQL 连接池，数据库凭据从 backend/.env 读取
*/

const mysql = require('mysql2/promise');
require('dotenv').config();

const zqPool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = zqPool;
