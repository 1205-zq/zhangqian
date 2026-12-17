/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：在线客服控制器，负责会话历史查询、发送消息并写入数据库、生成客服回复
*/
const zq_chatModel = require('../models/zq_chat');

// 智能客服回复规则（按关键词命中，模拟作业帮客服小帮）
const zq_replyRules = [
    {
        zq_keys: ['退款', '退费', '会员', 'vip', 'VIP'],
        zq_text: '会员退款请在「我的-我的订单」中提交申请，7个工作日内原路退回；如已使用会员权益，将按剩余天数折算后退还。'
    },
    {
        zq_keys: ['换绑', '手机号', '绑定', '换手机'],
        zq_text: '换绑手机号：进入「我的-设置-账号与安全-手机号」，验证原手机号后即可绑定新号码；原号码不可用时可提交人工申诉。'
    },
    {
        zq_keys: ['禁言', '封号', '违规', '解封'],
        zq_text: '账号禁言由系统根据违规类型自动判定；如对处理有异议，可在「我的-客服中心-账号禁言」提交申诉，1-3个工作日内完成复核。'
    },
    {
        zq_keys: ['昵称', '头像', '资料'],
        zq_text: '修改昵称/头像：进入「我的-编辑资料」即可修改，昵称每30天可修改一次，头像支持 jpg/png，大小不超过5MB。'
    },
    {
        zq_keys: ['导出', '个人信息', '隐私'],
        zq_text: '个人信息导出：进入「我的-设置-隐私-个人信息副本」提交申请，系统会在24小时内生成下载链接，链接有效期7天。'
    },
    {
        zq_keys: ['几个账号', '绑定几个', '多账号'],
        zq_text: '一个手机号最多可绑定1个作业帮账号；如需多账号使用，请使用不同手机号分别注册。'
    },
    {
        zq_keys: ['注册时间', '账号注册'],
        zq_text: '账号注册时间可在「我的-设置-账号与安全」中查看，也可以提供手机号由客服帮你查询。'
    },
    {
        zq_keys: ['姓名', '实名'],
        zq_text: '修改真实姓名需先完成实名认证，在「我的-设置-账号与安全-实名信息」提交修改申请，审核通常1个工作日内完成。'
    },
    {
        zq_keys: ['人工', '转人工'],
        zq_text: '已为你转接人工客服，人工服务时间 9:00-21:00，请耐心等待。'
    }
];

// 根据用户输入生成客服回复
function zq_makeReply(zq_content) {
    for (let i = 0; i < zq_replyRules.length; i++) {
        const zq_rule = zq_replyRules[i];
        for (let j = 0; j < zq_rule.zq_keys.length; j++) {
            if (zq_content.indexOf(zq_rule.zq_keys[j]) > -1) {
                return zq_rule.zq_text;
            }
        }
    }
    return '已收到你的问题，智能小帮正在为你查询。你也可以点击上方热门问题，或输入“人工客服”转接人工。';
}

// 会话标识校验：登录用户为 u+数字，游客为 6-64 位字母数字下划线
function zq_validSession(zq_session) {
    return /^(u\d{1,10}|[A-Za-z0-9_\-]{6,64})$/.test(zq_session || '');
}

// 统一会话标识：登录用户强制按用户维度归档，游客按浏览器生成的会话标识
function zq_sessionOf(req) {
    if (req.user && req.user.id) {
        return 'u' + req.user.id;
    }
    return req.query.zqSession || (req.body && req.body.zqSession) || '';
}

// GET /api/chat/messages?zqSession=xxx&limit=50
async function zq_history(req, res, next) {
    try {
        const zq_session = zq_sessionOf(req);
        if (!zq_validSession(zq_session)) {
            return res.json({ code: 1, msg: '会话标识不合法', data: null });
        }
        const zq_limit = Math.min(Number(req.query.limit) || 50, 100);
        const zq_list = await zq_chatModel.zq_listBySession(zq_session, zq_limit);
        res.json({ code: 0, msg: '获取成功', data: { zqSession: zq_session, zqList: zq_list } });
    } catch (e) {
        next(e);
    }
}

// POST /api/chat/messages  { zqSession, zqContent }
async function zq_send(req, res, next) {
    try {
        const zq_session = zq_sessionOf(req);
        if (!zq_validSession(zq_session)) {
            return res.json({ code: 1, msg: '会话标识不合法', data: null });
        }
        const zq_content = String(req.body.zqContent || '').trim();
        if (!zq_content) {
            return res.json({ code: 1, msg: '请输入咨询内容', data: null });
        }
        if (zq_content.length > 500) {
            return res.json({ code: 1, msg: '单条消息不能超过500字', data: null });
        }

        const zq_userId = req.user && req.user.id ? req.user.id : null;
        const zq_userMsg = await zq_chatModel.zq_create({
            zqUserId: zq_userId,
            zqSession: zq_session,
            zqRole: 'user',
            zqContent: zq_content
        });
        const zq_botMsg = await zq_chatModel.zq_create({
            zqUserId: zq_userId,
            zqSession: zq_session,
            zqRole: 'bot',
            zqContent: zq_makeReply(zq_content)
        });

        res.json({
            code: 0,
            msg: '发送成功',
            data: { zqUserMessage: zq_userMsg, zqBotMessage: zq_botMsg }
        });
    } catch (e) {
        next(e);
    }
}

module.exports = { zq_history, zq_send };
