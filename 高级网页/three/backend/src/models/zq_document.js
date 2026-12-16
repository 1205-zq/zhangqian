/*
姓名：张乾  学号：24002120504
时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
说明：资料数据访问层，负责 zq_documents 与 zq_document_pages 两张表的查询
*/

const zqPool = require('../config/zq_db');

/* 按条件查询资料列表 */
async function zqFindDocuments(zqQuery) {
    let zqSql = 'SELECT zq_id AS id, zq_title AS title, zq_school AS school, zq_subject AS subject, ' +
        'zq_year AS year, zq_category AS category, zq_views AS views, zq_downloads AS downloads ' +
        'FROM zq_documents WHERE 1 = 1';
    const zqParams = [];

    if (zqQuery.category) {
        zqSql += ' AND zq_category = ?';
        zqParams.push(zqQuery.category);
    }
    if (zqQuery.subject) {
        zqSql += ' AND zq_subject = ?';
        zqParams.push(zqQuery.subject);
    }
    if (zqQuery.school) {
        zqSql += ' AND zq_school = ?';
        zqParams.push(zqQuery.school);
    }
    if (zqQuery.year) {
        zqSql += ' AND zq_year = ?';
        zqParams.push(zqQuery.year);
    }
    if (zqQuery.keyword) {
        zqSql += ' AND zq_title LIKE ?';
        zqParams.push('%' + zqQuery.keyword + '%');
    }
    if (zqQuery.limit) {
        zqSql += ' LIMIT ?';
        zqParams.push(Number(zqQuery.limit));
    }

    zqSql += ' ORDER BY zq_id ASC';
    const [zqRows] = await zqPool.query(zqSql, zqParams);
    return zqRows;
}

/* 查询单个资料 */
async function zqFindDocumentById(zqId) {
    const [zqRows] = await zqPool.query(
        'SELECT zq_id AS id, zq_title AS title, zq_school AS school, zq_subject AS subject, ' +
        'zq_year AS year, zq_category AS category, zq_views AS views, zq_downloads AS downloads ' +
        'FROM zq_documents WHERE zq_id = ? LIMIT 1',
        [zqId]
    );
    return zqRows[0] || null;
}

/* 查询资料的每一页内容 */
async function zqFindPagesByDocumentId(zqId) {
    const [zqRows] = await zqPool.query(
        'SELECT zq_page_no AS no, zq_html AS html FROM zq_document_pages ' +
        'WHERE zq_doc_id = ? ORDER BY zq_page_no ASC',
        [zqId]
    );
    return zqRows;
}

module.exports = {
    zqFindDocuments: zqFindDocuments,
    zqFindDocumentById: zqFindDocumentById,
    zqFindPagesByDocumentId: zqFindPagesByDocumentId
};
