/*
姓名：张乾  学号：24002120504
时间：2026-12-16 | 大模型：DeepSeek-V4.1-Flash
说明：用户控制器：注册、登录、获取当前用户、用户列表（管理员）
      密码使用 bcryptjs 哈希存储，登录态用 JWT 保持
*/
const zq_bcrypt = require('bcryptjs');
const zq_jwt = require('jsonwebtoken');
const zq_userModel = require('../models/zq_user');

const zq_SECRET = process.env.JWT_SECRET || 'zq_three_secret_2026';

// 签发 token（7 天有效）
function zq_sign(zq_user) {
    return zq_jwt.sign(
        { id: zq_user.zq_id, phone: zq_user.zq_phone, role: zq_user.zq_role },
        zq_SECRET,
        { expiresIn: '7d' }
    );
}

// 剔除密码后的用户信息（与前端字段对齐：zqPhone / zqNickname 等）
function zq_sanitize(zq_row) {
    return {
        zqId: zq_row.zq_id,
        zqPhone: zq_row.zq_phone,
        zqNickname: zq_row.zq_nickname,
        zqRole: zq_row.zq_role,
        zqStatus: zq_row.zq_status
    };
}

// POST /api/user/register
async function zq_register(req, res) {
    try {
        const zq_phone = String(req.body.zqPhone || '').trim();
        const zq_password = String(req.body.zqPassword || '');
        if (!/^1[3-9]\d{9}$/.test(zq_phone)) {
            return res.json({ code: 1, msg: '请输入正确的手机号', data: null });
        }
        if (zq_password.length < 6) {
            return res.json({ code: 1, msg: '密码至少 6 位', data: null });
        }
        const zq_exist = await zq_userModel.zq_findByPhone(zq_phone);
        if (zq_exist) {
            return res.json({ code: 1, msg: '该手机号已注册', data: null });
        }
        const zq_hash = await zq_bcrypt.hash(zq_password, 10);
        const zq_id = await zq_userModel.zq_create({ zq_phone, zq_password: zq_hash, zq_nickname: null });
        const zq_user = { zq_id, zq_phone, zq_nickname: null, zq_role: 'user', zq_status: 1 };
        const zq_token = zq_sign(zq_user);
        console.log('[zq_user] 注册成功:', zq_phone);
        return res.json({ code: 0, msg: '注册成功', data: { zqToken: zq_token, zqUser: zq_sanitize(zq_user) } });
    } catch (e) {
        console.error('[zq_user] 注册失败:', e.message);
        return res.json({ code: 1, msg: '注册失败：' + e.message, data: null });
    }
}

// POST /api/user/login
async function zq_login(req, res) {
    try {
        const zq_phone = String(req.body.zqPhone || '').trim();
        const zq_password = String(req.body.zqPassword || '');
        if (!zq_phone || !zq_password) {
            return res.json({ code: 1, msg: '请输入手机号和密码', data: null });
        }
        const zq_user = await zq_userModel.zq_findByPhone(zq_phone);
        if (!zq_user) {
            return res.json({ code: 1, msg: '账号或密码错误', data: null });
        }
        if (zq_user.zq_status !== 1) {
            return res.json({ code: 1, msg: '账号已被禁用', data: null });
        }
        const zq_ok = await zq_bcrypt.compare(zq_password, zq_user.zq_password);
        if (!zq_ok) {
            return res.json({ code: 1, msg: '账号或密码错误', data: null });
        }
        const zq_token = zq_sign(zq_user);
        console.log('[zq_user] 登录成功:', zq_phone);
        return res.json({ code: 0, msg: '登录成功', data: { zqToken: zq_token, zqUser: zq_sanitize(zq_user) } });
    } catch (e) {
        console.error('[zq_user] 登录失败:', e.message);
        return res.json({ code: 1, msg: '登录失败：' + e.message, data: null });
    }
}

// GET /api/user/profile  需登录
async function zq_profile(req, res) {
    try {
        const zq_user = await zq_userModel.zq_findById(req.user.id);
        if (!zq_user) {
            return res.status(401).json({ code: 401, msg: '用户不存在', data: null });
        }
        return res.json({ code: 0, msg: '获取成功', data: zq_user });
    } catch (e) {
        console.error('[zq_user] 获取用户失败:', e.message);
        return res.json({ code: 1, msg: '获取失败：' + e.message, data: null });
    }
}

// GET /api/user/list  需管理员（支持分页 + 关键词搜索）
async function zq_list(req, res) {
    try {
        const zq_page = Math.max(parseInt(req.query.zqPage, 10) || 1, 1);
        const zq_size = Math.min(Math.max(parseInt(req.query.zqPageSize, 10) || 10, 1), 50);
        const zq_keyword = String(req.query.zqKeyword || '').trim();
        const zq_data = await zq_userModel.zq_list({
            offset: (zq_page - 1) * zq_size,
            size: zq_size,
            keyword: zq_keyword
        });
        return res.json({ code: 0, msg: '获取用户列表成功', data: { total: zq_data.total, list: zq_data.list } });
    } catch (e) {
        console.error('[zq_user] 获取用户列表失败:', e.message);
        return res.json({ code: 1, msg: '获取失败：' + e.message, data: null });
    }
}

module.exports = { zq_register, zq_login, zq_profile, zq_list };
