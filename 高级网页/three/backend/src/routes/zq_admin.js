/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：管理后台路由，统一挂载在 /api/admin，全部接口需登录且为管理员
*/
const zq_router = require('express').Router();
const zq_ctrl = require('../controllers/zq_admin');
const { zq_auth, zq_admin } = require('../middleware/zq_auth');

zq_router.use(zq_auth, zq_admin);

/* 用户管理 */
zq_router.get('/users', zq_ctrl.zq_users);
zq_router.post('/users', zq_ctrl.zq_userCreate);
zq_router.put('/users/:id', zq_ctrl.zq_userUpdate);
zq_router.delete('/users/:id', zq_ctrl.zq_userDelete);

/* 资料管理 */
zq_router.get('/documents', zq_ctrl.zq_docs);
zq_router.post('/documents', zq_ctrl.zq_docCreate);
zq_router.put('/documents/:id', zq_ctrl.zq_docUpdate);
zq_router.delete('/documents/:id', zq_ctrl.zq_docDelete);

/* 客服会话 */
zq_router.get('/chats', zq_ctrl.zq_chats);
zq_router.delete('/chats/:id', zq_ctrl.zq_chatDelete);

/* 仪表盘 */
zq_router.get('/stats', zq_ctrl.zq_stats);

module.exports = zq_router;
