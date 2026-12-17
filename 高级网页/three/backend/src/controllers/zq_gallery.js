/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：图片内容控制器，GET /api/gallery 返回分页图片数据
*/
const zq_galleryModel = require('../models/zq_gallery');

// GET /api/gallery?zqPage=1&zqPageSize=100&zqCategory=试卷下载&zqKeyword=期末
async function zq_list(req, res, next) {
    try {
        const zq_data = await zq_galleryModel.zqList(req.query);
        res.json({ code: 0, msg: '获取成功', data: zq_data });
    } catch (e) {
        next(e);
    }
}

module.exports = { zq_list };
