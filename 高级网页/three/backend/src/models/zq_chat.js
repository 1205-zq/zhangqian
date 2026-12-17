/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：在线客服会话表 zq_chat_messages 的数据访问层
*/
const zq_pool = require('../config/zq_db');

const zq_fields = 'zq_id AS zqId, zq_user_id AS zqUserId, zq_session AS zqSession, ' +
    'zq_role AS zqRole, zq_content AS zqContent, zq_created_at AS zqCreatedAt';

// 按会话标识拉取最近的一批对话（按时间正序返回）
async function zq_listBySession(zq_session, zq_limit) {
    const [zq_rows] = await zq_pool.query(
        'SELECT ' + zq_fields + ' FROM zq_chat_messages WHERE zq_session = ? ' +
        'ORDER BY zq_id DESC LIMIT ?',
        [zq_session, zq_limit]
    );
    return zq_rows.reverse();
}

// 写入一条对话，返回完整记录
async function zq_create(zq_data) {
    const [zq_ret] = await zq_pool.query(
        'INSERT INTO zq_chat_messages (zq_user_id, zq_session, zq_role, zq_content) VALUES (?, ?, ?, ?)',
        [zq_data.zqUserId || null, zq_data.zqSession, zq_data.zqRole, zq_data.zqContent]
    );
    const [zq_rows] = await zq_pool.query(
        'SELECT ' + zq_fields + ' FROM zq_chat_messages WHERE zq_id = ? LIMIT 1',
        [zq_ret.insertId]
    );
    return zq_rows[0];
}

module.exports = { zq_listBySession, zq_create };
