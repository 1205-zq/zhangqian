/*
姓名：张乾  学号：24002120504
时间：2026-12-16 | 大模型：DeepSeek-V4.1-Flash
说明：用户路由，统一挂载在 /api/user 下
*/
const zq_router = require('express').Router();
const zq_ctrl = require('../controllers/zq_user');
const { zq_auth, zq_admin } = require('../middleware/zq_auth');

zq_router.post('/register', zq_ctrl.zq_register);
zq_router.post('/login', zq_ctrl.zq_login);
zq_router.get('/profile', zq_auth, zq_ctrl.zq_profile);
zq_router.get('/list', zq_auth, zq_admin, zq_ctrl.zq_list);

module.exports = zq_router;
