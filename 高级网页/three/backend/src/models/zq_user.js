/*
姓名：张乾  学号：24002120504
时间：2026-12-16 | 大模型：DeepSeek-V4.1-Flash
说明：用户表 zq_users 的数据访问层（不含密码字段的对外查询统一走 zq_safeFields）
*/
const zq_pool = require('../config/zq_db');

// 对外安全字段（剔除密码）
const zq_safeFields = 'zq_id AS zqId, zq_phone AS zqPhone, zq_nickname AS zqNickname, ' +
    'zq_role AS zqRole, zq_status AS zqStatus, zq_created_at AS zqCreatedAt';

// 按手机号查用户（含密码，用于登录校验）
async function zq_findByPhone(zq_phone) {
    const [zq_rows] = await zq_pool.query(
        'SELECT zq_id, zq_phone, zq_password, zq_nickname, zq_role, zq_status ' +
        'FROM zq_users WHERE zq_phone = ? LIMIT 1',
        [zq_phone]
    );
    return zq_rows[0] || null;
}

// 新建用户，返回自增 id
async function zq_create(zq_data) {
    const [zq_ret] = await zq_pool.query(
        'INSERT INTO zq_users (zq_phone, zq_password, zq_nickname, zq_role, zq_status) ' +
        'VALUES (?, ?, ?, ?, ?)',
        [zq_data.zq_phone, zq_data.zq_password, zq_data.zq_nickname || null, zq_data.zq_role || 'user', 1]
    );
    return zq_ret.insertId;
}

// 按 id 查用户（安全字段）
async function zq_findById(zq_id) {
    const [zq_rows] = await zq_pool.query(
        'SELECT ' + zq_safeFields + ' FROM zq_users WHERE zq_id = ? LIMIT 1',
        [zq_id]
    );
    return zq_rows[0] || null;
}

// 分页 + 关键词（手机号/昵称）查询用户列表（安全字段）
async function zq_list(zq_opt) {
    let zq_sql = 'SELECT ' + zq_safeFields + ' FROM zq_users WHERE 1=1';
    const zq_params = [];
    if (zq_opt.keyword) {
        zq_sql += ' AND (zq_phone LIKE ? OR zq_nickname LIKE ?)';
        zq_params.push('%' + zq_opt.keyword + '%', '%' + zq_opt.keyword + '%');
    }
    const [zq_count] = await zq_pool.query('SELECT COUNT(*) AS c FROM (' + zq_sql + ') t', zq_params);
    zq_sql += ' ORDER BY zq_id DESC LIMIT ? OFFSET ?';
    zq_params.push(zq_opt.size, zq_opt.offset);
    const [zq_rows] = await zq_pool.query(zq_sql, zq_params);
    return { total: zq_count[0].c, list: zq_rows };
}

module.exports = { zq_findByPhone, zq_create, zq_findById, zq_list };
