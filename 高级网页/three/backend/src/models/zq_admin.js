/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：管理后台数据访问层，负责用户 / 资料 / 客服会话的增删改查与仪表盘统计
*/
const zq_pool = require('../config/zq_db');

/* ---------------- 用户管理 ---------------- */

async function zq_userList(zq_query) {
    const zq_where = [];
    const zq_params = [];
    if (zq_query.zqKeyword) {
        zq_where.push('(zq_phone LIKE ? OR zq_nickname LIKE ?)');
        zq_params.push('%' + zq_query.zqKeyword + '%', '%' + zq_query.zqKeyword + '%');
    }
    const zq_whereSql = zq_where.length ? ' WHERE ' + zq_where.join(' AND ') : '';
    const zq_page = Math.max(Number(zq_query.zqPage) || 1, 1);
    const zq_pageSize = Math.min(Math.max(Number(zq_query.zqPageSize) || 8, 1), 50);

    const [zq_countRows] = await zq_pool.query('SELECT COUNT(*) AS zqTotal FROM zq_users' + zq_whereSql, zq_params);
    const [zq_rows] = await zq_pool.query(
        'SELECT zq_id AS zqId, zq_phone AS zqPhone, zq_nickname AS zqNickname, zq_role AS zqRole, ' +
        'zq_status AS zqStatus, zq_created_at AS zqCreatedAt FROM zq_users' + zq_whereSql +
        ' ORDER BY zq_id DESC LIMIT ? OFFSET ?',
        zq_params.concat([zq_pageSize, (zq_page - 1) * zq_pageSize])
    );
    return { zqList: zq_rows, zqTotal: zq_countRows[0].zqTotal, zqPage: zq_page, zqPageSize: zq_pageSize };
}

async function zq_userCreate(zq_data) {
    const [zq_ret] = await zq_pool.query(
        'INSERT INTO zq_users (zq_phone, zq_password, zq_nickname, zq_role, zq_status) VALUES (?, ?, ?, ?, ?)',
        [zq_data.zqPhone, zq_data.zqPassword, zq_data.zqNickname, zq_data.zqRole, zq_data.zqStatus]
    );
    return zq_ret.insertId;
}

async function zq_userUpdate(zq_id, zq_data) {
    const [zq_ret] = await zq_pool.query(
        'UPDATE zq_users SET zq_nickname = ?, zq_role = ?, zq_status = ? WHERE zq_id = ?',
        [zq_data.zqNickname, zq_data.zqRole, zq_data.zqStatus, zq_id]
    );
    return zq_ret.affectedRows;
}

async function zq_userDelete(zq_id) {
    const [zq_ret] = await zq_pool.query('DELETE FROM zq_users WHERE zq_id = ?', [zq_id]);
    return zq_ret.affectedRows;
}

/* ---------------- 资料管理 ---------------- */

async function zq_docList(zq_query) {
    const zq_where = [];
    const zq_params = [];
    if (zq_query.zqKeyword) {
        zq_where.push('zq_title LIKE ?');
        zq_params.push('%' + zq_query.zqKeyword + '%');
    }
    if (zq_query.zqCategory) {
        zq_where.push('zq_category = ?');
        zq_params.push(zq_query.zqCategory);
    }
    const zq_whereSql = zq_where.length ? ' WHERE ' + zq_where.join(' AND ') : '';
    const zq_page = Math.max(Number(zq_query.zqPage) || 1, 1);
    const zq_pageSize = Math.min(Math.max(Number(zq_query.zqPageSize) || 8, 1), 50);

    const [zq_countRows] = await zq_pool.query('SELECT COUNT(*) AS zqTotal FROM zq_documents' + zq_whereSql, zq_params);
    const [zq_rows] = await zq_pool.query(
        'SELECT zq_id AS zqId, zq_title AS zqTitle, zq_school AS zqSchool, zq_subject AS zqSubject, ' +
        'zq_year AS zqYear, zq_category AS zqCategory, zq_views AS zqViews, zq_downloads AS zqDownloads ' +
        'FROM zq_documents' + zq_whereSql + ' ORDER BY zq_id DESC LIMIT ? OFFSET ?',
        zq_params.concat([zq_pageSize, (zq_page - 1) * zq_pageSize])
    );
    return { zqList: zq_rows, zqTotal: zq_countRows[0].zqTotal, zqPage: zq_page, zqPageSize: zq_pageSize };
}

async function zq_docCreate(zq_data) {
    const [zq_ret] = await zq_pool.query(
        'INSERT INTO zq_documents (zq_title, zq_school, zq_subject, zq_year, zq_category, zq_views, zq_downloads) ' +
        'VALUES (?, ?, ?, ?, ?, ?, ?)',
        [zq_data.zqTitle, zq_data.zqSchool, zq_data.zqSubject, zq_data.zqYear, zq_data.zqCategory,
            zq_data.zqViews, zq_data.zqDownloads]
    );
    return zq_ret.insertId;
}

async function zq_docUpdate(zq_id, zq_data) {
    const [zq_ret] = await zq_pool.query(
        'UPDATE zq_documents SET zq_title = ?, zq_school = ?, zq_subject = ?, zq_year = ?, zq_category = ? ' +
        'WHERE zq_id = ?',
        [zq_data.zqTitle, zq_data.zqSchool, zq_data.zqSubject, zq_data.zqYear, zq_data.zqCategory, zq_id]
    );
    return zq_ret.affectedRows;
}

async function zq_docDelete(zq_id) {
    await zq_pool.query('DELETE FROM zq_document_pages WHERE zq_doc_id = ?', [zq_id]);
    const [zq_ret] = await zq_pool.query('DELETE FROM zq_documents WHERE zq_id = ?', [zq_id]);
    return zq_ret.affectedRows;
}

/* ---------------- 客服会话管理 ---------------- */

async function zq_chatList(zq_query) {
    const zq_where = [];
    const zq_params = [];
    if (zq_query.zqKeyword) {
        zq_where.push('zq_content LIKE ?');
        zq_params.push('%' + zq_query.zqKeyword + '%');
    }
    const zq_whereSql = zq_where.length ? ' WHERE ' + zq_where.join(' AND ') : '';
    const zq_page = Math.max(Number(zq_query.zqPage) || 1, 1);
    const zq_pageSize = Math.min(Math.max(Number(zq_query.zqPageSize) || 8, 1), 50);

    const [zq_countRows] = await zq_pool.query('SELECT COUNT(*) AS zqTotal FROM zq_chat_messages' + zq_whereSql, zq_params);
    const [zq_rows] = await zq_pool.query(
        'SELECT zq_id AS zqId, zq_user_id AS zqUserId, zq_session AS zqSession, zq_role AS zqRole, ' +
        'zq_content AS zqContent, zq_created_at AS zqCreatedAt FROM zq_chat_messages' + zq_whereSql +
        ' ORDER BY zq_id DESC LIMIT ? OFFSET ?',
        zq_params.concat([zq_pageSize, (zq_page - 1) * zq_pageSize])
    );
    return { zqList: zq_rows, zqTotal: zq_countRows[0].zqTotal, zqPage: zq_page, zqPageSize: zq_pageSize };
}

async function zq_chatDelete(zq_id) {
    const [zq_ret] = await zq_pool.query('DELETE FROM zq_chat_messages WHERE zq_id = ?', [zq_id]);
    return zq_ret.affectedRows;
}

/* ---------------- 仪表盘统计 ---------------- */

async function zq_stats() {
    const [[zq_userCnt]] = await zq_pool.query('SELECT COUNT(*) AS c FROM zq_users');
    const [[zq_docCnt]] = await zq_pool.query('SELECT COUNT(*) AS c FROM zq_documents');
    const [[zq_chatCnt]] = await zq_pool.query('SELECT COUNT(*) AS c FROM zq_chat_messages');

    const [zq_userTrend] = await zq_pool.query(
        "SELECT DATE_FORMAT(zq_created_at, '%m-%d') AS zqDate, COUNT(*) AS zqCount FROM zq_users " +
        'WHERE zq_created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) GROUP BY zqDate ORDER BY zqDate'
    );
    const [zq_docCategory] = await zq_pool.query(
        'SELECT zq_category AS zqName, COUNT(*) AS zqCount FROM zq_documents GROUP BY zq_category ORDER BY zqCount DESC'
    );
    const [zq_chatTrend] = await zq_pool.query(
        "SELECT DATE_FORMAT(zq_created_at, '%m-%d') AS zqDate, COUNT(*) AS zqCount FROM zq_chat_messages " +
        'WHERE zq_created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) GROUP BY zqDate ORDER BY zqDate'
    );

    return {
        zqUserTotal: zq_userCnt.c,
        zqDocTotal: zq_docCnt.c,
        zqChatTotal: zq_chatCnt.c,
        zqUserTrend: zq_userTrend,
        zqDocCategory: zq_docCategory,
        zqChatTrend: zq_chatTrend
    };
}

module.exports = {
    zq_userList, zq_userCreate, zq_userUpdate, zq_userDelete,
    zq_docList, zq_docCreate, zq_docUpdate, zq_docDelete,
    zq_chatList, zq_chatDelete,
    zq_stats
};
