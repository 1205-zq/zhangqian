/*
姓名：张乾  学号：24002120504
时间：2026-12-11 | 大模型：DeepSeek-V4.1-Flash
说明：资料详情页脚本，请求后端资料接口、渲染试卷页面并处理翻页、收藏、分享与下载交互
*/

(function () {
    'use strict';

    /* 后端接口地址：如已有后端在其他端口，只需修改这一处 */
    var zq_apiBase = 'http://localhost:8504/api';
    var zq_docId = new URLSearchParams(window.location.search).get('id') || '1';

    var zq_paper = document.querySelector('[data-zq-doc-paper]');
    var zq_badge = document.querySelector('[data-zq-doc-badge]');
    var zq_pagerNum = document.querySelector('[data-zq-doc-pager]');
    var zq_prevBtn = document.querySelector('[data-zq-doc-prev]');
    var zq_nextBtn = document.querySelector('[data-zq-doc-next]');
    var zq_starBtn = document.querySelector('[data-zq-doc-star]');
    var zq_toastEl = document.querySelector('[data-zq-doc-toast]');
    var zq_toastTimer = 0;
    var zq_pages = [];
    var zq_pageIndex = 0;
    var zq_document = null;

    /* 底部轻提示 */
    function zq_showToast(zq_text) {
        if (!zq_toastEl) return;
        zq_toastEl.textContent = zq_text;
        zq_toastEl.classList.add('zq_doc-toast--on');
        window.clearTimeout(zq_toastTimer);
        zq_toastTimer = window.setTimeout(function () {
            zq_toastEl.classList.remove('zq_doc-toast--on');
        }, 1800);
    }

    /* 加载中的骨架屏 */
    function zq_showSkeleton() {
        var zq_html = '<div class="zq_doc-sk zq_doc-sk--title"></div>';
        for (var zq_i = 0; zq_i < 14; zq_i++) {
            zq_html += '<div class="zq_doc-sk" style="width:' + (68 + (zq_i % 4) * 8) + '%"></div>';
        }
        zq_paper.innerHTML = zq_html;
        zq_badge.textContent = '加载中';
        zq_pagerNum.textContent = '-';
        zq_prevBtn.disabled = true;
        zq_nextBtn.disabled = true;
    }

    /* 渲染指定页 */
    function zq_renderPage(zq_index) {
        if (!zq_pages.length) return;
        if (zq_index < 0) zq_index = 0;
        if (zq_index > zq_pages.length - 1) zq_index = zq_pages.length - 1;
        zq_pageIndex = zq_index;
        zq_paper.innerHTML = zq_pages[zq_index].html;
        zq_paper.classList.remove('zq_doc-paper--in');
        void zq_paper.offsetWidth;
        zq_paper.classList.add('zq_doc-paper--in');
        zq_badge.textContent = (zq_index + 1) + '/' + zq_pages.length;
        zq_pagerNum.textContent = zq_index + 1;
        zq_prevBtn.disabled = zq_index === 0;
        zq_nextBtn.disabled = zq_index === zq_pages.length - 1;
        window.scrollTo(0, 0);
    }

    /* 接口失败时的提示与重试 */
    function zq_showError() {
        zq_paper.innerHTML = '<div class="zq_doc-error">资料加载失败<br>请先启动后端，并通过 http://localhost:8504 打开本页' +
            '<br><button type="button" class="zq_doc-retry" data-zq-doc-retry>重新加载</button></div>';
        zq_badge.textContent = '加载失败';
        zq_pagerNum.textContent = '-';
        zq_prevBtn.disabled = true;
        zq_nextBtn.disabled = true;
        var zq_retry = zq_paper.querySelector('[data-zq-doc-retry]');
        if (zq_retry) zq_retry.addEventListener('click', zq_loadDocument);
    }

    /* 接口成功后的统一处理 */
    function zq_handleDocument(zq_json) {
        console.log('[zq_document_detail]', zq_json);
        if (!zq_json || zq_json.code !== 0 || !zq_json.data || !zq_json.data.document) {
            zq_showError();
            throw new Error((zq_json && zq_json.msg) || '接口返回异常');
        }
        zq_document = zq_json.data.document;
        zq_pages = zq_document.pages || [];
        if (!zq_pages.length) throw new Error('资料没有页面内容');
        document.title = zq_document.title + ' - 资料详情';
        zq_renderPage(0);
    }

    /* 请求后端资料详情 */
    function zq_loadDocument() {
        zq_showSkeleton();

        /* file:// 打开时用 JSONP 绕过浏览器对本地文件的跨域限制 */
        if (window.location.protocol === 'file:') {
            var zq_cbName = 'zq_doc_jsonp_' + Date.now();
            var zq_script = document.createElement('script');
            window[zq_cbName] = function (zq_json) {
                try {
                    delete window[zq_cbName];
                } catch (zq_delErr) {
                    window[zq_cbName] = undefined;
                }
                if (zq_script.parentNode) zq_script.parentNode.removeChild(zq_script);
                try {
                    zq_handleDocument(zq_json);
                } catch (zq_err) {
                    console.error('[zq_document_detail_error]', zq_err);
                }
            };
            zq_script.src = zq_apiBase + '/zq_documents/' + encodeURIComponent(zq_docId) + '?callback=' + zq_cbName;
            zq_script.onerror = function () {
                console.error('[zq_document_detail_error] JSONP 请求失败');
                zq_showError();
            };
            document.body.appendChild(zq_script);
            return;
        }

        fetch(zq_apiBase + '/zq_documents/' + encodeURIComponent(zq_docId))
            .then(function (zq_res) {
                return zq_res.json();
            })
            .then(zq_handleDocument)
            .catch(function (zq_err) {
                console.error('[zq_document_detail_error]', zq_err);
                zq_showError();
            });
    }

    /* 返回上一页，没有历史时回到资料库 */
    var zq_backBtn = document.querySelector('[data-zq-doc-back]');
    if (zq_backBtn) {
        zq_backBtn.addEventListener('click', function () {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = '24002120504张乾2.html';
            }
        });
    }

    /* 上/下一页 */
    if (zq_prevBtn) {
        zq_prevBtn.addEventListener('click', function () {
            zq_renderPage(zq_pageIndex - 1);
        });
    }
    if (zq_nextBtn) {
        zq_nextBtn.addEventListener('click', function () {
            zq_renderPage(zq_pageIndex + 1);
        });
    }

    /* 键盘方向键翻页 */
    document.addEventListener('keydown', function (zq_e) {
        if (zq_e.key === 'ArrowUp') zq_renderPage(zq_pageIndex - 1);
        if (zq_e.key === 'ArrowDown') zq_renderPage(zq_pageIndex + 1);
    });

    /* 收藏切换 */
    if (zq_starBtn) {
        zq_starBtn.addEventListener('click', function () {
            var zq_on = zq_starBtn.classList.toggle('zq_doc-icon--on');
            zq_showToast(zq_on ? '已收藏到我的资料' : '已取消收藏');
        });
    }

    /* 分享 */
    var zq_shareBtn = document.querySelector('[data-zq-doc-share]');
    if (zq_shareBtn) {
        zq_shareBtn.addEventListener('click', function () {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(window.location.href).catch(function () { });
            }
            zq_showToast('分享链接已复制');
        });
    }

    /* 下载到手机 */
    var zq_downloadBtn = document.querySelector('[data-zq-doc-download]');
    if (zq_downloadBtn) {
        zq_downloadBtn.addEventListener('click', function () {
            var zq_name = zq_document ? zq_document.title : '该资料';
            zq_showToast('《' + zq_name + '》已加入下载队列');
        });
    }

    /* 反馈 */
    var zq_feedbackBtn = document.querySelector('[data-zq-doc-feedback]');
    if (zq_feedbackBtn) {
        zq_feedbackBtn.addEventListener('click', function () {
            zq_showToast('感谢反馈，我们会尽快处理');
        });
    }

    zq_loadDocument();
})();
