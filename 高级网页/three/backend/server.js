/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：三级项目后端入口，Express + MySQL，接口统一以 /api 开头，端口 8504
*/

const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const zqDocumentRoutes = require('./src/routes/zq_document');
const zqUserRoutes = require('./src/routes/zq_user');
const zqChatRoutes = require('./src/routes/zq_chat');
const zqGalleryRoutes = require('./src/routes/zq_gallery');
const zqAdminRoutes = require('./src/routes/zq_admin');

const zqApp = express();
const zqPort = Number(process.env.PORT || 8504);

zqApp.use(cors());
zqApp.use(express.json());

/* 资料相关接口 */
zqApp.use('/api', zqDocumentRoutes);

/* 用户相关接口（注册 / 登录 / 个人信息 / 用户列表） */
zqApp.use('/api/user', zqUserRoutes);

/* 在线客服接口（会话历史 / 发送消息） */
zqApp.use('/api/chat', zqChatRoutes);

/* 图片内容接口（首页 / VIP / 推荐页区块） */
zqApp.use('/api/gallery', zqGalleryRoutes);

/* 管理后台接口（用户 / 资料 / 客服 + 仪表盘，需管理员） */
zqApp.use('/api/admin', zqAdminRoutes);

/* 托管三级项目静态页面 */
zqApp.use(express.static(path.join(__dirname, '..', '三级项目')));

/* 统一 404 */
zqApp.use(function (req, res) {
    res.status(404).json({ code: 404, msg: '接口不存在', data: null });
});

/* 统一异常处理 */
zqApp.use(function (err, req, res, next) {
    console.error('[zq_server_error]', err);
    res.status(500).json({ code: 500, msg: '服务器内部错误', data: null });
});

zqApp.listen(zqPort, function () {
    console.log('zq server running: http://localhost:' + zqPort);
});
