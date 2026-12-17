/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：图片内容路由，挂载在 /api/gallery
*/
const zq_router = require('express').Router();
const zq_ctrl = require('../controllers/zq_gallery');

zq_router.get('/', zq_ctrl.zq_list);

module.exports = zq_router;
