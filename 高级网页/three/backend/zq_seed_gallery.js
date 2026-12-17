/*
姓名：张乾  学号：24002120504
时间：2026-12-18 | 大模型：DeepSeek-V4.1-Flash
说明：图片内容表建表 + 测试数据初始化脚本（可重复执行）
*/
const zq_pool = require('./src/config/zq_db');

const zq_createTableSql = `
CREATE TABLE IF NOT EXISTS zq_gallery (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
    zq_title VARCHAR(100) NOT NULL COMMENT '标题',
    zq_category VARCHAR(20) NOT NULL COMMENT '分类：试卷下载/周边商品/教材答案/资料库',
    zq_description VARCHAR(200) NOT NULL DEFAULT '' COMMENT '描述（商品含价格）',
    zq_img_url VARCHAR(255) NULL DEFAULT NULL COMMENT '图片地址，空则用渐变封面',
    zq_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (zq_id),
    KEY idx_zq_category (zq_category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图片内容表'
`;

const zq_seed = [
    ['2026年·大学英语四级（CET-4）6月真题及答案', '试卷下载', '2026年6月四级真题，含答案解析与听力原文', '2026-06-20 10:00:00'],
    ['2026年·考研数学（一）模拟卷（上）', '试卷下载', '考研数学一模拟卷，覆盖高数、线代、概率', '2026-07-02 09:30:00'],
    ['2026年·大学英语六级（CET-6）12月真题', '试卷下载', '2026年12月六级真题，含听力音频文稿', '2026-12-15 08:00:00'],
    ['作业帮智能扫描笔 Pro', '周边商品', '拍照即查，生词长句一键翻译，到手价 ¥399', '2026-11-01 10:00:00'],
    ['错题打印机 mini', '周边商品', '无墨打印错题，整理错题本更轻松，到手价 ¥199', '2026-11-05 10:00:00'],
    ['单词记忆卡 四级核心词', '周边商品', '艾宾浩斯记忆曲线设计，到手价 ¥59', '2026-11-08 10:00:00'],
    ['高等数学（上册）教材答案', '教材答案', '同济第七版课后习题全解', '2026-09-01 09:00:00'],
    ['大学物理（下册）教材答案', '教材答案', '马文蔚版课后习题详解', '2026-09-03 09:00:00'],
    ['线性代数（第六版）教材答案', '教材答案', '同济版课后习题与考研衔接', '2026-09-05 09:00:00'],
    ['大学英语四六级高频词汇表', '资料库', 'CET-4/6 高频词 1500 个，含例句', '2026-10-10 12:00:00'],
    ['入党申请书与思想汇报模板', '资料库', '入党流程、申请书、思想汇报范文合集', '2026-10-12 12:00:00'],
    ['求职简历模板与面试题库', '资料库', '应届生简历模板 10 套 + 常见面试题', '2026-10-15 12:00:00'],
    ['考研数学公式手册', '资料库', '高数、线代、概率公式速查', '2026-10-18 12:00:00']
];

(async function zq_seedGallery() {
    try {
        await zq_pool.query(zq_createTableSql);
        await zq_pool.query('DELETE FROM zq_gallery');
        for (const zq_row of zq_seed) {
            await zq_pool.query(
                'INSERT INTO zq_gallery (zq_title, zq_category, zq_description, zq_create_time) VALUES (?, ?, ?, ?)',
                zq_row
            );
        }
        const [zq_count] = await zq_pool.query('SELECT COUNT(*) AS c FROM zq_gallery');
        console.log('[zq_seed_gallery] 建表完成，图片数据条数：' + zq_count[0].c);
    } catch (e) {
        console.error('[zq_seed_gallery] 初始化失败', e);
        process.exitCode = 1;
    } finally {
        await zq_pool.end();
    }
})();
