/*
姓名：张乾  学号：24002120504
时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
说明：资料控制器，负责列表与详情的业务处理及统一 JSON 响应
*/

const zqDocumentModel = require('../models/zq_document');

/* 简单转义，避免数据库内容破坏页面结构 */
function zqEscape(zqText) {
    return String(zqText == null ? '' : zqText)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* 没有逐页数据时，根据资料信息生成一页默认内容 */
function zqBuildDefaultPages(zqDoc) {
    const zqSchool = zqEscape(zqDoc.school);
    const zqSubject = zqEscape(zqDoc.subject);
    const zqYear = Number(zqDoc.year);
    const zqHtml = '<div class="zq_exam-head">' +
        '<p class="zq_exam-school">' + zqSchool + '《' + zqSubject + '》</p>' +
        '<p class="zq_exam-term">' + zqYear + '-' + (zqYear + 1) + '学年第一学期期末试卷</p>' +
        '</div>' +
        '<p class="zq_exam-h">Part I 基础题 25%</p>' +
        '<p class="zq_exam-p"><b>Directions:</b> 本页为课程作业演示数据，重点展示资料详情页的排版与后端数据渲染效果。</p>' +
        '<p class="zq_exam-q">Questions 1 and 2 are based on the passage you have just heard.</p>' +
        '<p class="zq_exam-opt">1. A) 掌握基本概念<br>B) 理解核心原理<br>C) 能够完成综合应用<br>D) 以上都是</p>' +
        '<p class="zq_exam-opt">2. A) 课前预习<br>B) 课后复习<br>C) 习题训练<br>D) 以上都是</p>' +
        '<p class="zq_exam-h2">Section B</p>' +
        '<p class="zq_exam-p"><b>Directions:</b> In this section, you will hear two long conversations. 更多完整内容可下载到手机查看。</p>';
    return [{ no: 1, html: zqHtml }];
}

/* GET /api/zq_documents */
async function zqList(req, res) {
    try {
        const zqListData = await zqDocumentModel.zqFindDocuments(req.query);
        res.json({ code: 0, msg: '获取成功', data: { list: zqListData, total: zqListData.length } });
    } catch (zqErr) {
        console.error('[zq_list_error]', zqErr);
        res.status(500).json({ code: 500, msg: '资料列表获取失败', data: null });
    }
}

/* GET /api/zq_documents/:id */
async function zqDetail(req, res) {
    const zqId = Number(req.params.id);
    /* 允许 JSONP，便于直接双击 HTML 以 file:// 方式打开时也能取到数据 */
    const zqCallback = typeof req.query.callback === 'string' && /^[A-Za-z_$][\w$]*$/.test(req.query.callback)
        ? req.query.callback : '';
    const zqSend = function (zqBody, zqStatus) {
        if (zqCallback) {
            res.type('application/javascript').send(zqCallback + '(' + JSON.stringify(zqBody) + ')');
        } else {
            res.status(zqStatus || 200).json(zqBody);
        }
    };
    if (!zqId) {
        zqSend({ code: 400, msg: '资料编号不合法', data: null });
        return;
    }
    try {
        const zqDoc = await zqDocumentModel.zqFindDocumentById(zqId);
        if (!zqDoc) {
            zqSend({ code: 404, msg: '资料不存在', data: null }, 404);
            return;
        }
        let zqPages = await zqDocumentModel.zqFindPagesByDocumentId(zqId);
        if (!zqPages.length) zqPages = zqBuildDefaultPages(zqDoc);
        zqDoc.pages = zqPages;
        zqDoc.pageCount = zqPages.length;
        zqSend({ code: 0, msg: '获取成功', data: { document: zqDoc } });
    } catch (zqErr) {
        console.error('[zq_detail_error]', zqErr);
        zqSend({ code: 500, msg: '资料详情获取失败', data: null }, 500);
    }
}

module.exports = {
    zqList: zqList,
    zqDetail: zqDetail
};
