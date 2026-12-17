/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：在线客服会话表建表 + 8 条演示对话数据的初始化脚本（可重复执行）
*/
const zq_pool = require('./src/config/zq_db');

const zq_createTableSql = `
CREATE TABLE IF NOT EXISTS zq_chat_messages (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
    zq_user_id INT UNSIGNED NULL DEFAULT NULL COMMENT '登录用户ID，游客为空',
    zq_session VARCHAR(64) NOT NULL COMMENT '会话标识',
    zq_role VARCHAR(10) NOT NULL COMMENT '发送方：user 用户 / bot 客服',
    zq_content VARCHAR(1000) NOT NULL COMMENT '消息内容',
    zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
    PRIMARY KEY (zq_id),
    KEY idx_zq_session (zq_session)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='在线客服对话记录表'
`;

const zq_seed = [
    ['zq_demo_session', 'user', '会员可以退款吗？', '2026-12-05 15:56:12'],
    ['zq_demo_session', 'bot', '会员退款请在「我的-我的订单」中提交申请，7个工作日内原路退回；如已使用会员权益，将按剩余天数折算后退还。', '2026-12-05 15:56:16'],
    ['zq_demo_session', 'user', '怎么换绑手机号？', '2026-12-05 15:56:40'],
    ['zq_demo_session', 'bot', '换绑手机号：进入「我的-设置-账号与安全-手机号」，验证原手机号后即可绑定新号码；原号码不可用时可提交人工申诉。', '2026-12-05 15:56:44'],
    ['zq_demo_session', 'user', '账号被禁言了怎么办？', '2026-12-05 15:57:05'],
    ['zq_demo_session', 'bot', '账号禁言由系统根据违规类型自动判定；如对处理有异议，可在「我的-客服中心-账号禁言」提交申诉，1-3个工作日内完成复核。', '2026-12-05 15:57:09'],
    ['zq_demo_session', 'user', '一个手机号最多绑定几个账号？', '2026-12-05 15:57:30'],
    ['zq_demo_session', 'bot', '一个手机号最多可绑定1个作业帮账号；如需多账号使用，请使用不同手机号分别注册。', '2026-12-05 15:57:34']
];

(async function zq_seedChat() {
    try {
        await zq_pool.query(zq_createTableSql);
        await zq_pool.query("DELETE FROM zq_chat_messages WHERE zq_session = 'zq_demo_session'");
        for (const zq_row of zq_seed) {
            await zq_pool.query(
                'INSERT INTO zq_chat_messages (zq_session, zq_role, zq_content, zq_created_at) VALUES (?, ?, ?, ?)',
                zq_row
            );
        }
        const [zq_count] = await zq_pool.query(
            "SELECT COUNT(*) AS c FROM zq_chat_messages WHERE zq_session = 'zq_demo_session'"
        );
        console.log('[zq_seed_chat] 建表完成，演示数据条数：' + zq_count[0].c);
    } catch (e) {
        console.error('[zq_seed_chat] 初始化失败', e);
        process.exitCode = 1;
    } finally {
        await zq_pool.end();
    }
})();
