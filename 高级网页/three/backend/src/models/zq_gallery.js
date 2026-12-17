/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：图片内容表 zq_gallery 的数据访问层，供首页/VIP/推荐页图片区块使用
*/
const zq_pool = require('../config/zq_db');

const zq_fields = 'zq_id AS zqId, zq_title AS zqTitle, zq_category AS zqCategory, ' +
    'zq_description AS zqDescription, zq_img_url AS zqImgUrl, zq_create_time AS zqCreateTime';

// 分页 + 分类 + 关键字查询
async function zqList(zq_query) {
    const zq_where = [];
    const zq_params = [];

    if (zq_query.zqCategory) {
        zq_where.push('zq_category = ?');
        zq_params.push(zq_query.zqCategory);
    }
    if (zq_query.zqKeyword) {
        zq_where.push('zq_title LIKE ?');
        zq_params.push('%' + zq_query.zqKeyword + '%');
    }
    const zq_whereSql = zq_where.length ? ' WHERE ' + zq_where.join(' AND ') : '';

    const [zq_countRows] = await zq_pool.query(
        'SELECT COUNT(*) AS zqTotal FROM zq_gallery' + zq_whereSql,
        zq_params
    );

    const zq_page = Math.max(Number(zq_query.zqPage) || 1, 1);
    const zq_pageSize = Math.min(Math.max(Number(zq_query.zqPageSize) || 20, 1), 100);

    const [zq_rows] = await zq_pool.query(
        'SELECT ' + zq_fields + ' FROM zq_gallery' + zq_whereSql +
        ' ORDER BY zq_id ASC LIMIT ? OFFSET ?',
        zq_params.concat([zq_pageSize, (zq_page - 1) * zq_pageSize])
    );

    return { zqList: zq_rows, zqTotal: zq_countRows[0].zqTotal, zqPage: zq_page, zqPageSize: zq_pageSize };
}

module.exports = { zqList };
