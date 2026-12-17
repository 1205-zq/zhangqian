/*
 * 姓名：张乾 | 学号：24002120504
 * 时间：2026-12-11 | 大模型：DeepSeek-V4.1-Flash
 * 说明：连接作业帮后端（http://localhost:8504）的公共数据层。
 *       页面引入本文件后，会自动把「试卷下载 / 周边商品 / 教材答案 / 资料库」
 *       等区块替换为后端 zq_gallery 的真实数据；接口不可用时保留原有静态内容。
 */
(function () {
  var ZQ_API_BASE = 'http://localhost:8504';

  // HTML 转义，避免数据中的特殊字符破坏结构
  function zqEsc(zqText) {
    return String(zqText == null ? '' : zqText)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 复用页面上已经渲染好的图标 SVG（zq_app.js 已在脚本加载时填充）
  function zqIconHtml(zqName, zqFallback) {
    var zqNode = document.querySelector('[data-zq-icon="' + zqName + '"]');
    return zqNode && zqNode.innerHTML ? zqNode.innerHTML : zqFallback;
  }

  function zqByCategory(zqList, zqCategory) {
    return zqList.filter(function (zqItem) {
      return zqItem.zqCategory === zqCategory;
    });
  }

  function zqPrice(zqDescription) {
    var zqMatch = /¥\s*(\d+)/.exec(zqDescription || '');
    return zqMatch ? zqMatch[1] : '--';
  }

  // 把数据库里的图片地址转成可访问的完整 URL：
  //   - 空 / 无 → 返回空字符串
  //   - /uploads/xxx → 拼上后端域名
  //   - http(s)://  → 原样返回
  function zqResolveImgUrl(zqUrl) {
    if (!zqUrl) return '';
    zqUrl = String(zqUrl).trim();
    if (!zqUrl) return '';
    if (/^https?:\/\//i.test(zqUrl)) return zqUrl;
    if (zqUrl.charAt(0) === '/') return ZQ_API_BASE + zqUrl;
    return ZQ_API_BASE + '/' + zqUrl;
  }

  function zqYear(zqTime) {
    return zqTime ? String(zqTime).slice(0, 4) : '2026';
  }

  function zqGrade(zqTitle) {
    var zqMatch = /([一二三四五六]年级)[（(]([上下])[）)]/.exec(zqTitle || '');
    return zqMatch ? zqMatch[1] + '(' + zqMatch[2] + ')' : '期末模拟';
  }

  function zqPicClass(zqName) {
    if (/扫描/.test(zqName)) return 'scan';
    if (/AI|平板|学习机/.test(zqName)) return 'ai';
    if (/墨水屏/.test(zqName)) return 'ink';
    if (/词典/.test(zqName)) return 'pen';
    if (/打印|错题/.test(zqName)) return 'print';
    if (/单词/.test(zqName)) return 'word';
    return 'scan';
  }

  // VIP 页：试卷下载
  function zqRenderPapers(zqList) {
    var zqBox = document.querySelector('[data-zq-vip-papers]');
    if (!zqBox) return;
    var zqItems = zqByCategory(zqList, '试卷下载');
    if (!zqItems.length) return;
    var zqChevron = zqIconHtml('chevronR', '›');
    zqBox.innerHTML = zqItems.map(function (zqItem) {
      return '<a class="zq_vip-paper" href="24002120504张乾2.html">' +
        '<div class="zq_vip-paper-main">' +
        '<p class="zq_vip-paper-meta">' + zqYear(zqItem.zqCreateTime) + '年 · ' + zqEsc(zqGrade(zqItem.zqTitle)) + '</p>' +
        '<p class="zq_vip-paper-name">' + zqEsc(zqItem.zqTitle) + '</p>' +
        '</div><span data-zq-icon="chevronR">' + zqChevron + '</span></a>';
    }).join('');
  }

  // VIP 页：周边福利商品
  function zqRenderGoods(zqList) {
    var zqBox = document.querySelector('[data-zq-vip-goods]');
    if (!zqBox) return;
    var zqItems = zqByCategory(zqList, '周边商品');
    if (!zqItems.length) return;
    zqBox.innerHTML = zqItems.map(function (zqItem) {
      var zqImgUrl = zqResolveImgUrl(zqItem.zqImgUrl);
      // 有图片地址就显示真图，没有就回退到原来的渐变色块 + 标题文字
      var zqPicInner = zqImgUrl
        ? '<img class="zq_vip-good-img" src="' + zqEsc(zqImgUrl) + '" alt="' + zqEsc(zqItem.zqTitle) + '" loading="lazy">'
        : zqEsc(zqItem.zqTitle);
      var zqPicCls = 'zq_vip-good-pic' + (zqImgUrl ? ' zq_vip-good-pic--has-img' : ' zq_vip-good-pic--' + zqPicClass(zqItem.zqTitle));
      return '<a class="zq_vip-good" href="#">' +
        '<span class="' + zqPicCls + '">' + zqPicInner + '</span>' +
        '<p class="zq_vip-good-name">' + zqEsc(zqItem.zqTitle) + '</p>' +
        '<p class="zq_vip-good-price">¥ ' + zqEsc(zqPrice(zqItem.zqDescription)) + '</p></a>';
    }).join('');
  }

  // 推荐页：整本教材答案
  function zqRenderBooks(zqList) {
    var zqBox = document.querySelector('[data-zq-rec-books]');
    if (!zqBox) return;
    var zqItems = zqByCategory(zqList, '教材答案');
    if (!zqItems.length) return;
    zqBox.innerHTML = zqItems.map(function (zqItem, zqIndex) {
      var zqName = zqItem.zqTitle.replace(/[（(].*?[)）]/g, '').replace('教材答案', '').trim();
      var zqLine1 = zqName.slice(0, 6);
      var zqLine2 = zqName.slice(6, 12);
      var zqImgUrl = zqResolveImgUrl(zqItem.zqImgUrl);
      // 有封面图就用真图，没有就回退到原来的渐变封面 + 标题文字
      var zqCoverInner = zqImgUrl
        ? '<img class="zq_rec-book-img" src="' + zqEsc(zqImgUrl) + '" alt="' + zqEsc(zqItem.zqTitle) + '" loading="lazy">'
        : zqEsc(zqLine1) + (zqLine2 ? '<br>' + zqEsc(zqLine2) : '');
      var zqCoverCls = 'zq_rec-book-cover' + (zqImgUrl ? ' zq_rec-book-cover--has-img' : ' zq_rec-book-cover--' + ((zqIndex % 8) + 1));
      return '<a class="zq_rec-book" href="24002120504张乾2.html">' +
        '<span class="' + zqCoverCls + '">' + zqCoverInner + '</span>' +
        '<p class="zq_rec-book-name">' + zqEsc(zqItem.zqTitle) + '</p></a>';
    }).join('');
  }

  // 推荐页：大学生专属资料库（按三组关键字归类）
  function zqRenderDocs(zqList) {
    var zqDocIcon = zqIconHtml('doc', '');
    var zqGroups = {
      cet: function (zqName) { return /四六级|考研/.test(zqName); },
      party: function (zqName) { return /入党|思想汇报/.test(zqName); },
      job: function (zqName) { return /简历|求职|打卡/.test(zqName); }
    };
    var zqItems = zqByCategory(zqList, '资料库');
    Object.keys(zqGroups).forEach(function (zqKey) {
      var zqBox = document.querySelector('[data-zq-rec-docs="' + zqKey + '"]');
      if (!zqBox) return;
      var zqMatched = zqItems.filter(function (zqItem) {
        return zqGroups[zqKey](zqItem.zqTitle);
      });
      if (!zqMatched.length) return;
      zqBox.innerHTML = zqMatched.map(function (zqItem) {
        return '<a class="zq_rec-doc" href="24002120504张乾2.html">' +
          '<span class="zq_rec-doc-ico" data-zq-icon="doc">' + zqDocIcon + '</span>' +
          zqEsc(zqItem.zqTitle) + '</a>';
      }).join('');
    });
  }

  function zqLoad() {
    fetch(ZQ_API_BASE + '/api/gallery?zqPage=1&zqPageSize=100')
      .then(function (zqRes) { return zqRes.json(); })
      .then(function (zqJson) {
        if (!zqJson || zqJson.code !== 0 || !zqJson.data) {
          throw new Error(zqJson && zqJson.msg ? zqJson.msg : '接口返回异常');
        }
        var zqList = zqJson.data.zqList || [];
        console.log('已连接作业帮后端，图片内容共 ' + zqList.length + ' 条', zqList);
        zqRenderPapers(zqList);
        zqRenderGoods(zqList);
        zqRenderBooks(zqList);
        zqRenderDocs(zqList);
      })
      .catch(function (zqErr) {
        console.warn('后端接口连接失败，保留页面静态内容：' + zqErr.message);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zqLoad);
  } else {
    zqLoad();
  }
})();
