/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：JWT 鉴权中间件，校验 Authorization: Bearer <token>，通过后挂载 req.user
*/
const zq_jwt = require('jsonwebtoken');

const zq_SECRET = process.env.JWT_SECRET || 'zq_three_secret_2026';

// 登录校验：解析 token 并挂载 req.user = { id, phone, role }
function zq_auth(req, res, next) {
    const zq_header = req.headers['authorization'] || '';
    const zq_token = zq_header.startsWith('Bearer ') ? zq_header.slice(7) : null;
    if (!zq_token) {
        return res.status(401).json({ code: 401, msg: '未登录，请先登录', data: null });
    }
    try {
        const zq_decoded = zq_jwt.verify(zq_token, zq_SECRET);
        req.user = zq_decoded;
        next();
    } catch (e) {
        return res.status(401).json({ code: 401, msg: '登录已过期，请重新登录', data: null });
    }
}

// 管理员校验：需先通过 zq_auth，再判断 role
function zq_admin(req, res, next) {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ code: 403, msg: '无权限访问', data: null });
    }
    next();
}

// 可选登录校验：有 token 则解析并挂载 req.user，无 token 也放行（用于客服会话等游客可用的接口）
function zq_authOptional(req, res, next) {
    const zq_header = req.headers['authorization'] || '';
    const zq_token = zq_header.startsWith('Bearer ') ? zq_header.slice(7) : null;
    if (zq_token) {
        try {
            req.user = zq_jwt.verify(zq_token, zq_SECRET);
        } catch (e) {
            req.user = null;
        }
    }
    next();
}

module.exports = { zq_auth, zq_admin, zq_authOptional };
