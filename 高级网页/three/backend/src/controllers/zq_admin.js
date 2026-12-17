/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：管理后台控制器，提供用户 / 资料 / 客服会话的 CRUD 与仪表盘统计接口
*/
const zq_bcrypt = require('bcryptjs');
const zq_adminModel = require('../models/zq_admin');

function zq_fail(res, zq_msg) {
    return res.json({ code: 1, msg: zq_msg, data: null });
}

function zq_id(req) {
    const zq_val = Number(req.params.id);
    return Number.isInteger(zq_val) && zq_val > 0 ? zq_val : 0;
}

/* ---------------- 用户管理 ---------------- */

async function zq_users(req, res, next) {
    try {
        const zq_data = await zq_adminModel.zq_userList(req.query);
        res.json({ code: 0, msg: '获取成功', data: zq_data });
    } catch (e) { next(e); }
}

async function zq_userCreate(req, res, next) {
    try {
        const zq_phone = String(req.body.zqPhone || '').trim();
        const zq_password = String(req.body.zqPassword || '');
        if (!/^1[3-9]\d{9}$/.test(zq_phone)) return zq_fail(res, '手机号格式不正确');
        if (zq_password.length < 6) return zq_fail(res, '密码不能少于 6 位');
        const zq_exists = await zq_adminModel.zq_userList({ zqKeyword: zq_phone, zqPage: 1, zqPageSize: 50 });
        if (zq_exists.zqList.some(function (zq_row) { return zq_row.zqPhone === zq_phone; })) {
            return zq_fail(res, '该手机号已存在');
        }
        const zq_hash = await zq_bcrypt.hash(zq_password, 10);
        const zq_newId = await zq_adminModel.zq_userCreate({
            zqPhone: zq_phone,
            zqPassword: zq_hash,
            zqNickname: String(req.body.zqNickname || '新用户').slice(0, 20),
            zqRole: req.body.zqRole === 'admin' ? 'admin' : 'user',
            zqStatus: 1
        });
        res.json({ code: 0, msg: '新增成功', data: { zqId: zq_newId } });
    } catch (e) { next(e); }
}

async function zq_userUpdate(req, res, next) {
    try {
        const zq_idVal = zq_id(req);
        if (!zq_idVal) return zq_fail(res, '用户编号不合法');
        const zq_nickname = String(req.body.zqNickname || '').trim();
        if (!zq_nickname) return zq_fail(res, '昵称不能为空');
        const zq_role = req.body.zqRole === 'admin' ? 'admin' : 'user';
        const zq_status = Number(req.body.zqStatus) === 0 ? 0 : 1;
        if (req.user && req.user.id === zq_idVal && zq_status === 0) {
            return zq_fail(res, '不能禁用当前登录的管理员账号');
        }
        const zq_rows = await zq_adminModel.zq_userUpdate(zq_idVal, {
            zqNickname: zq_nickname.slice(0, 20),
            zqRole: zq_role,
            zqStatus: zq_status
        });
        if (!zq_rows) return zq_fail(res, '用户不存在');
        res.json({ code: 0, msg: '保存成功', data: { zqId: zq_idVal } });
    } catch (e) { next(e); }
}

async function zq_userDelete(req, res, next) {
    try {
        const zq_idVal = zq_id(req);
        if (!zq_idVal) return zq_fail(res, '用户编号不合法');
        if (req.user && req.user.id === zq_idVal) return zq_fail(res, '不能删除当前登录账号');
        const zq_rows = await zq_adminModel.zq_userDelete(zq_idVal);
        if (!zq_rows) return zq_fail(res, '用户不存在');
        res.json({ code: 0, msg: '删除成功', data: { zqId: zq_idVal } });
    } catch (e) { next(e); }
}

/* ---------------- 资料管理 ---------------- */

async function zq_docs(req, res, next) {
    try {
        const zq_data = await zq_adminModel.zq_docList(req.query);
        res.json({ code: 0, msg: '获取成功', data: zq_data });
    } catch (e) { next(e); }
}

function zq_docBody(req) {
    return {
        zqTitle: String(req.body.zqTitle || '').trim().slice(0, 100),
        zqSchool: String(req.body.zqSchool || '').trim().slice(0, 50),
        zqSubject: String(req.body.zqSubject || '').trim().slice(0, 30),
        zqYear: Number(req.body.zqYear) || new Date().getFullYear(),
        zqCategory: String(req.body.zqCategory || '资料库').trim().slice(0, 20),
        zqViews: 0,
        zqDownloads: 0
    };
}

async function zq_docCreate(req, res, next) {
    try {
        const zq_data = zq_docBody(req);
        if (!zq_data.zqTitle) return zq_fail(res, '资料标题不能为空');
        const zq_newId = await zq_adminModel.zq_docCreate(zq_data);
        res.json({ code: 0, msg: '新增成功', data: { zqId: zq_newId } });
    } catch (e) { next(e); }
}

async function zq_docUpdate(req, res, next) {
    try {
        const zq_idVal = zq_id(req);
        if (!zq_idVal) return zq_fail(res, '资料编号不合法');
        const zq_data = zq_docBody(req);
        if (!zq_data.zqTitle) return zq_fail(res, '资料标题不能为空');
        const zq_rows = await zq_adminModel.zq_docUpdate(zq_idVal, zq_data);
        if (!zq_rows) return zq_fail(res, '资料不存在');
        res.json({ code: 0, msg: '保存成功', data: { zqId: zq_idVal } });
    } catch (e) { next(e); }
}

async function zq_docDelete(req, res, next) {
    try {
        const zq_idVal = zq_id(req);
        if (!zq_idVal) return zq_fail(res, '资料编号不合法');
        const zq_rows = await zq_adminModel.zq_docDelete(zq_idVal);
        if (!zq_rows) return zq_fail(res, '资料不存在');
        res.json({ code: 0, msg: '删除成功', data: { zqId: zq_idVal } });
    } catch (e) { next(e); }
}

/* ---------------- 客服会话 ---------------- */

async function zq_chats(req, res, next) {
    try {
        const zq_data = await zq_adminModel.zq_chatList(req.query);
        res.json({ code: 0, msg: '获取成功', data: zq_data });
    } catch (e) { next(e); }
}

async function zq_chatDelete(req, res, next) {
    try {
        const zq_idVal = zq_id(req);
        if (!zq_idVal) return zq_fail(res, '消息编号不合法');
        const zq_rows = await zq_adminModel.zq_chatDelete(zq_idVal);
        if (!zq_rows) return zq_fail(res, '消息不存在');
        res.json({ code: 0, msg: '删除成功', data: { zqId: zq_idVal } });
    } catch (e) { next(e); }
}

/* ---------------- 仪表盘 ---------------- */

async function zq_stats(req, res, next) {
    try {
        const zq_data = await zq_adminModel.zq_stats();
        res.json({ code: 0, msg: '获取成功', data: zq_data });
    } catch (e) { next(e); }
}

module.exports = {
    zq_users, zq_userCreate, zq_userUpdate, zq_userDelete,
    zq_docs, zq_docCreate, zq_docUpdate, zq_docDelete,
    zq_chats, zq_chatDelete,
    zq_stats
};
