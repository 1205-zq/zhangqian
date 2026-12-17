/*
姓名：张乾  学号：24002120504
时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
说明：作业帮大学版八页共用脚本，负责本地 SVG 图标渲染、底部导航生成与“换一换”交互
*/

(function () {
    'use strict';

    /* 本地手绘风图标库（全部内联 SVG，无任何外部依赖） */
    var zq_iconLib = {
        search: '<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 20.5 20.5"/>',
        camera: '<path d="M3.5 8.6h2.8l1.5-2.2h8.4l1.5 2.2h2.8c.6 0 1 .4 1 1V19c0 .6-.4 1-1 1H3.5c-.6 0-1-.4-1-1V9.6c0-.6.4-1 1-1Z"/><circle cx="12" cy="13.6" r="3.5"/>',
        bell: '<path d="M18.3 9.4a6.3 6.3 0 1 0-12.6 0c0 4.6-1.9 5.9-1.9 5.9h16.4s-1.9-1.3-1.9-5.9Z"/><path d="M10 19.2a2.2 2.2 0 0 0 4 0"/>',
        history: '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 4.2v4.4h-4.4"/><path d="M12 7.8v4.6l3.2 1.9"/>',
        refresh: '<path d="M19.8 11.4a8 8 0 1 0-.6 4.4"/><path d="M19.8 4.8v6h-6"/>',
        pencil: '<path d="M4 20l1-4.2L16.2 4.6a1.7 1.7 0 0 1 2.4 0l.8.8a1.7 1.7 0 0 1 0 2.4L8.2 19 4 20Z"/><path d="M14.6 6.4l3 3"/>',
        eye: '<path d="M2.6 12S6.2 5.8 12 5.8 21.4 12 21.4 12 17.8 18.2 12 18.2 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.7"/>',
        download: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.6v7"/><path d="M9.2 12.4l2.8 2.8 2.8-2.8"/>',
        chevronR: '<path d="M9.6 5.8 15.8 12l-6.2 6.2"/>',
        chevronD: '<path d="M6.4 9.6 12 15.2l5.6-5.6"/>',
        crown: '<path d="M4.4 8.3l4.1 3L12 5.6l3.5 5.7 4.1-3-1.7 9.7H6.1L4.4 8.3Z"/><path d="M9.2 15.2c1 1.2 4.6 1.2 5.6 0"/>',
        crownOn: '<path fill="currentColor" stroke="none" d="M4.2 8.2c.4-.3.9-.3 1.3 0l2.9 2.1 3-5c.3-.5 1-.5 1.3 0l3 5 2.9-2.1c.6-.5 1.5 0 1.4.8l-1.6 8.6c-.1.6-.6 1-1.2 1H5.8c-.6 0-1.1-.4-1.2-1L3 9c-.1-.4.2-.9.6-.8Z"/><path d="M9 15.6c.9 1.1 4.1 1.1 5 0" stroke="#fff" stroke-width="1.6"/>',
        trophy: '<path d="M8 4.5h8v4.2a4 4 0 0 1-8 0V4.5Z"/><path d="M8 6H5.2v1.4a3 3 0 0 0 3 3"/><path d="M16 6h2.8v1.4a3 3 0 0 1-3 3"/><path d="M12 12.7v3.3"/><path d="M9.2 20h5.6"/><path d="M10 16h4v4"/>',
        pen: '<path d="M12 3.2l4.3 6.6L12 20.8 7.7 9.8 12 3.2Z"/><circle cx="12" cy="10.4" r="1.3"/><path d="M12 11.7v4"/>',
        ai: '<rect x="3.2" y="4.2" width="17.6" height="15.6" rx="4"/><text x="12" y="15.4" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Arial, sans-serif" fill="currentColor" stroke="none">Ai</text>',
        scan: '<path d="M4 9.2V6.4c0-.7.6-1.3 1.3-1.3h2.8"/><path d="M15.9 5.1h2.8c.7 0 1.3.6 1.3 1.3v2.8"/><path d="M20 14.8v2.8c0 .7-.6 1.3-1.3 1.3h-2.8"/><path d="M8.1 18.9H5.3c-.7 0-1.3-.6-1.3-1.3v-2.8"/><path d="M9.6 10.4v3.2M14.4 10.4v3.2M12 9.4v4.6"/>',
        voice: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M8.4 9.4a5.4 5.4 0 0 0 0 5.2"/><path d="M15.6 9.4a5.4 5.4 0 0 1 0 5.2"/>',
        plus: '<path d="M12 5.2v13.6M5.2 12h13.6"/>',
        star: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.6Z"/>',
        starFill: '<path fill="currentColor" stroke="none" d="M12 3.2l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L2.9 9.8l6.2-.9L12 3.2Z"/>',
        doc: '<rect x="4.6" y="3.4" width="14.8" height="17.2" rx="3"/><path d="M8.6 9.4h6.8M8.6 12.8h6.8M8.6 16.2h4.4"/>',
        book: '<path d="M4.6 5.2c2.8-1 5.2-.6 7.4 1.2v13c-2.2-1.8-4.6-2.2-7.4-1.2v-13Z"/><path d="M19.4 5.2c-2.8-1-5.2-.6-7.4 1.2v13c2.2-1.8 4.6-2.2 7.4-1.2v-13Z"/>',
        flame: '<path d="M12 3.4c1.6 2.4 1 4.2-.2 5.4 2.6-.4 4.4 1.4 4.4 3.8a4.8 4.8 0 1 1-9.6 0c0-2.2 1.2-4.4 3.2-6.2-.2 2 .4 3 1.2 3.6.8-2.2.6-4.4 1-6.6Z"/>',
        tablet: '<rect x="5" y="3.4" width="14" height="17.2" rx="2.2"/><path d="M10.6 17.4h2.8"/>',
        printer: '<path d="M7.4 9V4.4h9.2V9"/><rect x="4.4" y="9" width="15.2" height="7.4" rx="1.6"/><path d="M7.4 13.6h9.2v6H7.4z"/><path d="M16.8 11.4h.6"/>',
        boxX: '<rect x="3.6" y="4.2" width="16.8" height="15.8" rx="4"/><path d="M9.4 9.4l5.2 5.2M14.6 9.4l-5.2 5.2"/>',
        clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4v4.8l3.2 1.9"/>',
        folderQ: '<path d="M4 8.2c0-1 .8-1.8 1.8-1.8h3.4l1.6 1.8h7.4c1 0 1.8.8 1.8 1.8V18c0 1-.8 1.8-1.8 1.8H5.8c-1 0-1.8-.8-1.8-1.8V8.2Z"/><path d="M10.2 12.2c.2-1.1 1-1.8 2-1.8 1.1 0 1.9.7 1.9 1.7 0 1.4-1.9 1.5-1.9 3"/><circle cx="12.1" cy="17" r=".7" fill="currentColor" stroke="none"/>',
        gift: '<rect x="3.6" y="8.4" width="16.8" height="4" rx="1.2"/><path d="M5.2 12.4h13.6v7.2H5.2z"/><path d="M12 8.4v11.2"/><path d="M12 8.2c-1.2-3-5.2-3-5.2-.6 0 1.4 2.4 1.6 5.2.6Z"/><path d="M12 8.2c1.2-3 5.2-3 5.2-.6 0 1.4-2.4 1.6-5.2.6Z"/>',
        user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.7-3.6 3.5-5.6 7.2-5.6s6.5 2 7.2 5.6"/>',
        play: '<circle cx="12" cy="12" r="8.6"/><path d="M10.4 8.6l5 3.4-5 3.4V8.6Z" fill="currentColor" stroke="none"/>',
        check: '<path d="M5 12.6l4.6 4.6L19 7.4"/>',
        shield: '<path d="M12 3.4 5.6 5.8v5.4c0 4.2 2.7 7.5 6.4 9.4 3.7-1.9 6.4-5.2 6.4-9.4V5.8L12 3.4Z"/><path d="M9.4 11.6l1.8 1.8 3.4-3.6"/>',
        pandaBot: '<circle cx="6.3" cy="5.4" r="3.1" fill="currentColor" stroke="none"/><circle cx="17.7" cy="5.4" r="3.1" fill="currentColor" stroke="none"/><ellipse cx="8.7" cy="12.6" rx="2.7" ry="3.3" fill="currentColor" stroke="none" transform="rotate(-16 8.7 12.6)"/><ellipse cx="15.3" cy="12.6" rx="2.7" ry="3.3" fill="currentColor" stroke="none" transform="rotate(16 15.3 12.6)"/><circle cx="8.9" cy="12.2" r="0.95" fill="#fff" stroke="none"/><circle cx="15.1" cy="12.2" r="0.95" fill="#fff" stroke="none"/><ellipse cx="12" cy="17.6" rx="1.7" ry="1.2" fill="currentColor" stroke="none"/>',
        share: '<path d="M12 3.6v10.6"/><path d="M7.8 7.4 12 3.2l4.2 4.2"/><path d="M5 12.6v6.2c0 .8.6 1.4 1.4 1.4h11.2c.8 0 1.4-.6 1.4-1.4v-6.2"/>',
        shop: '<path d="M4.6 9.4 6.4 4.8h11.2l1.8 4.6"/><path d="M4 9.4h16l-1.2 10.2H5.2L4 9.4Z"/><path d="M8.4 9.4a3.6 3.6 0 0 0 7.2 0"/>',
        pk: '<circle cx="12" cy="12" r="8.6"/><text x="12" y="14.8" text-anchor="middle" font-size="7" font-weight="700" font-family="Arial, sans-serif" fill="currentColor" stroke="none">PK</text>',
        calendar: '<rect x="3.6" y="5.4" width="16.8" height="14.4" rx="2.4"/><path d="M8 3.6v3.6M16 3.6v3.6M3.6 9.8h16.8"/><path d="M9 14.4l2 2 4-4"/>',
        cap: '<path d="M2.8 9.4 12 5.2l9.2 4.2L12 13.6 2.8 9.4Z"/><path d="M6.4 11.2v4.2c0 1.5 2.5 2.8 5.6 2.8s5.6-1.3 5.6-2.8v-4.2"/><path d="M21.2 9.4v4.4"/>',
        letterA: '<circle cx="12" cy="12" r="8.6"/><path d="M8.6 16.2 12 7.8l3.4 8.4"/><path d="M9.8 13.6h4.4"/>',
        calculator: '<rect x="5" y="3" width="14" height="18" rx="2.4"/><rect x="7.6" y="5.4" width="8.8" height="3.8" rx="1"/><circle cx="8.8" cy="13" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r=".9" fill="currentColor" stroke="none"/><circle cx="15.2" cy="13" r=".9" fill="currentColor" stroke="none"/><circle cx="8.8" cy="16.6" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none"/><circle cx="15.2" cy="16.6" r=".9" fill="currentColor" stroke="none"/>',
        dictionary: '<path d="M5.2 5.4c0-.9.7-1.6 1.6-1.6h11.6c.9 0 1.6.7 1.6 1.6v15.2l-7.4-3.4-7.4 3.4V5.4Z"/><path d="M9 8.4h6M9 11.6h4"/>',
        close: '<path d="M6 6l12 12M18 6 6 18"/>',
        back: '<path d="M14.4 5.6 8 12l6.4 6.4"/>',
        light: '<path d="M12 3.2v2M6.2 6.2l1.5 1.5M17.8 6.2l-1.5 1.5"/><rect x="7.8" y="8.6" width="8.4" height="12.2" rx="2.6"/><path d="M12 11.8v3.4"/>',
        image: '<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="2.4"/><circle cx="9" cy="9.6" r="1.4"/><path d="M4.4 16.8l4.8-4.4 3.4 3 2.2-2 4.6 4.2"/>',
        help: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.4c.2-1.3 1.1-2.2 2.5-2.2 1.4 0 2.4.9 2.4 2.1 0 1.8-2.4 1.8-2.4 3.7"/><circle cx="12.1" cy="16.4" r=".9" fill="currentColor" stroke="none"/>',
        cat: '<path fill="#F5B15C" stroke="none" d="M4.8 4.6l3.3 2.2a9.6 9.6 0 0 1 7.8 0l3.3-2.2-.4 4.6c1 1.2 1.6 2.8 1.6 4.5 0 4-3.5 6.7-8.4 6.7S3.6 17.7 3.6 13.7c0-1.7.6-3.3 1.6-4.5l-.4-4.6Z"/><circle cx="9.2" cy="12.3" r="1.1" fill="#3B2A17" stroke="none"/><circle cx="14.8" cy="12.3" r="1.1" fill="#3B2A17" stroke="none"/><path d="M10.4 16.1c1 .8 2.2.8 3.2 0" stroke="#3B2A17" stroke-width="1.4"/><path d="M6.6 13.6h1.6M15.8 13.6h1.6" stroke="#E08B45" stroke-width="1.1"/>',
        home: '<path d="M4 10.6 12 3.8l8 6.8v8.2c0 .9-.8 1.6-1.7 1.6H5.7c-.9 0-1.7-.7-1.7-1.6v-8.2Z"/><path d="M12 9.4v4.2"/><circle cx="12" cy="16.4" r=".8" fill="currentColor" stroke="none"/>',
        homeOn: '<path fill="currentColor" stroke="none" d="M11 3.6c.6-.5 1.4-.5 2 0l7.4 6.3c.4.3.6.8.6 1.3v7.5c0 1.2-1 2.2-2.2 2.2H5.2c-1.2 0-2.2-1-2.2-2.2v-7.5c0-.5.2-1 .6-1.3L11 3.6Z"/><path d="M12 8.8v4.4" stroke="#fff"/><circle cx="12" cy="16.2" r=".9" fill="#fff" stroke="none"/>',
        folder: '<path d="M3.6 8c0-1 .8-1.8 1.8-1.8h3.8l1.8 2h7.6c1 0 1.8.8 1.8 1.8v7.4c0 1-.8 1.8-1.8 1.8H5.4c-1 0-1.8-.8-1.8-1.8V8Z"/><path d="M8.4 12.6h6"/>',
        folderOn: '<path fill="currentColor" stroke="none" d="M3.4 7.8c0-1.1.9-2 2-2h3.4c.5 0 1 .2 1.3.6l1.4 1.5h7.1c1.1 0 2 .9 2 2v7.3c0 1.1-.9 2-2 2H5.4c-1.1 0-2-.9-2-2V7.8Z"/><path d="M8.6 12.6h6.8" stroke="#fff" stroke-width="2"/>',
        smile: '<path d="M12 3.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4Z"/><path d="M8.8 13.2c1 1.5 5.4 1.5 6.4 0"/><circle cx="9.3" cy="9.9" r=".9" fill="currentColor" stroke="none"/><circle cx="14.7" cy="9.9" r=".9" fill="currentColor" stroke="none"/>',
        smileOn: '<path fill="currentColor" stroke="none" d="M12 3.4c4.9 0 8.6 3.3 8.6 8.5 0 5.3-3.8 8.9-8.6 8.9s-8.6-3.6-8.6-8.9c0-5.2 3.7-8.5 8.6-8.5Z"/><path d="M9 13.2c1.1 1.5 4.9 1.5 6 0" stroke="#fff" stroke-width="1.7"/><circle cx="9.4" cy="10.1" r="1" fill="#fff" stroke="none"/><circle cx="14.6" cy="10.1" r="1" fill="#fff" stroke="none"/>',
        me: '<path d="M12 3.9c4.7 0 8.3 3.2 8.3 7.9 0 4.7-3.6 8.3-8.3 8.3-.9 0-1.8-.1-2.6-.4L5.6 21l.6-4.3A7.7 7.7 0 0 1 3.7 11.8C3.7 7.1 7.3 3.9 12 3.9Z"/><path d="M9.2 12.4c.9 1.2 4.7 1.2 5.6 0"/><circle cx="9.5" cy="9.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14.5" cy="9.6" r=".9" fill="currentColor" stroke="none"/>',
        meOn: '<path fill="currentColor" stroke="none" d="M12 3.5c5 0 8.9 3.4 8.9 8.4 0 5-3.8 8.8-8.9 8.8-1 0-1.9-.1-2.8-.4L5.2 21.4l.6-4.6a8.2 8.2 0 0 1-2.6-5c0-5 3.8-8.3 8.8-8.3Z"/><path d="M9.1 12.5c1 1.3 4.8 1.3 5.8 0" stroke="#fff" stroke-width="1.7"/><circle cx="9.5" cy="9.7" r="1" fill="#fff" stroke="none"/><circle cx="14.5" cy="9.7" r="1" fill="#fff" stroke="none"/>'
    };

    /* 生成图标 SVG */
    function zq_svg(zq_name) {
        var zq_body = zq_iconLib[zq_name] || '';
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + zq_body + '</svg>';
    }

    /* 渲染所有 data-zq-icon 占位 */
    var zq_iconNodes = document.querySelectorAll('[data-zq-icon]');
    for (var zq_i = 0; zq_i < zq_iconNodes.length; zq_i++) {
        zq_iconNodes[zq_i].innerHTML = zq_svg(zq_iconNodes[zq_i].getAttribute('data-zq-icon'));
    }

    /* 供动态插入的节点复用同一套图标 */
    window.zq_svgIcon = zq_svg;

    /* 底部五个 Tab 配置 */
    var zq_tabs = [
        { key: 'home', label: '首页', href: '24002120504张乾1.html', off: 'home', on: 'homeOn' },
        { key: 'library', label: '资料库', href: '24002120504张乾2.html', off: 'folder', on: 'folderOn' },
        { key: 'vip', label: 'VIP', href: '24002120504张乾3.html', off: 'crown', on: 'crownOn' },
        { key: 'recommend', label: '推荐', href: '24002120504张乾4.html', off: 'smile', on: 'smileOn' },
        { key: 'me', label: '我', href: '24002120504张乾5.html', off: 'me', on: 'meOn' }
    ];

    /* 生成底部导航，active 由容器 data-zq-tabbar 指定 */
    var zq_tabBoxes = document.querySelectorAll('[data-zq-tabbar]');
    for (var zq_j = 0; zq_j < zq_tabBoxes.length; zq_j++) {
        (function (zq_box) {
            var zq_active = zq_box.getAttribute('data-zq-tabbar');
            var zq_meLabel = zq_box.getAttribute('data-zq-me-label');
            var zq_html = '';
            for (var zq_k = 0; zq_k < zq_tabs.length; zq_k++) {
                var zq_tab = zq_tabs[zq_k];
                var zq_isOn = zq_tab.key === zq_active;
                var zq_label = zq_isOn && zq_tab.key === 'me' && zq_meLabel ? zq_meLabel : zq_tab.label;
                var zq_cls = 'zq_tab';
                if (zq_isOn) zq_cls += ' zq_tab--on';
                if (zq_tab.key === 'vip') zq_cls += ' zq_tab--vip';
                zq_html += '<a class="' + zq_cls + '" href="' + zq_tab.href + '">' +
                    '<span class="zq_tab-ico">' + zq_svg(zq_isOn ? zq_tab.on : zq_tab.off) +
                    (zq_tab.key === 'me' ? '<em class="zq_tab-dot"></em>' : '') +
                    '</span><span class="zq_tab-label zq_hand">' + zq_label + '</span></a>';
            }
            zq_box.classList.add('zq_tabbar');
            zq_box.innerHTML = zq_html;
        })(zq_tabBoxes[zq_j]);
    }

    /* 首页“换一换”推荐问题（同时切换引导语） */
    var zq_askSets = [
        {
            lead: '你的24小时伙伴在线！论文、作业、考试准备，我来助攻！',
            asks: ['古代一个时辰等于现在多久？', '你的目标大学是哪所？来聊聊', '趣味百科答题领限定头像框']
        },
        {
            lead: '不管是高数难题还是论文灵感，都可以来问我～',
            asks: ['2026古诗词年度总决赛开赛啦！', 'MBTI的稀有人格有哪些？', '只有关机才能管住自己？']
        },
        {
            lead: 'Hi～有问题随时来问我～',
            asks: ['太阳系哪颗行星的一天最短？', '你的目标大学是哪所？来聊聊', '第一只克隆羊叫什么？']
        },
        {
            lead: '任何问题都能在这里找到答案！快来提问吧~',
            asks: ['趣味学古诗领限定头像框', '免费的MBTI测试！点击即测', '如何提升复习专注力？']
        }
    ];
    var zq_askBox = document.querySelector('[data-zq-ask]');
    var zq_askNext = document.querySelector('[data-zq-ask-next]');
    var zq_askLead = document.querySelector('.zq_ai-lead');
    if (zq_askBox && zq_askNext) {
        var zq_askIndex = 0;
        zq_askNext.addEventListener('click', function () {
            zq_askIndex = (zq_askIndex + 1) % zq_askSets.length;
            var zq_set = zq_askSets[zq_askIndex];
            var zq_btns = zq_askBox.querySelectorAll('.zq_ai-ask');
            for (var zq_m = 0; zq_m < zq_btns.length; zq_m++) {
                zq_btns[zq_m].textContent = zq_set.asks[zq_m] || '';
            }
            if (zq_askLead) zq_askLead.textContent = zq_set.lead;
            zq_askNext.classList.add('zq_ai-more--spin');
            window.setTimeout(function () {
                zq_askNext.classList.remove('zq_ai-more--spin');
            }, 380);
        });
    }

    /* 首页滚动吸顶“我是小帮”栏 + 输入框聚焦状态 */
    var zq_homeApp = document.querySelector('.zq_app--home');
    var zq_chatbar = document.querySelector('[data-zq-chatbar]');
    var zq_homeInput = document.querySelector('.zq_inputbar input');
    var zq_aiSection = document.querySelector('.zq_ai');
    if (zq_homeApp && zq_chatbar) {
        var zq_syncChatbar = function () {
            var zq_show = window.scrollY > 80 && !zq_homeApp.classList.contains('zq_home--typing');
            if (zq_show) {
                zq_chatbar.classList.add('zq_chatbar--show');
            } else {
                zq_chatbar.classList.remove('zq_chatbar--show');
            }
        };
        window.addEventListener('scroll', function () {
            window.requestAnimationFrame(zq_syncChatbar);
        });
        zq_syncChatbar();

        var zq_chatTop = zq_chatbar.querySelector('[data-zq-chatbar-top]');
        if (zq_chatTop) {
            zq_chatTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        if (zq_homeInput) {
            zq_homeInput.addEventListener('focus', function () {
                zq_homeApp.classList.add('zq_home--typing');
                zq_homeInput.placeholder = '发消息...';
                zq_chatbar.classList.remove('zq_chatbar--show');
                if (zq_aiSection) zq_aiSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            zq_homeInput.addEventListener('blur', function () {
                zq_homeApp.classList.remove('zq_home--typing');
                zq_homeInput.placeholder = '发消息或按住说话...';
                zq_syncChatbar();
            });
        }
    }

    /* 首页横向滑动分页（小功能 3 页、底部工具 3 页） */
    var zq_sliders = document.querySelectorAll('[data-zq-slider]');
    for (var zq_s = 0; zq_s < zq_sliders.length; zq_s++) {
        (function (zq_box) {
            var zq_track = zq_box.querySelector('[data-zq-track]');
            if (!zq_track) return;
            var zq_dots = zq_box.querySelectorAll('[data-zq-dot]');
            function zq_syncDots() {
                if (!zq_track.clientWidth) return;
                var zq_pos = Math.round(zq_track.scrollLeft / zq_track.clientWidth);
                for (var zq_n = 0; zq_n < zq_dots.length; zq_n++) {
                    if (zq_n === zq_pos) {
                        zq_dots[zq_n].classList.add('zq_pager--on');
                    } else {
                        zq_dots[zq_n].classList.remove('zq_pager--on');
                    }
                }
            }
            zq_track.addEventListener('scroll', function () {
                window.requestAnimationFrame(zq_syncDots);
            });
            for (var zq_d = 0; zq_d < zq_dots.length; zq_d++) {
                (function (zq_idx) {
                    zq_dots[zq_idx].addEventListener('click', function () {
                        zq_track.scrollTo({ left: zq_idx * zq_track.clientWidth, behavior: 'smooth' });
                    });
                })(zq_d);
            }
            zq_syncDots();
        })(zq_sliders[zq_s]);
    }

    /* 与小帮对话：点击推荐问题或输入内容后进入聊天 */
    var zq_chatEl = document.getElementById('zqChat');
    if (zq_chatEl) {
        var zq_chatBody = zq_chatEl.querySelector('[data-zq-chat-body]');
        var zq_chatInput = zq_chatEl.querySelector('[data-zq-chat-input]');
        var zq_chatSend = zq_chatEl.querySelector('[data-zq-chat-send]');
        var zq_answerMap = {
            '古代一个时辰等于现在多久？': '一个时辰等于现在的两个小时。古代把一天分为十二个时辰，用十二地支命名，比如子时是 23:00 到 01:00。',
            '你的目标大学是哪所？来聊聊': '可以先把目标写下来：城市、专业、录取分数线。小帮可以帮你把目标拆到每学期，再配上复习计划。',
            '趣味百科答题领限定头像框': '趣味百科答题活动正在进行，答对 5 题就能领取限定头像框，去首页的“涨知识”入口试试吧。',
            '2026古诗词年度总决赛开赛啦！': '2026 古诗词年度总决赛已经开赛，可以来小帮这里刷题热身，还能查看飞花令题库和往届真题。',
            'MBTI的稀有人格有哪些？': '比较少见的有 INFJ、INTJ、ENTJ 等，其中 INFJ 常被称为“提倡者”，在人群中大约占 1% 到 2%。',
            '只有关机才能管住自己？': '不一定哦。可以试试番茄钟、专注模式，或者和小帮一起列一个当天的小目标，比直接关机更容易坚持。',
            '太阳系哪颗行星的一天最短？': '木星。它自转一周大约只要 9 小时 55 分钟，是太阳系里一天最短的行星。',
            '第一只克隆羊叫什么？': '多莉（Dolly）。它 1996 年出生在英国，是世界上第一只由成年体细胞克隆出来的哺乳动物。',
            '趣味学古诗领限定头像框': '玩一局古诗填空就能参与活动，连续答对可以解锁限定头像框～',
            '免费的MBTI测试！点击即测': '点击就能开始 MBTI 测试，大约 3 分钟出结果，测完还能看到适合你的专业方向。',
            '如何提升复习专注力？': '试试 25 分钟专注加 5 分钟休息的番茄钟，把手机放到看不见的地方，并给每次复习设定一个小目标。'
        };

        var zq_scrollChat = function () {
            zq_chatBody.scrollTop = zq_chatBody.scrollHeight;
        };

        var zq_appendUser = function (zq_text) {
            var zq_row = document.createElement('div');
            zq_row.className = 'zq_chat-msg zq_chat-msg--user';
            var zq_bubble = document.createElement('div');
            zq_bubble.className = 'zq_chat-bubble';
            zq_bubble.textContent = zq_text;
            zq_row.appendChild(zq_bubble);
            zq_chatBody.appendChild(zq_row);
            zq_scrollChat();
        };

        var zq_appendBot = function (zq_text) {
            var zq_row = document.createElement('div');
            zq_row.className = 'zq_chat-msg';
            var zq_avatar = document.createElement('span');
            zq_avatar.className = 'zq_chat-avatar';
            var zq_bubble = document.createElement('div');
            zq_bubble.className = 'zq_chat-bubble';
            zq_bubble.textContent = zq_text;
            zq_row.appendChild(zq_avatar);
            zq_row.appendChild(zq_bubble);
            zq_chatBody.appendChild(zq_row);
            zq_scrollChat();
        };

        var zq_appendTyping = function () {
            var zq_row = document.createElement('div');
            zq_row.className = 'zq_chat-msg';
            var zq_avatar = document.createElement('span');
            zq_avatar.className = 'zq_chat-avatar';
            var zq_bubble = document.createElement('div');
            zq_bubble.className = 'zq_chat-bubble';
            zq_bubble.innerHTML = '<span class="zq_chat-typing"><i></i><i></i><i></i></span>';
            zq_row.appendChild(zq_avatar);
            zq_row.appendChild(zq_bubble);
            zq_chatBody.appendChild(zq_row);
            zq_scrollChat();
            return zq_row;
        };

        var zq_reply = function (zq_text) {
            zq_appendUser(zq_text);
            var zq_typing = zq_appendTyping();
            window.setTimeout(function () {
                zq_typing.remove();
                zq_appendBot(zq_answerMap[zq_text] || '收到～这个问题小帮记下啦。你可以再补充一下科目或具体题目，我来帮你一步步分析。');
            }, 800);
        };

        var zq_openChat = function (zq_text) {
            zq_chatEl.hidden = false;
            document.body.classList.add('zq_camera-lock');
            if (zq_text) zq_reply(zq_text);
            zq_scrollChat();
            window.setTimeout(function () {
                if (zq_chatInput) zq_chatInput.focus();
            }, 260);
        };

        var zq_closeChat = function () {
            zq_chatEl.hidden = true;
            document.body.classList.remove('zq_camera-lock');
        };

        var zq_askBtns = document.querySelectorAll('.zq_ai-ask');
        for (var zq_ab = 0; zq_ab < zq_askBtns.length; zq_ab++) {
            (function (zq_btn) {
                zq_btn.addEventListener('click', function () {
                    zq_openChat(zq_btn.textContent.trim());
                });
            })(zq_askBtns[zq_ab]);
        }

        if (zq_homeInput) {
            zq_homeInput.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter') return;
                var zq_value = zq_homeInput.value.trim();
                if (!zq_value) return;
                zq_homeInput.value = '';
                zq_homeInput.blur();
                zq_openChat(zq_value);
            });
        }

        var zq_sendChat = function () {
            var zq_value = zq_chatInput.value.trim();
            if (!zq_value) return;
            zq_chatInput.value = '';
            zq_reply(zq_value);
        };

        zq_chatSend.addEventListener('click', zq_sendChat);
        zq_chatInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') zq_sendChat();
        });

        var zq_chatCloses = zq_chatEl.querySelectorAll('[data-zq-chat-close]');
        for (var zq_cl = 0; zq_cl < zq_chatCloses.length; zq_cl++) {
            zq_chatCloses[zq_cl].addEventListener('click', zq_closeChat);
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !zq_chatEl.hidden) zq_closeChat();
        });
    }

    /* 资料库：分类、学科、学校/年份筛选、搜索与加载骨架 */
    var zq_libList = document.querySelector('[data-zq-lib-list]');
    if (zq_libList) {
        var zq_libDocs = [
            { title: '清华大学《大学英语》2022-2023学年第一学期期末考试试卷', school: '清华大学', subject: '大学英语', year: 2022, views: '10.0w', dl: '2618', cat: '本校真题' },
            { title: '北京大学《计算机基础》2022-2023学年第一学期期末考试试卷', school: '北京大学', subject: '计算机基础', year: 2022, views: '2.8w', dl: '1290', cat: '本校真题' },
            { title: '中国人民大学《马克思主义基本原理》2020-2021学年第一学期期末试卷', school: '中国人民大学', subject: '马原', year: 2020, views: '5.0w', dl: '1434', cat: '本校真题' },
            { title: '复旦大学《大学物理III》2020-2021学年第一学期期末考试', school: '复旦大学', subject: '大学物理', year: 2020, views: '1.6w', dl: '1149', cat: '本校真题' },
            { title: '中山大学《大学英语》2020-2021学年第一学期期末考试', school: '中山大学', subject: '大学英语', year: 2020, views: '1.5w', dl: '1450', cat: '本校真题' },
            { title: '中国政法大学《马克思主义基本原理》2020-2021第一学期期末试卷', school: '中国政法大学', subject: '马原', year: 2020, views: '1.9w', dl: '1985', cat: '本校真题' },
            { title: '浙江大学《线性代数》2021-2022学年第一学期期中试卷', school: '浙江大学', subject: '线性代数', year: 2021, views: '3.4w', dl: '1720', cat: '本校真题' },
            { title: '重庆大学《医学导论》2023-2024学年第一学期期末试卷', school: '重庆大学', subject: '医学专业', year: 2023, views: '6111', dl: '237', cat: '本校真题' },
            { title: '中国矿业大学《岩石力学》2023-2024学年上学期期末试卷', school: '中国矿业大学', subject: '力学', year: 2023, views: '2314', dl: '106', cat: '本校真题' },
            { title: '烟台大学《大学物理》2021-2022学年第一学期期末试卷', school: '烟台大学', subject: '大学物理', year: 2021, views: '1880', dl: '106', cat: '本校真题' },
            { title: '同济大学《高等数学》2020-2021学年第二学期期末试卷', school: '同济大学', subject: '高等数学', year: 2020, views: '13.2w', dl: '3900', cat: '本校真题' },
            { title: '北京大学医学部《高等数学》2016-2017学年第一学期期末试卷', school: '北京大学', subject: '高等数学', year: 2016, views: '5.9w', dl: '2171', cat: '本校真题' },
            { title: '赣南医学院《思想道德与法治》2021-2022学年第一学期期末试卷', school: '赣南医学院', subject: '思修', year: 2021, views: '8620', dl: '356', cat: '本校真题' },
            { title: '中南财经政法大学《现当代文学》2023-2024学年度第一学期期末试卷', school: '中南财经政法大学', subject: '文学专业', year: 2023, views: '1.4w', dl: '691', cat: '本校真题' },
            { title: '国家开放大学《C语言试题及答案》', school: '国家开放大学', subject: '计算机专业', year: 2022, views: '8888', dl: '686', cat: '本校真题' },
            { title: '北京师范大学《心理学导论》2022-2023学年第一学期期末试卷', school: '北京师范大学', subject: '心理专业', year: 2022, views: '2.3w', dl: '780', cat: '本校真题' },
            { title: '上海财经大学《宏观经济学》2021-2022学年第一学期期末试卷', school: '上海财经大学', subject: '经济专业', year: 2021, views: '1.8w', dl: '642', cat: '本校真题' },
            { title: '华东师范大学《教育学原理》2022-2023学年第一学期期末试卷', school: '华东师范大学', subject: '教育专业', year: 2022, views: '2.6w', dl: '913', cat: '本校真题' },
            { title: '对外经济贸易大学《管理学原理》2020-2021学年第一学期期末试卷', school: '对外经济贸易大学', subject: '经管专业', year: 2020, views: '1.1w', dl: '408', cat: '本校真题' },
            { title: '武汉大学《马克思主义基本原理概论》2021-2022学年第一学期期末试卷', school: '武汉大学', subject: '马原', year: 2021, views: '4.2w', dl: '1250', cat: '本校真题' },
            { title: '中山大学《毛泽东思想和中国特色社会主义理论体系概论》2020-2021学年第一学期期末试卷', school: '中山大学', subject: '毛概', year: 2020, views: '3.1w', dl: '1010', cat: '本校真题' },
            { title: '中山大学《大学英语四级写作范文精选》', school: '中山大学', subject: '大学英语', year: 2024, views: '1.2w', dl: '860', cat: '实用范文' },
            { title: '中国人民大学《入党积极分子培训考试题库》', school: '中国人民大学', subject: '毛概', year: 2024, views: '3.6w', dl: '2210', cat: '入党资料' },
            { title: '同济大学《高等数学课后习题详解》', school: '同济大学', subject: '高等数学', year: 2023, views: '2.1w', dl: '1305', cat: '课后习题' },
            { title: '中山大学《大学英语四级真题训练》', school: '中山大学', subject: '大学英语', year: 2023, views: '4.7w', dl: '2860', cat: '英语四级' },
            { title: '清华大学《大学英语四级历年真题》', school: '清华大学', subject: '大学英语', year: 2021, views: '6.2w', dl: '3102', cat: '英语四级' }
        ];
        /* 与后端 zq_documents 主键一一对应 */
        for (var zq_dn = 0; zq_dn < zq_libDocs.length; zq_dn++) {
            zq_libDocs[zq_dn].id = zq_dn + 1;
        }
        var zq_libState = { kw: '', cat: '本校真题', subject: '', school: '全部学校', year: '全部年份' };
        var zq_libSearch = document.querySelector('[data-zq-lib-search]');
        var zq_libClear = document.querySelector('[data-zq-lib-clear]');
        var zq_libTimer = 0;

        var zq_libMatch = function (zq_doc) {
            if (zq_doc.cat !== zq_libState.cat) return false;
            if (zq_libState.subject && zq_doc.subject !== zq_libState.subject) return false;
            if (zq_libState.school !== '全部学校' && zq_doc.school !== zq_libState.school) return false;
            if (zq_libState.year !== '全部年份' && String(zq_doc.year) !== zq_libState.year) return false;
            if (zq_libState.kw && zq_doc.title.indexOf(zq_libState.kw) < 0) return false;
            return true;
        };

        var zq_libRender = function () {
            var zq_result = [];
            for (var zq_di = 0; zq_di < zq_libDocs.length; zq_di++) {
                if (zq_libMatch(zq_libDocs[zq_di])) zq_result.push(zq_libDocs[zq_di]);
            }
            if (!zq_result.length) {
                zq_libList.innerHTML = '<p class="zq_lib-empty">没有找到相关资料，换个筛选条件试试～</p>';
                return;
            }
            var zq_html = '';
            for (var zq_dj = 0; zq_dj < zq_result.length; zq_dj++) {
                var zq_d = zq_result[zq_dj];
                zq_html += '<a class="zq_lib-item" href="24002120504张乾detail.html?id=' + zq_d.id + '">' +
                    '<span class="zq_lib-thumb" aria-hidden="true"></span>' +
                    '<div class="zq_lib-info"><p class="zq_lib-name"></p>' +
                    '<div class="zq_lib-meta"><span><i>' + zq_svg('eye') + '</i>' + zq_d.views + '</span>' +
                    '<span><i>' + zq_svg('download') + '</i>' + zq_d.dl + '</span></div></div></a>';
            }
            zq_libList.innerHTML = zq_html;
            var zq_libNames = zq_libList.querySelectorAll('.zq_lib-name');
            for (var zq_dk = 0; zq_dk < zq_libNames.length; zq_dk++) {
                zq_libNames[zq_dk].textContent = zq_result[zq_dk].title;
            }
        };

        var zq_libSkeleton = function () {
            var zq_html = '';
            for (var zq_si = 0; zq_si < 4; zq_si++) {
                zq_html += '<div class="zq_lib-sk"><div class="zq_lib-sk-thumb"></div>' +
                    '<div class="zq_lib-sk-lines"><div class="zq_lib-sk-line"></div>' +
                    '<div class="zq_lib-sk-line zq_lib-sk-line--short"></div>' +
                    '<div class="zq_lib-sk-meta"><span></span><span></span></div></div></div>';
            }
            zq_libList.innerHTML = zq_html;
        };

        var zq_libReload = function () {
            window.clearTimeout(zq_libTimer);
            zq_libSkeleton();
            zq_libTimer = window.setTimeout(zq_libRender, 420);
        };

        /* 学科选中态与“全部”按钮的明暗切换 */
        var zq_libSyncSide = function () {
            var zq_active = document.querySelector('.zq_lib-side button.zq_lib-side--on');
            var zq_allBtn = document.querySelector('[data-zq-subject-all]');
            var zq_panel = document.querySelector('.zq_lib-panel');
            if (zq_allBtn) {
                zq_allBtn.classList.toggle('zq_lib-title--off', !!zq_active);
            }
            if (zq_panel) {
                zq_panel.classList.toggle('zq_lib-panel--filtered', !!zq_active);
            }
        };

        /* 搜索：回车搜索，清空按钮恢复全部 */
        if (zq_libSearch) {
            zq_libSearch.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter') return;
                zq_libState.kw = zq_libSearch.value.trim();
                zq_libReload();
            });
            zq_libSearch.addEventListener('input', function () {
                zq_libClear.hidden = !zq_libSearch.value;
                if (!zq_libSearch.value && zq_libState.kw) {
                    zq_libState.kw = '';
                    zq_libReload();
                }
            });
        }
        if (zq_libClear) {
            zq_libClear.addEventListener('click', function () {
                zq_libSearch.value = '';
                zq_libState.kw = '';
                zq_libClear.hidden = true;
                zq_libReload();
                zq_libSearch.focus();
            });
        }

        /* 资料分类 */
        var zq_libCats = document.querySelectorAll('[data-zq-cat]');
        for (var zq_lc = 0; zq_lc < zq_libCats.length; zq_lc++) {
            (function (zq_catBtn) {
                zq_catBtn.addEventListener('click', function () {
                    for (var zq_ci = 0; zq_ci < zq_libCats.length; zq_ci++) {
                        zq_libCats[zq_ci].classList.remove('zq_lib-cat--on');
                    }
                    zq_catBtn.classList.add('zq_lib-cat--on');
                    zq_libState.cat = zq_catBtn.getAttribute('data-zq-cat');
                    zq_libReload();
                });
            })(zq_libCats[zq_lc]);
        }

        /* 左侧学科 */
        var zq_libSubs = document.querySelectorAll('[data-zq-subject]');
        for (var zq_ls = 0; zq_ls < zq_libSubs.length; zq_ls++) {
            (function (zq_subBtn) {
                zq_subBtn.addEventListener('click', function () {
                    var zq_wasOn = zq_subBtn.classList.contains('zq_lib-side--on');
                    for (var zq_sj = 0; zq_sj < zq_libSubs.length; zq_sj++) {
                        zq_libSubs[zq_sj].classList.remove('zq_lib-side--on');
                    }
                    if (zq_wasOn) {
                        zq_libState.subject = '';
                    } else {
                        zq_subBtn.classList.add('zq_lib-side--on');
                        zq_libState.subject = zq_subBtn.getAttribute('data-zq-subject');
                    }
                    zq_libSyncSide();
                    zq_libReload();
                });
            })(zq_libSubs[zq_ls]);
        }

        /* 点击“全部”恢复未筛选学科 */
        var zq_libAllBtn = document.querySelector('[data-zq-subject-all]');
        if (zq_libAllBtn) {
            zq_libAllBtn.addEventListener('click', function () {
                for (var zq_sa = 0; zq_sa < zq_libSubs.length; zq_sa++) {
                    zq_libSubs[zq_sa].classList.remove('zq_lib-side--on');
                }
                zq_libState.subject = '';
                zq_libSyncSide();
                zq_libReload();
            });
        }

        /* 学校 / 年份下拉 */
        var zq_libDropBtns = document.querySelectorAll('[data-zq-drop]');
        var zq_libPanels = document.querySelectorAll('[data-zq-drop-panel]');
        var zq_libCloseDrops = function () {
            for (var zq_pi = 0; zq_pi < zq_libPanels.length; zq_pi++) {
                zq_libPanels[zq_pi].hidden = true;
            }
        };
        for (var zq_db = 0; zq_db < zq_libDropBtns.length; zq_db++) {
            (function (zq_dropBtn) {
                zq_dropBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    var zq_key = zq_dropBtn.getAttribute('data-zq-drop');
                    for (var zq_pj = 0; zq_pj < zq_libPanels.length; zq_pj++) {
                        var zq_panel = zq_libPanels[zq_pj];
                        if (zq_panel.getAttribute('data-zq-drop-panel') === zq_key) {
                            zq_panel.hidden = !zq_panel.hidden;
                        } else {
                            zq_panel.hidden = true;
                        }
                    }
                });
            })(zq_libDropBtns[zq_db]);
        }

        var zq_libOpts = document.querySelectorAll('[data-zq-drop-panel] button');
        for (var zq_do = 0; zq_do < zq_libOpts.length; zq_do++) {
            (function (zq_opt) {
                zq_opt.addEventListener('click', function (e) {
                    e.stopPropagation();
                    var zq_panel = zq_opt.parentElement;
                    var zq_key = zq_panel.getAttribute('data-zq-drop-panel');
                    var zq_value = zq_opt.getAttribute('data-zq-drop-value');
                    var zq_trigger = document.querySelector('[data-zq-drop="' + zq_key + '"]');
                    var zq_label = zq_trigger.querySelector('[data-zq-drop-label]');
                    if (zq_label) zq_label.textContent = zq_opt.textContent.trim();
                    var zq_opts = zq_panel.querySelectorAll('button');
                    for (var zq_oi = 0; zq_oi < zq_opts.length; zq_oi++) {
                        zq_opts[zq_oi].classList.remove('zq_lib-drop--on');
                    }
                    zq_opt.classList.add('zq_lib-drop--on');
                    if (zq_key === 'school') {
                        zq_libState.school = zq_value;
                    } else {
                        zq_libState.year = zq_value;
                    }
                    zq_libCloseDrops();
                    zq_libReload();
                });
            })(zq_libOpts[zq_do]);
        }

        document.addEventListener('click', zq_libCloseDrops);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') zq_libCloseDrops();
        });

        zq_libRender();
        zq_libSyncSide();
        window.addEventListener('load', zq_libSyncSide);

        /* 从后端加载资料列表；接口不可用时保留上面的静态示例数据 */
        (function () {
            var zq_libUrl = 'http://localhost:8504/api/zq_documents?zqPage=1&zqPageSize=100';
            var zq_libApply = function (zq_json) {
                if (!zq_json || zq_json.code !== 0 || !zq_json.data || !zq_json.data.zqList) return;
                var zq_list = zq_json.data.zqList;
                if (!zq_list.length) return;
                var zq_mapped = [];
                for (var zq_mi = 0; zq_mi < zq_list.length; zq_mi++) {
                    var zq_src = zq_list[zq_mi];
                    zq_mapped.push({
                        id: zq_src.zqId,
                        title: zq_src.zqTitle,
                        school: zq_src.zqSchool,
                        subject: zq_src.zqSubject,
                        year: zq_src.zqYear,
                        views: zq_src.zqViews,
                        dl: zq_src.zqDl,
                        cat: zq_src.zqCategory
                    });
                }
                zq_libDocs = zq_mapped;
                console.log('资料库已连接后端，共 ' + zq_mapped.length + ' 条');
                zq_libReload();
            };
            /* file:// 直接打开时用 JSONP 绕过本地文件跨域限制 */
            if (window.location.protocol === 'file:') {
                var zq_cb = 'zq_lib_cb_' + Date.now();
                window[zq_cb] = function (zq_json) {
                    try {
                        delete window[zq_cb];
                    } catch (zq_e) {
                        window[zq_cb] = undefined;
                    }
                    zq_libApply(zq_json);
                };
                var zq_script = document.createElement('script');
                zq_script.src = zq_libUrl + '&callback=' + zq_cb;
                zq_script.onerror = function () {
                    console.warn('资料库接口加载失败，使用静态数据');
                };
                document.body.appendChild(zq_script);
                return;
            }
            fetch(zq_libUrl)
                .then(function (zq_res) {
                    return zq_res.json();
                })
                .then(zq_libApply)
                .catch(function (zq_err) {
                    console.warn('资料库接口加载失败，使用静态数据：' + zq_err.message);
                });
        })();
    }

    /* 拍照/扫码/批改全屏取景页 */
    var zq_camEl = document.getElementById('zqCamera');
    if (zq_camEl) {
        var zq_camModes = {
            search: { tab: '搜题', label: '搜整页', icon: 'doc', chips: ['搜单题', '搜整页', '搜作文'], active: 1 },
            translate: { tab: '翻译', label: '翻译整页', icon: 'ai', chips: ['拍照翻译', '同传翻译', '对话翻译'], active: 0 },
            scan: { tab: '扫码搜书', label: '扫码搜书', icon: 'scan', chips: ['扫书码', '扫条码', '搜书名'], active: 0 },
            correct: { tab: '批改', label: '作业批改', icon: 'check', chips: ['批整页', '批多页', '批作文'], active: 0 },
            write: { tab: '去手写', label: '去手写', icon: 'pen', chips: ['去手写', '去答案', '去批注'], active: 0 },
            wrong: { tab: '录错题', label: '录错题', icon: 'boxX', chips: ['框选错题', '整页收录'], active: 0 }
        };
        var zq_camTabs = ['翻译', '扫码搜书', '搜题', '批改', '去手写', '录错题'];
        var zq_camTabMode = { '翻译': 'translate', '扫码搜书': 'scan', '搜题': 'search', '批改': 'correct', '去手写': 'write', '录错题': 'wrong' };
        var zq_camIcon = zq_camEl.querySelector('[data-zq-camera-icon]');
        var zq_camLabel = zq_camEl.querySelector('[data-zq-camera-label]');
        var zq_camChips = zq_camEl.querySelector('[data-zq-camera-chips]');
        var zq_camTabsBox = zq_camEl.querySelector('[data-zq-camera-tabs]');

        function zq_renderCamTabs(zq_activeTab) {
            var zq_html = '';
            for (var zq_t = 0; zq_t < zq_camTabs.length; zq_t++) {
                var zq_name = zq_camTabs[zq_t];
                var zq_on = zq_name === zq_activeTab;
                zq_html += '<button type="button" class="zq_camera-tab' + (zq_on ? ' zq_camera-tab--on' : '') +
                    '" data-zq-cam-tab="' + zq_name + '">' + zq_name + '</button>';
            }
            zq_camTabsBox.innerHTML = zq_html;
        }

        function zq_renderCamChips(zq_chips, zq_active) {
            var zq_html = '';
            for (var zq_c = 0; zq_c < zq_chips.length; zq_c++) {
                zq_html += '<button type="button" class="zq_camera-chip' + (zq_c === zq_active ? ' zq_camera-chip--on' : '') +
                    '">' + zq_chips[zq_c] + '</button>';
            }
            zq_camChips.innerHTML = zq_html;
        }

        function zq_showCamMode(zq_mode) {
            var zq_cfg = zq_camModes[zq_mode] || zq_camModes.search;
            zq_camIcon.innerHTML = zq_svg(zq_cfg.icon);
            zq_camLabel.textContent = zq_cfg.label;
            zq_renderCamChips(zq_cfg.chips, zq_cfg.active);
            zq_renderCamTabs(zq_cfg.tab);
        }

        function zq_closeCam() {
            zq_camEl.hidden = true;
            document.body.classList.remove('zq_camera-lock');
        }

        function zq_openCam(zq_mode) {
            zq_showCamMode(zq_mode);
            zq_camEl.hidden = false;
            document.body.classList.add('zq_camera-lock');
        }

        var zq_camTriggers = document.querySelectorAll('[data-zq-camera]');
        for (var zq_ct = 0; zq_ct < zq_camTriggers.length; zq_ct++) {
            (function (zq_btn) {
                zq_btn.addEventListener('click', function (e) {
                    e.preventDefault();
                    zq_openCam(zq_btn.getAttribute('data-zq-camera'));
                });
            })(zq_camTriggers[zq_ct]);
        }

        var zq_camCloses = zq_camEl.querySelectorAll('[data-zq-camera-close]');
        for (var zq_cc = 0; zq_cc < zq_camCloses.length; zq_cc++) {
            zq_camCloses[zq_cc].addEventListener('click', zq_closeCam);
        }

        zq_camTabsBox.addEventListener('click', function (e) {
            var zq_target = e.target.closest('[data-zq-cam-tab]');
            if (!zq_target) return;
            zq_showCamMode(zq_camTabMode[zq_target.getAttribute('data-zq-cam-tab')]);
        });

        zq_camChips.addEventListener('click', function (e) {
            var zq_target = e.target.closest('.zq_camera-chip');
            if (!zq_target) return;
            var zq_all = zq_camChips.querySelectorAll('.zq_camera-chip');
            for (var zq_x = 0; zq_x < zq_all.length; zq_x++) {
                zq_all[zq_x].classList.remove('zq_camera-chip--on');
            }
            zq_target.classList.add('zq_camera-chip--on');
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !zq_camEl.hidden) zq_closeCam();
        });
    }
})();

/* ---------- 页面 6：密码登录 / 注册 页交互（对接后端 /api/user/*） ---------- */
(function () {
    'use strict';

    var zq_app = document.querySelector('.zq_app--login');
    if (!zq_app) return;

    var ZQ_API_BASE = 'http://localhost:8504';

    var zq_phone = document.getElementById('zq_phone');
    var zq_pwd = document.getElementById('zq_pwd');
    var zq_phoneField = document.getElementById('zq_phoneField');
    var zq_pwdField = document.getElementById('zq_pwdField');
    var zq_eye = document.getElementById('zq_eye');
    var zq_eyeOpen = document.getElementById('zq_eyeOpen');
    var zq_eyeClosed = document.getElementById('zq_eyeClosed');
    var zq_form = document.getElementById('zq_loginForm');
    var zq_agree = document.getElementById('zq_agree');
    var zq_agreeBox = document.getElementById('zq_agreeBox');
    var zq_moreBtn = document.getElementById('zq_moreBtn');
    var zq_ways = document.getElementById('zq_ways');
    var zq_toastEl = document.getElementById('zq_loginToast');
    var zq_submitBtn = document.getElementById('zq_submitBtn');
    var zq_loginTitle = document.getElementById('zq_loginTitle');
    var zq_loginSub = document.getElementById('zq_loginSub');
    var zq_loginTabs = document.getElementById('zq_loginTabs');
    var zq_toastTimer = null;
    var zq_isAgree = false;
    var zq_mode = 'login';   // login | register
    var zq_submitting = false;

    function zq_toast(zq_msg) {
        zq_toastEl.textContent = zq_msg;
        zq_toastEl.classList.add('zq_login-toast--on');
        if (zq_toastTimer) clearTimeout(zq_toastTimer);
        zq_toastTimer = setTimeout(function () {
            zq_toastEl.classList.remove('zq_login-toast--on');
        }, 1800);
        console.log('[zq_login] ' + zq_msg);
    }

    /* 模式切换：登录 / 注册 */
    function zq_setMode(zq_newMode) {
        if (zq_newMode === zq_mode) return;
        zq_mode = zq_newMode;
        var zq_isReg = zq_mode === 'register';
        zq_loginTitle.textContent = zq_isReg ? '注册新账号' : '密码登录';
        zq_loginSub.textContent = zq_isReg ? '使用手机号注册作业帮账号' : '请输入密码直接登录';
        zq_submitBtn.textContent = zq_isReg ? '注册并登录' : '登录';
        zq_pwd.placeholder = zq_isReg ? '请设置密码（至少 6 位）' : '请输入密码';
        zq_pwd.setAttribute('autocomplete', zq_isReg ? 'new-password' : 'current-password');
        zq_loginTabs.querySelectorAll('.zq_login-tab').forEach(function (zq_btn) {
            zq_btn.classList.toggle('zq_login-tab--on', zq_btn.getAttribute('data-zq-mode') === zq_mode);
        });
    }
    zq_loginTabs.addEventListener('click', function (e) {
        var zq_btn = e.target.closest('[data-zq-mode]');
        if (zq_btn) zq_setMode(zq_btn.getAttribute('data-zq-mode'));
    });

    /* 关闭按钮：有历史记录则返回，否则回"我的"页 */
    var zq_close = document.getElementById('zq_loginClose');
    zq_close.addEventListener('click', function () {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = '24002120504张乾5.html';
        }
    });

    /* 输入框聚焦态 */
    function zq_bindFocus(zq_field, zq_input) {
        if (!zq_field || !zq_input) return;
        zq_input.addEventListener('focus', function () {
            zq_field.classList.add('zq_login-field--focus');
        });
        zq_input.addEventListener('blur', function () {
            zq_field.classList.remove('zq_login-field--focus');
        });
    }
    zq_bindFocus(zq_phoneField, zq_phone);
    zq_bindFocus(zq_pwdField, zq_pwd);

    /* 手机号只允许数字 */
    zq_phone.addEventListener('input', function () {
        zq_phone.value = zq_phone.value.replace(/\D/g, '').slice(0, 11);
    });

    /* 密码显隐 */
    zq_eye.addEventListener('click', function () {
        var zq_show = zq_pwd.type === 'password';
        zq_pwd.type = zq_show ? 'text' : 'password';
        if (zq_show) {
            zq_eyeOpen.removeAttribute('hidden');
            zq_eyeClosed.setAttribute('hidden', '');
        } else {
            zq_eyeOpen.setAttribute('hidden', '');
            zq_eyeClosed.removeAttribute('hidden');
        }
        zq_eye.setAttribute('aria-label', zq_show ? '隐藏密码' : '显示密码');
    });

    /* 协议勾选 */
    function zq_toggleAgree() {
        zq_isAgree = !zq_isAgree;
        zq_agreeBox.classList.toggle('zq_login-radio--on', zq_isAgree);
        zq_agree.setAttribute('aria-checked', zq_isAgree ? 'true' : 'false');
    }
    zq_agree.addEventListener('click', zq_toggleAgree);
    zq_agree.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            zq_toggleAgree();
        }
    });

    /* 调后端接口：登录 / 注册 */
    function zq_callAuth(zq_url, zq_payload) {
        if (window.location.protocol === 'file:') {
            return Promise.reject(new Error('请通过本地服务器访问页面（如 python -m http.server 或后端 http://localhost:8504），file:// 协议无法调用登录接口'));
        }
        return fetch(ZQ_API_BASE + zq_url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(zq_payload)
        }).then(function (zq_res) {
            return zq_res.json();
        });
    }

    /* 提交：登录或注册 */
    zq_form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (zq_submitting) return;

        var zq_phoneVal = zq_phone.value.trim();
        var zq_pwdVal = zq_pwd.value;

        if (!/^1\d{10}$/.test(zq_phoneVal)) {
            zq_toast('请输入正确的 11 位手机号码');
            zq_phone.focus();
            return;
        }
        if (zq_pwdVal.length < 6) {
            zq_toast('请输入不少于 6 位的密码');
            zq_pwd.focus();
            return;
        }
        if (!zq_isAgree) {
            zq_toast('请先阅读并同意用户服务协议');
            return;
        }

        var zq_url = zq_mode === 'register' ? '/api/user/register' : '/api/user/login';
        var zq_payload = { zqPhone: zq_phoneVal, zqPassword: zq_pwdVal };

        zq_submitting = true;
        zq_submitBtn.disabled = true;
        zq_submitBtn.textContent = zq_mode === 'register' ? '注册中…' : '登录中…';

        zq_callAuth(zq_url, zq_payload).then(function (zq_resp) {
            console.log('[zq_login] 接口返回：', zq_resp);
            if (!zq_resp || zq_resp.code !== 0) {
                zq_toast((zq_resp && zq_resp.msg) || '操作失败，请稍后重试');
                return;
            }
            // 保存 token + 用户信息
            try {
                localStorage.setItem('zq_user_token', zq_resp.data.zqToken);
                localStorage.setItem('zq_user_info', JSON.stringify(zq_resp.data.zqUser));
                localStorage.removeItem('zq_login_user'); // 清理旧版字段
            } catch (zq_err) {
                console.error('[zq_login] 本地存储失败', zq_err);
            }
            zq_toast((zq_mode === 'register' ? '注册成功，正在进入…' : '登录成功，正在进入…'));
            setTimeout(function () {
                window.location.href = '24002120504张乾5.html';
            }, 800);
        }).catch(function (zq_err) {
            console.error('[zq_login] 请求失败：', zq_err);
            zq_toast(zq_err.message || '网络异常，请检查后端服务');
        }).finally(function () {
            zq_submitting = false;
            zq_submitBtn.disabled = false;
            zq_submitBtn.textContent = zq_mode === 'register' ? '注册并登录' : '登录';
        });
    });

    /* 忘记密码 */
    document.getElementById('zq_forgot').addEventListener('click', function () {
        zq_toast('请联系管理员在后台重置密码');
    });

    /* 更多登录方式展开 / 收起 */
    zq_moreBtn.addEventListener('click', function () {
        var zq_collapsed = zq_ways.classList.toggle('zq_login-ways--off');
        zq_moreBtn.classList.toggle('zq_login-moreBtn--up', !zq_collapsed);
        zq_moreBtn.setAttribute('aria-expanded', zq_collapsed ? 'false' : 'true');
    });

    /* 第三方登录占位提示 */
    zq_ways.addEventListener('click', function (e) {
        var zq_way = e.target.closest('[data-zq-way]');
        if (!zq_way) return;
        zq_toast(zq_way.getAttribute('data-zq-way') + '功能开发中');
    });
})();

/* ---------- 页面 5：我的（登录态回显 + 真实用户数据） ---------- */
(function () {
    'use strict';

    var zq_meApp = document.querySelector('.zq_app--me');
    if (!zq_meApp) return;

    var zq_token = null;
    var zq_user = null;
    try {
        zq_token = localStorage.getItem('zq_user_token');
        var zq_raw = localStorage.getItem('zq_user_info');
        if (zq_raw) zq_user = JSON.parse(zq_raw);
    } catch (e) {
        console.error('[zq_me] 读取登录状态失败', e);
    }

    // 未登录：保持默认"HI，欢迎来作业帮 / 登录/注册"
    if (!zq_token || !zq_user) return;

    // 已登录：切换显示
    var zq_userBox = document.getElementById('zq_meUser');
    if (zq_userBox) zq_userBox.classList.add('zq_me-user--on');

    // 昵称（或脱敏手机号）
    var zq_phoneEl = document.getElementById('zq_mePhone');
    if (zq_phoneEl) {
        if (zq_user.zqNickname) {
            zq_phoneEl.textContent = zq_user.zqNickname;
        } else if (zq_user.zqPhone && zq_user.zqPhone.length >= 7) {
            zq_phoneEl.textContent = zq_user.zqPhone.slice(0, 3) + '****' + zq_user.zqPhone.slice(-4);
        }
    }

    // 学校 / 城市 / 年级
    var zq_schoolEl = document.querySelector('.zq_me-school');
    if (zq_schoolEl && zq_user.zqSchool) {
        var zq_capIcon = zq_schoolEl.querySelector('[data-zq-icon="cap"]');
        zq_schoolEl.innerHTML = '';
        if (zq_capIcon) zq_schoolEl.appendChild(zq_capIcon);
        zq_schoolEl.appendChild(document.createTextNode(zq_user.zqSchool));
    }
    var zq_meta = document.querySelector('.zq_me-meta');
    if (zq_meta) {
        // 替换城市、年级
        var zq_spans = zq_meta.querySelectorAll('span:not(.zq_me-ach):not(.zq_me-school)');
        if (zq_spans[0] && zq_user.zqCity) zq_spans[0].textContent = zq_user.zqCity;
        if (zq_spans[1] && zq_user.zqGrade) zq_spans[1].textContent = zq_user.zqGrade;
    }

    var zq_growth = document.querySelector('.zq_me-growthText');
    if (zq_growth) zq_growth.textContent = '成长中心';

    console.log('[zq_me] 已登录，用户：', zq_user);

    // 异步从后端刷新一次最新资料（token 失效则清空登录态）
    if (window.location.protocol !== 'file:') {
        fetch('http://localhost:8504/api/user/profile', {
            headers: { Authorization: 'Bearer ' + zq_token }
        }).then(function (r) { return r.json(); }).then(function (zqResp) {
            if (zqResp.code === 0 && zqResp.data) {
                try { localStorage.setItem('zq_user_info', JSON.stringify(zqResp.data)); } catch (e) {}
                console.log('[zq_me] 用户信息已从后端刷新');
            } else if (zqResp.code === 401) {
                localStorage.removeItem('zq_user_token');
                localStorage.removeItem('zq_user_info');
                console.warn('[zq_me] token 失效，已清空登录态');
            }
        }).catch(function (e) { console.warn('[zq_me] 后端资料刷新失败（离线容错）', e.message); });
    }
})();

/* ---------- 页面 5：设置面板（内嵌，不新建页面） ---------- */
(function () {
    'use strict';
    var zq_panel = document.getElementById('zq_settings');
    if (!zq_panel) return;

    var zq_entry = document.getElementById('zq_settingsEntry');
    var zq_back = document.getElementById('zq_settingsBack');
    var zq_logout = document.getElementById('zq_settingsLogout');

    function zq_open() {
        zq_panel.classList.add('zq_settings--on');
        zq_panel.setAttribute('aria-hidden', 'false');
        document.body.classList.add('zq_settings-lock');
    }
    function zq_close() {
        zq_panel.classList.remove('zq_settings--on');
        zq_panel.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('zq_settings-lock');
    }

    if (zq_entry) {
        zq_entry.addEventListener('click', function (e) {
            e.preventDefault();
            zq_open();
        });
    }
    if (zq_back) zq_back.addEventListener('click', zq_close);

    // 其他设置项暂为占位，点击给提示
    zq_panel.addEventListener('click', function (e) {
        if (e.target.closest('.zq_settings-row')) {
            zq_toast('功能开发中');
        }
    });

    // 退出该账号：清空本地登录态，跳回登录页
    if (zq_logout) {
        zq_logout.addEventListener('click', function () {
            try {
                localStorage.removeItem('zq_user_token');
                localStorage.removeItem('zq_user_info');
                localStorage.removeItem('zq_login_user');
            } catch (err) {}
            console.log('[zq_settings] 已退出登录，返回登录页');
            zq_toast('已退出登录');
            setTimeout(function () {
                window.location.href = '24002120504张乾6.html';
            }, 450);
        });
    }

    // 轻量 toast（本面板自用，避免依赖其他页作用域）
    var zq_toastTimer = null;
    function zq_toast(zq_msg) {
        var zq_el = document.getElementById('zq_settingsToast');
        if (!zq_el) {
            zq_el = document.createElement('div');
            zq_el.id = 'zq_settingsToast';
            zq_el.className = 'zq_settings-toast';
            zq_el.setAttribute('role', 'status');
            document.body.appendChild(zq_el);
        }
        zq_el.textContent = zq_msg;
        zq_el.classList.add('zq_settings-toast--on');
        if (zq_toastTimer) clearTimeout(zq_toastTimer);
        zq_toastTimer = setTimeout(function () {
            zq_el.classList.remove('zq_settings-toast--on');
        }, 1600);
    }
})();

/* ---------- 页面 7：听学（排行榜切换 / 筛选 / 收藏） ---------- */
(function () {
    'use strict';

    var zq_listenApp = document.querySelector('.zq_app--listen');
    if (!zq_listenApp) return;

    // 学科排行 / 素养排行 选项卡切换
    var zq_rankTabs = document.querySelectorAll('[data-zq-listen-tab]');
    var zq_rankPanels = document.querySelectorAll('[data-zq-listen-panel]');
    for (var zq_r = 0; zq_r < zq_rankTabs.length; zq_r++) {
        zq_rankTabs[zq_r].addEventListener('click', function () {
            var zq_key = this.getAttribute('data-zq-listen-tab');
            for (var zq_m = 0; zq_m < zq_rankTabs.length; zq_m++) {
                zq_rankTabs[zq_m].classList.toggle('zq_listen-rank-tab--on', zq_rankTabs[zq_m] === this);
            }
            for (var zq_n = 0; zq_n < zq_rankPanels.length; zq_n++) {
                zq_rankPanels[zq_n].classList.toggle(
                    'zq_listen-ranks--hide',
                    zq_rankPanels[zq_n].getAttribute('data-zq-listen-panel') !== zq_key
                );
            }
        });
    }

    // 大家都在听 分类筛选
    var zq_chipBox = document.querySelector('[data-zq-listen-chips]');
    if (zq_chipBox) {
        zq_chipBox.addEventListener('click', function (e) {
            var zq_chip = e.target.closest('.zq_listen-chip');
            if (!zq_chip) return;
            var zq_all = zq_chipBox.querySelectorAll('.zq_listen-chip');
            for (var zq_p = 0; zq_p < zq_all.length; zq_p++) {
                zq_all[zq_p].classList.remove('zq_listen-chip--on');
            }
            zq_chip.classList.add('zq_listen-chip--on');
            console.log('[zq_listen] 切换筛选：' + zq_chip.textContent);
        });
    }

    // 必背知识 收藏
    var zq_fav = document.querySelector('[data-zq-listen-fav]');
    if (zq_fav) {
        zq_fav.addEventListener('click', function () {
            var zq_on = zq_fav.classList.toggle('zq_listen-fav--on');
            zq_fav.textContent = zq_on ? '已收藏' : '收藏';
            console.log('[zq_listen] 收藏状态：' + (zq_on ? '已收藏' : '未收藏'));
        });
    }
})();

/* ---------- 页面 3/7/8：VIP、听学、志愿头部登录态回显 ---------- */
(function () {
    'use strict';

    var zq_vipName = document.getElementById('zqVipName');
    var zq_wishName = document.getElementById('zqWishPhone');
    var zq_payName = document.getElementById('zqListenPayName');
    if (!zq_vipName && !zq_wishName && !zq_payName) return;

    var zq_token = null;
    var zq_user = null;
    try {
        zq_token = localStorage.getItem('zq_user_token');
        var zq_raw = localStorage.getItem('zq_user_info');
        if (zq_raw) zq_user = JSON.parse(zq_raw);
    } catch (e) {
        console.error('[zq_member] 读取登录状态失败', e);
    }

    // 未登录：保持“注册登录”初始文案
    if (!zq_token || !zq_user || !zq_user.zqPhone) return;

    var zq_phone = String(zq_user.zqPhone);
    var zq_show = zq_phone.length >= 7
        ? zq_phone.slice(0, 3) + '****' + zq_phone.slice(-4)
        : zq_phone;

    // VIP 页
    if (zq_vipName) {
        zq_vipName.textContent = zq_show;
        zq_vipName.removeAttribute('href');
        var zq_vipLv = document.getElementById('zqVipLv');
        if (zq_vipLv) zq_vipLv.removeAttribute('hidden');
        var zq_vipDesc = document.getElementById('zqVipDesc');
        if (zq_vipDesc) zq_vipDesc.textContent = 'VIP会员免费学习所有内容';
    }

    // 志愿页
    if (zq_wishName) {
        zq_wishName.textContent = zq_show;
        zq_wishName.removeAttribute('href');
        var zq_wishDesc = document.getElementById('zqWishDesc');
        if (zq_wishDesc) zq_wishDesc.textContent = '开通会员免费学习所有内容';
    }

    // 听学页底部开通条
    if (zq_payName) {
        zq_payName.textContent = zq_show;
        zq_payName.removeAttribute('hidden');
    }

    console.log('[zq_member] 已登录，会员头部显示：' + zq_show);
})();

/* ---------- 页面 9：在线客服（历史记录与对答全部走后端） ---------- */
(function () {
    'use strict';

    var zq_chatApp = document.querySelector('.zq_app--chat');
    if (!zq_chatApp) return;

    var ZQ_CHAT_API = 'http://localhost:8504/api/chat/messages';
    var zq_scroll = document.getElementById('zq_chatScroll');
    var zq_log = document.getElementById('zq_chatLog');
    var zq_form = document.getElementById('zq_chatForm');
    var zq_input = document.getElementById('zq_chatInput');

    var zq_token = null;
    var zq_user = null;
    try {
        zq_token = localStorage.getItem('zq_user_token');
        var zq_raw = localStorage.getItem('zq_user_info');
        if (zq_raw) zq_user = JSON.parse(zq_raw);
    } catch (e) {
        console.error('[zq_chat] 读取登录状态失败', e);
    }

    // 登录用户按账号维度归档，游客按浏览器会话标识归档
    var zq_session;
    if (zq_token && zq_user && zq_user.zqId) {
        zq_session = 'u' + zq_user.zqId;
    } else {
        zq_session = localStorage.getItem('zq_chat_session');
        if (!zq_session) {
            zq_session = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
            localStorage.setItem('zq_chat_session', zq_session);
        }
    }

    function zq_headers() {
        var zq_h = { 'Content-Type': 'application/json' };
        if (zq_token) {
            zq_h.Authorization = 'Bearer ' + zq_token;
        }
        return zq_h;
    }

    function zq_fmtTime(zq_value) {
        var zq_date = zq_value ? new Date(zq_value) : new Date();
        if (isNaN(zq_date.getTime())) {
            zq_date = new Date();
        }
        var zq_pad = function (zq_n) {
            return zq_n < 10 ? '0' + zq_n : '' + zq_n;
        };
        return zq_pad(zq_date.getHours()) + ':' + zq_pad(zq_date.getMinutes()) + ':' + zq_pad(zq_date.getSeconds());
    }

    function zq_scrollBottom() {
        zq_scroll.scrollTop = zq_scroll.scrollHeight;
    }

    // 渲染一条消息：bot 带头像与时间，user 右对齐
    function zq_addMessage(zq_role, zq_content, zq_time) {
        var zq_item = document.createElement('div');
        zq_item.className = 'zq_chat-item';

        if (zq_role === 'bot') {
            var zq_meta = document.createElement('p');
            zq_meta.className = 'zq_chat-meta';
            zq_meta.textContent = '智能机器人 ' + zq_fmtTime(zq_time);

            var zq_line = document.createElement('div');
            zq_line.className = 'zq_chat-line';

            var zq_avatar = document.createElement('span');
            zq_avatar.className = 'zq_chat-avatar';
            if (window.zq_svgIcon) {
                zq_avatar.innerHTML = window.zq_svgIcon('pandaBot');
            }

            var zq_bubble = document.createElement('div');
            zq_bubble.className = 'zq_chat-bubble';
            zq_bubble.textContent = zq_content;

            zq_line.appendChild(zq_avatar);
            zq_line.appendChild(zq_bubble);
            zq_item.appendChild(zq_meta);
            zq_item.appendChild(zq_line);
        } else {
            var zq_uLine = document.createElement('div');
            zq_uLine.className = 'zq_chat-line zq_chat-line--user';
            var zq_uBubble = document.createElement('div');
            zq_uBubble.className = 'zq_chat-bubble';
            zq_uBubble.textContent = zq_content;
            zq_uLine.appendChild(zq_uBubble);
            zq_item.appendChild(zq_uLine);
        }

        zq_log.appendChild(zq_item);
        zq_scrollBottom();
    }

    // 拉取该会话的后端历史记录
    function zq_loadHistory() {
        fetch(ZQ_CHAT_API + '?zqSession=' + encodeURIComponent(zq_session), { headers: zq_headers() })
            .then(function (zq_res) { return zq_res.json(); })
            .then(function (zq_data) {
                console.log('[zq_chat] 历史记录', zq_data);
                if (zq_data.code !== 0 || !zq_data.data) return;
                var zq_list = zq_data.data.zqList || [];
                for (var zq_i = 0; zq_i < zq_list.length; zq_i++) {
                    zq_addMessage(zq_list[zq_i].zqRole, zq_list[zq_i].zqContent, zq_list[zq_i].zqCreatedAt);
                }
                zq_scrollBottom();
            })
            .catch(function (zq_err) {
                console.error('[zq_chat] 获取历史记录失败', zq_err);
            });
    }

    // 发送消息：后端落库后返回用户消息与客服回复
    function zq_send(zq_content) {
        var zq_text = String(zq_content || '').trim();
        if (!zq_text) return;
        zq_input.value = '';

        fetch(ZQ_CHAT_API, {
            method: 'POST',
            headers: zq_headers(),
            body: JSON.stringify({ zqSession: zq_session, zqContent: zq_text })
        })
            .then(function (zq_res) { return zq_res.json(); })
            .then(function (zq_data) {
                console.log('[zq_chat] 发送结果', zq_data);
                if (zq_data.code !== 0 || !zq_data.data) {
                    console.error('[zq_chat] 发送失败：' + zq_data.msg);
                    return;
                }
                zq_addMessage('user', zq_data.data.zqUserMessage.zqContent, zq_data.data.zqUserMessage.zqCreatedAt);
                zq_addMessage('bot', zq_data.data.zqBotMessage.zqContent, zq_data.data.zqBotMessage.zqCreatedAt);
            })
            .catch(function (zq_err) {
                console.error('[zq_chat] 发送失败', zq_err);
            });
    }

    zq_form.addEventListener('submit', function (e) {
        e.preventDefault();
        zq_send(zq_input.value);
    });

    // 常见问题、热门问题、快捷提问：点击直接发送
    document.addEventListener('click', function (e) {
        var zq_target = e.target.closest('[data-zq-chat-q]');
        if (!zq_target) return;
        zq_send(zq_target.getAttribute('data-zq-chat-q'));
    });

    zq_loadHistory();
    zq_scrollBottom();
})();
