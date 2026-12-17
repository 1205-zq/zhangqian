/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：在线客服路由，统一挂载在 /api/chat 下，登录用户与游客均可使用
*/
const zq_router = require('express').Router();
const zq_ctrl = require('../controllers/zq_chat');
const { zq_authOptional } = require('../middleware/zq_auth');

zq_router.get('/messages', zq_authOptional, zq_ctrl.zq_history);
zq_router.post('/messages', zq_authOptional, zq_ctrl.zq_send);

module.exports = zq_router;
