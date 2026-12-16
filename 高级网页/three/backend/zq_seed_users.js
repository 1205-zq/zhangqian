/*
姓名：张乾  学号：24002120504
时间：2026-12-16 | 大模型：DeepSeek-V4.1-Flash
说明：创建 zq_users 表并写入 8 条测试用户（密码统一为 123456，已 bcrypt 加密）
运行：cd backend && node zq_seed_users.js
*/
require('dotenv').config();
const zq_pool = require('./src/config/zq_db');

// 密码 123456 的 bcrypt 哈希（cost=10）
const zq_HASH = '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.';

const zq_createSql = `
CREATE TABLE IF NOT EXISTS zq_users (
  zq_id INT AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
  zq_phone VARCHAR(20) NOT NULL UNIQUE COMMENT '手机号（登录账号）',
  zq_password VARCHAR(100) NOT NULL COMMENT '密码（bcrypt 哈希）',
  zq_nickname VARCHAR(50) DEFAULT NULL COMMENT '昵称',
  zq_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：user 普通用户 / admin 管理员',
  zq_status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1 正常 / 0 禁用',
  zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  zq_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
`;

const zq_rows = [
    ['13800000001', zq_HASH, '张同学', 'user', 1],
    ['13800000002', zq_HASH, '李同学', 'user', 1],
    ['13800000003', zq_HASH, '王同学', 'user', 1],
    ['13800000004', zq_HASH, '赵同学', 'user', 1],
    ['13800000005', zq_HASH, '刘同学', 'user', 1],
    ['13800000006', zq_HASH, '陈同学', 'user', 1],
    ['13800000007', zq_HASH, '杨同学', 'user', 1],
    ['13800000008', zq_HASH, '管理员', 'admin', 1]
];

(async () => {
    try {
        await zq_pool.query(zq_createSql);
        console.log('[zq_seed] zq_users 表已就绪');
        const [cnt] = await zq_pool.query('SELECT COUNT(*) AS c FROM zq_users');
        if (cnt[0].c === 0) {
            await zq_pool.query(
                'INSERT INTO zq_users (zq_phone, zq_password, zq_nickname, zq_role, zq_status) VALUES ?',
                [zq_rows]
            );
            console.log('[zq_seed] 已插入', zq_rows.length, '条测试用户（密码均为 123456）');
        } else {
            console.log('[zq_seed] zq_users 已有', cnt[0].c, '条数据，跳过插入');
        }
        await zq_pool.end();
        process.exit(0);
    } catch (e) {
        console.error('[zq_seed] 失败:', e.message);
        process.exit(1);
    }
})();
