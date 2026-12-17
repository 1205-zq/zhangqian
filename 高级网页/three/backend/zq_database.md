<!--
姓名：张乾  学号：24002120504
时间：2026-12-11 | 大模型：DeepSeek-V4.1-Flash
说明：数据库建库、建表与测试数据记录，按执行顺序追加，可仅凭本文件重建数据库
-->

# zq_database

## 2026-12-11 13:45:47 创建资料库数据库与测试数据

数据库名：`zq_three`，共两张表：`zq_documents`（26 条资料）与 `zq_document_pages`（9 页试卷内容）。

```sql
CREATE DATABASE IF NOT EXISTS zq_three DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE zq_three;

DROP TABLE IF EXISTS zq_document_pages;
DROP TABLE IF EXISTS zq_documents;

CREATE TABLE zq_documents (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '资料编号',
    zq_title VARCHAR(255) NOT NULL COMMENT '资料标题',
    zq_school VARCHAR(80) NOT NULL COMMENT '所属学校',
    zq_subject VARCHAR(50) NOT NULL COMMENT '所属学科',
    zq_year SMALLINT UNSIGNED NOT NULL COMMENT '资料年份',
    zq_category VARCHAR(40) NOT NULL COMMENT '资料分类',
    zq_views VARCHAR(20) NOT NULL COMMENT '浏览量展示值',
    zq_downloads VARCHAR(20) NOT NULL COMMENT '下载量展示值',
    zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (zq_id),
    KEY zq_idx_category (zq_category),
    KEY zq_idx_subject (zq_subject)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT = '资料主表';

CREATE TABLE zq_document_pages (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '页面编号',
    zq_doc_id INT UNSIGNED NOT NULL COMMENT '所属资料编号',
    zq_page_no TINYINT UNSIGNED NOT NULL COMMENT '页码',
    zq_html LONGTEXT NOT NULL COMMENT '页面 HTML 内容',
    PRIMARY KEY (zq_id),
    UNIQUE KEY zq_uk_doc_page (zq_doc_id, zq_page_no)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT = '资料逐页内容表';

INSERT INTO zq_documents (zq_title, zq_school, zq_subject, zq_year, zq_category, zq_views, zq_downloads) VALUES
('清华大学《大学英语》2022-2023学年第一学期期末考试试卷', '清华大学', '大学英语', 2022, '本校真题', '10.0w', '2618'),
('北京大学《计算机基础》2022-2023学年第一学期期末考试试卷', '北京大学', '计算机基础', 2022, '本校真题', '2.8w', '1290'),
('中国人民大学《马克思主义基本原理》2020-2021学年第一学期期末试卷', '中国人民大学', '马原', 2020, '本校真题', '5.0w', '1434'),
('复旦大学《大学物理III》2020-2021学年第一学期期末考试', '复旦大学', '大学物理', 2020, '本校真题', '1.6w', '1149'),
('中山大学《大学英语》2020-2021学年第一学期期末考试', '中山大学', '大学英语', 2020, '本校真题', '1.5w', '1450'),
('中国政法大学《马克思主义基本原理》2020-2021第一学期期末试卷', '中国政法大学', '马原', 2020, '本校真题', '1.9w', '1985'),
('浙江大学《线性代数》2021-2022学年第一学期期中试卷', '浙江大学', '线性代数', 2021, '本校真题', '3.4w', '1720'),
('重庆大学《医学导论》2023-2024学年第一学期期末试卷', '重庆大学', '医学专业', 2023, '本校真题', '6111', '237'),
('中国矿业大学《岩石力学》2023-2024学年上学期期末试卷', '中国矿业大学', '力学', 2023, '本校真题', '2314', '106'),
('烟台大学《大学物理》2021-2022学年第一学期期末试卷', '烟台大学', '大学物理', 2021, '本校真题', '1880', '106'),
('同济大学《高等数学》2020-2021学年第二学期期末试卷', '同济大学', '高等数学', 2020, '本校真题', '13.2w', '3900'),
('北京大学医学部《高等数学》2016-2017学年第一学期期末试卷', '北京大学', '高等数学', 2016, '本校真题', '5.9w', '2171'),
('赣南医学院《思想道德与法治》2021-2022学年第一学期期末试卷', '赣南医学院', '思修', 2021, '本校真题', '8620', '356'),
('中南财经政法大学《现当代文学》2023-2024学年度第一学期期末试卷', '中南财经政法大学', '文学专业', 2023, '本校真题', '1.4w', '691'),
('国家开放大学《C语言试题及答案》', '国家开放大学', '计算机专业', 2022, '本校真题', '8888', '686'),
('北京师范大学《心理学导论》2022-2023学年第一学期期末试卷', '北京师范大学', '心理专业', 2022, '本校真题', '2.3w', '780'),
('上海财经大学《宏观经济学》2021-2022学年第一学期期末试卷', '上海财经大学', '经济专业', 2021, '本校真题', '1.8w', '642'),
('华东师范大学《教育学原理》2022-2023学年第一学期期末试卷', '华东师范大学', '教育专业', 2022, '本校真题', '2.6w', '913'),
('对外经济贸易大学《管理学原理》2020-2021学年第一学期期末试卷', '对外经济贸易大学', '经管专业', 2020, '本校真题', '1.1w', '408'),
('武汉大学《马克思主义基本原理概论》2021-2022学年第一学期期末试卷', '武汉大学', '马原', 2021, '本校真题', '4.2w', '1250'),
('中山大学《毛泽东思想和中国特色社会主义理论体系概论》2020-2021学年第一学期期末试卷', '中山大学', '毛概', 2020, '本校真题', '3.1w', '1010'),
('中山大学《大学英语四级写作范文精选》', '中山大学', '大学英语', 2024, '实用范文', '1.2w', '860'),
('中国人民大学《入党积极分子培训考试题库》', '中国人民大学', '毛概', 2024, '入党资料', '3.6w', '2210'),
('同济大学《高等数学课后习题详解》', '同济大学', '高等数学', 2023, '课后习题', '2.1w', '1305'),
('中山大学《大学英语四级真题训练》', '中山大学', '大学英语', 2023, '英语四级', '4.7w', '2860'),
('清华大学《大学英语四级历年真题》', '清华大学', '大学英语', 2021, '英语四级', '6.2w', '3102');

INSERT INTO zq_document_pages (zq_doc_id, zq_page_no, zq_html) VALUES
(1, 1, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">Part I Writing 25%</p><p class="zq_exam-p"><b>Directions:</b> For this part, you are allowed 30 minutes to write a short essay on the importance of writing and how to develop it. You should write at least 120 words but no more than 180 words.</p><p class="zq_exam-h">Part II Listening Comprehension 25%</p><p class="zq_exam-h2">Section A</p><p class="zq_exam-p"><b>Directions:</b> In this section, you will hear three news reports. At the end of each news report, you will hear two or three questions. Both the news report and the questions will be spoken only once. After you hear a question, you must choose the best answer from the four choices marked A), B), C) and D). Then mark the corresponding letter on Answer Sheet 1 with a single line through the centre.</p><p class="zq_exam-q">Questions 1 and 2 are based on the news report you have just heard.</p><p class="zq_exam-opt">1. A) Her grandfather.<br>B) Her grandmother.<br>C) Her friend Erika.<br>D) Her little brother.</p><p class="zq_exam-opt">2. A) By taking pictures for passers-by.<br>B) By selling lemonade and pictures.<br>C) By working part time at a hospital.<br>D) By asking for help on social media.</p><p class="zq_exam-q">Questions 3 and 4 are based on the news report you have just heard.</p><p class="zq_exam-opt">3. A) Testing the efficiency of the new solar panel.<br>B) Providing clean energy to five million people.<br>C) Generating electric power for passing vehicles.<br>D) Finding cheaper ways of highway construction.</p><p class="zq_exam-opt">4. A) They are made from cheap materials.<br>B) They are only about half an inch thick.<br>C) They can be laid right on top of existing highways.<br>D) They can stand the wear and tear of natural elements.</p><p class="zq_exam-q">Questions 5 to 7 are based on the news report you have just heard.</p><p class="zq_exam-opt">5. A) The lack of clues about the species.<br>B) Inadequate funding for research.<br>C) Fierce fighting in the region.<br>D) The hazards from the desert.</p><p class="zq_exam-opt">6. A) To observe the wildlife in the two national parks.<br>B) To study the habitat of lions in Sudan and Ethiopia.<br>C) To identify the reasons for the lions disappearance.<br>D) To find evidence of the existence of the lost lions.</p><p class="zq_exam-opt">7. A) Lions tracks.<br>B) Lions walking.<br>C) Some camping facilities.<br>D) Traps set by local hunters.</p><p class="zq_exam-h2">Section B</p><p class="zq_exam-p"><b>Directions:</b> In this section, you will hear two long conversations. At the end of each conversation, you will hear four questions. Both the conversation and the questions will be spoken only once. After you hear a question, you must choose the best answer from the four choices marked A), B), C) and D). Then mark the corresponding letter on Answer Sheet 1 with a single line through the centre.</p>'),
(1, 2, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-q">Questions 8 to 11 are based on the conversation you have just heard.</p><p class="zq_exam-opt">8. A) It has a partnership with LCP.<br>B) It is headquartered in London.<br>C) It specializes in law and business.<br>D) It has a history of over 100 years.</p><p class="zq_exam-opt">9. A) She is a trade union representative.<br>B) She is a senior manager of the company.<br>C) She is in charge of the company budget.<br>D) She is a new employee of the company.</p><p class="zq_exam-opt">10. A) Lack of confidence.<br>B) Lack of experience.<br>C) Inadequate support.<br>D) Poor management.</p><p class="zq_exam-opt">11. A) By collecting opinions from the staff.<br>B) By organizing training programs.<br>C) By setting up a support team.<br>D) By inviting outside experts.</p><p class="zq_exam-q">Questions 12 to 15 are based on the passage you have just heard.</p><p class="zq_exam-opt">12. A) They are open to all students.<br>B) They are held every weekend.<br>C) They focus on career planning.<br>D) They are organized by employers.</p><p class="zq_exam-opt">13. A) To help students find part time jobs.<br>B) To improve students communication skills.<br>C) To prepare students for job interviews.<br>D) To introduce the history of the university.</p><p class="zq_exam-opt">14. A) It is optional for first year students.<br>B) It is required for all graduates.<br>C) It is limited to business majors.<br>D) It is given by famous writers.</p><p class="zq_exam-opt">15. A) By attending a lecture.<br>B) By writing an application.<br>C) By taking an online test.<br>D) By contacting the office directly.</p>'),
(1, 3, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">Section C</p><p class="zq_exam-p"><b>Directions:</b> In this section, you will hear three passages. At the end of each passage, you will hear three or four questions. Both the passage and the questions will be spoken only once.</p><p class="zq_exam-q">Questions 16 to 18 are based on the passage you have just heard.</p><p class="zq_exam-opt">16. A) It helps people stay healthy.<br>B) It improves memory and attention.<br>C) It reduces the cost of living.<br>D) It encourages social communication.</p><p class="zq_exam-opt">17. A) They prefer to read printed books.<br>B) They spend more time on digital devices.<br>C) They have less interest in science.<br>D) They take part in more outdoor activities.</p><p class="zq_exam-opt">18. A) Limit the time spent on screens.<br>B) Buy more books for children.<br>C) Organize family reading nights.<br>D) Ask teachers for advice.</p><p class="zq_exam-q">Questions 19 to 21 are based on the passage you have just heard.</p><p class="zq_exam-opt">19. A) It was built in the nineteenth century.<br>B) It attracts millions of visitors every year.<br>C) It was designed by a local artist.<br>D) It has become a symbol of the city.</p><p class="zq_exam-opt">20. A) The government provided most of the money.<br>B) Local residents raised funds together.<br>C) A foreign company offered support.<br>D) The university donated the land.</p><p class="zq_exam-opt">21. A) To protect the environment.<br>B) To create more jobs.<br>C) To promote tourism.<br>D) To improve public transport.</p>'),
(1, 4, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">Part III Reading Comprehension 40%</p><p class="zq_exam-h2">Section A</p><p class="zq_exam-p"><b>Directions:</b> In this section, there is a passage with ten blanks. You are required to select one word for each blank from a list of choices given in a word bank following the passage.</p><p class="zq_exam-opt">26. A) abundant B) accessible C) accurate D) additional<br>E) adjust F) apparent G) approximately H) capture<br>I) complicated J) confident K) contribute L) convenient<br>M) determine N) essential O) maintain</p><p class="zq_exam-p">The rise of online learning has made education more ____ than ever before. Students can ____ lessons at their own pace and choose materials that suit their needs. However, experts believe that face to face communication remains ____ for developing social skills, and schools should ____ a balance between the two forms of learning.</p>'),
(1, 5, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">Section B</p><p class="zq_exam-p"><b>Directions:</b> In this section, you are going to read a passage with ten statements attached to it. Each statement contains information given in one of the paragraphs. Identify the paragraph from which the information is derived.</p><p class="zq_exam-p"><b>How to Build a Better Study Routine</b></p><p class="zq_exam-p">A) Many students believe that the more hours they study, the better their results will be. Research, however, shows that the quality of study time matters far more than the quantity.</p><p class="zq_exam-p">B) One of the most effective habits is to set a fixed time for review each day. A regular schedule helps the brain form a strong habit and reduces the desire to delay tasks.</p><p class="zq_exam-p">C) Another useful strategy is to break large tasks into smaller steps. When a task looks manageable, students are more likely to begin it and less likely to give up.</p><p class="zq_exam-p">D) Taking short breaks is also important. A five minute rest after every forty minutes of study can improve attention and reduce tiredness.</p>'),
(1, 6, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h2">Section C</p><p class="zq_exam-p"><b>Directions:</b> There are two passages in this section. Each passage is followed by some questions or unfinished statements. For each of them there are four choices marked A), B), C) and D).</p><p class="zq_exam-p"><b>Passage One</b></p><p class="zq_exam-p">In recent years, more and more young people have chosen to start their own businesses. They are driven by a desire for freedom, a wish to solve real problems and the hope of creating value for society. Starting a business is never easy, but a clear plan and a strong team can make the journey less difficult.</p><p class="zq_exam-opt">46. What drives many young people to start their own businesses?<br>A) The wish to avoid exams.<br>B) A desire for freedom and value.<br>C) The pressure from their parents.<br>D) The promise of easy success.</p><p class="zq_exam-opt">47. What can make starting a business less difficult?<br>A) A large amount of money.<br>B) A clear plan and a strong team.<br>C) A famous family background.<br>D) A perfect first product.</p>'),
(1, 7, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">Part IV Translation 15%</p><p class="zq_exam-p"><b>Directions:</b> Translate the following passage into English. You should write your answer on Answer Sheet 2.</p><p class="zq_exam-p">中国的传统节日承载着丰富的历史与文化。春节是其中最重要的节日，家人会从各地赶回家中团聚，一起准备年夜饭、贴春联、放鞭炮。中秋节则以赏月和吃月饼为特色，象征团圆与思念。这些节日不仅让人们放松身心，也增强了家庭与社区之间的联系。</p><p class="zq_exam-h2">Part V Writing 15%</p><p class="zq_exam-p"><b>Directions:</b> Write an essay on the importance of lifelong learning. You should write at least 150 words.</p>'),
(1, 8, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">参考答案与听力原文</p><p class="zq_exam-p">1-5: B B A C D<br>6-10: C A A B D<br>11-15: C A B B C<br>16-20: B B A D B<br>21-25: C B A D C</p><p class="zq_exam-p">26-30: L H N O B<br>31-35: G M D E J</p><p class="zq_exam-p">46-50: B B A C D<br>51-55: A D C B A</p><p class="zq_exam-p">Translation 参考译文：<br>Traditional Chinese festivals carry rich history and culture. The Spring Festival is the most important one, when family members return home from different places to enjoy a reunion dinner, put up spring couplets and set off fireworks. The Mid Autumn Festival features moon watching and mooncakes, which stand for reunion and missing loved ones. These festivals not only help people relax, but also strengthen the ties between families and communities.</p>'),
(1, 9, '<div class="zq_exam-head"><p class="zq_exam-school">清华大学《大学英语》</p><p class="zq_exam-term">2022-2023学年第一学期期末试卷</p></div><p class="zq_exam-h">答题卡</p><p class="zq_exam-p">学校：____________　姓名：____________　学号：____________</p><p class="zq_exam-p">Part I Writing</p><p class="zq_exam-p">____________________________________________________________________________</p><p class="zq_exam-p">____________________________________________________________________________</p><p class="zq_exam-p">____________________________________________________________________________</p><p class="zq_exam-p">Part II Listening Comprehension</p><p class="zq_exam-p">1. A B C D　　2. A B C D　　3. A B C D　　4. A B C D<br>5. A B C D　　6. A B C D　　7. A B C D　　8. A B C D</p><p class="zq_exam-p">本资料由作业帮大学版整理，仅供学习交流使用。</p>');
```

## 2026-12-16 用户表 zq_users（建表 + 测试数据）

```sql
-- 建表
CREATE TABLE IF NOT EXISTS zq_users (
  zq_id INT AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
  zq_phone VARCHAR(20) NOT NULL UNIQUE COMMENT '手机号（登录账号）',
  zq_password VARCHAR(100) NOT NULL COMMENT '密码（bcrypt 哈希）',
  zq_nickname VARCHAR(50) DEFAULT NULL COMMENT '昵称',
  zq_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：user 普通用户 / admin 管理员',
  zq_status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1 正常 / 0 禁用',
  zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  zq_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 测试数据（密码统一为 123456，已 bcrypt 加密）
INSERT INTO zq_users (zq_phone, zq_password, zq_nickname, zq_role, zq_status) VALUES
('13800000001', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '张同学', 'user', 1),
('13800000002', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '李同学', 'user', 1),
('13800000003', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '王同学', 'user', 1),
('13800000004', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '赵同学', 'user', 1),
('13800000005', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '刘同学', 'user', 1),
('13800000006', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '陈同学', 'user', 1),
('13800000007', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '杨同学', 'user', 1),
('13800000008', '$2b$10$hkM6R0J1ONWKpqUNsiLrReGtTd8GpUGG/QUHJVSvIabb.OyMj1/Q.', '管理员', 'admin', 1);
```

---

## zq_chat_messages 在线客服对话表（2026-12-17 新增）

``sql
CREATE TABLE IF NOT EXISTS zq_chat_messages (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
    zq_user_id INT UNSIGNED NULL DEFAULT NULL COMMENT '登录用户ID，游客为空',
    zq_session VARCHAR(64) NOT NULL COMMENT '会话标识',
    zq_role VARCHAR(10) NOT NULL COMMENT '发送方：user 用户 / bot 客服',
    zq_content VARCHAR(1000) NOT NULL COMMENT '消息内容',
    zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
    PRIMARY KEY (zq_id),
    KEY idx_zq_session (zq_session)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='在线客服对话记录表';

-- 测试数据（演示会话 zq_demo_session，8 条真实业务对话）
INSERT INTO zq_chat_messages (zq_session, zq_role, zq_content, zq_created_at) VALUES
('zq_demo_session', 'user', '会员可以退款吗？', '2026-12-05 15:56:12'),
('zq_demo_session', 'bot', '会员退款请在「我的-我的订单」中提交申请，7个工作日内原路退回；如已使用会员权益，将按剩余天数折算后退还。', '2026-12-05 15:56:16'),
('zq_demo_session', 'user', '怎么换绑手机号？', '2026-12-05 15:56:40'),
('zq_demo_session', 'bot', '换绑手机号：进入「我的-设置-账号与安全-手机号」，验证原手机号后即可绑定新号码；原号码不可用时可提交人工申诉。', '2026-12-05 15:56:44'),
('zq_demo_session', 'user', '账号被禁言了怎么办？', '2026-12-05 15:57:05'),
('zq_demo_session', 'bot', '账号禁言由系统根据违规类型自动判定；如对处理有异议，可在「我的-客服中心-账号禁言」提交申诉，1-3个工作日内完成复核。', '2026-12-05 15:57:09'),
('zq_demo_session', 'user', '一个手机号最多绑定几个账号？', '2026-12-05 15:57:30'),
('zq_demo_session', 'bot', '一个手机号最多可绑定1个作业帮账号；如需多账号使用，请使用不同手机号分别注册。', '2026-12-05 15:57:34');
``

- 初始化脚本：cd backend && node zq_seed_chat.js（可重复执行）

---

## zq_chat_message 在线客服对话表（2026-12-17，托管于既有 8504 后端）

``sql
CREATE TABLE IF NOT EXISTS zq_chat_message (
    zq_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    zq_user_id INT UNSIGNED NULL DEFAULT NULL,
    zq_session VARCHAR(64) NOT NULL,
    zq_role VARCHAR(10) NOT NULL,
    zq_content VARCHAR(1000) NOT NULL,
    zq_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (zq_id),
    KEY idx_zq_session (zq_session)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='在线客服对话记录表';
``

- 表位于既有后端数据库（zq_course_project），由 `D:\zhangqian\backend\models\zq_chat_model.js` 首次访问时自动建表并写入 8 条演示对话
