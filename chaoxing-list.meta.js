// ==UserScript==
// @name         学习通学习仪表盘
// @namespace    https://github.com/Cooanyh
// @version      2.6.2
// @author       甜檸Cirtron (lcandy2); Modified by Coren
// @description  【优化版】支持作业、考试与课程任务快速查看；提供深浅色主题、KPI概览、全局搜索、作业直达答题页、考试自动整卷预览、轻量/定时同步与配置导入导出。
// @license      AGPL-3.0-or-later
// @copyright    lcandy2 All Rights Reserved
// @copyright    2025, Coren (Modified based on original work)
// @icon         https://www.google.com/s2/favicons?sz=64&domain=chaoxing.com
// @source       https://github.com/Cooanyh/chaoxing-list
// @homepageURL  https://github.com/hikari-666/xuexitong-list
// @supportURL   https://github.com/hikari-666/xuexitong-list
// @updateURL    https://raw.githubusercontent.com/hikari-666/xuexitong-list/main/chaoxing-list.meta.js
// @downloadURL  https://raw.githubusercontent.com/hikari-666/xuexitong-list/main/chaoxing-list.user.js
// 2026-12-25：个人空间首屏接管、样式时序及返回仪表盘闪屏修复（仅界面）。
// 此衍生版由 hikari-666 于 2026-12-25 更新：界面液态玻璃样式、脚本名称和本仓库更新渠道。
// @match        *://i.chaoxing.com/*
// @match        *://i.mooc.chaoxing.com/space/index*
// @match        *://i.mooc.chaoxing.com/settings*
// @match        *://mooc2-ans.chaoxing.com/*
// @match        *://mooc1-api.chaoxing.com/work/stu-work*
// @match        *://mooc1-api.chaoxing.com/exam-ans/exam/phone/examcode*
// @match        *://mooc1.chaoxing.com/exam-ans/exam/test/examcode/examlist*
// @match        *://mooc1.chaoxing.com/exam-ans/exam/test/reVersionTestStartNew*
// @match        *://mooc2-ans.chaoxing.com/exam-ans/exam/test/reVersionTestStartNew*
// @match        *://mooc1-api.chaoxing.com/exam-ans/exam/test/reVersionTestStartNew*
// @match        *://mobilelearn.chaoxing.com/widget/pcpick/stu/index*
// @require      https://cdn.jsdelivr.net/npm/vue@3.4.27/dist/vue.global.prod.js
// @require      data:application/javascript,%3Bwindow.Vue%3DVue%3B
// @require      https://cdn.jsdelivr.net/npm/vuetify@3.6.6/dist/vuetify.min.js
// @require      data:application/javascript,%3B
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      cdn.jsdelivr.net
// @connect      fonts.googlefonts.cn
// @connect      mooc1-api.chaoxing.com
// @connect      mobilelearn.chaoxing.com
// @connect      stat2-ans.chaoxing.com
// @connect      mooc2-ans.chaoxing.com
// @connect      mooc1.chaoxing.com
// @connect      i.chaoxing.com
// @connect      task.chaoxing.com
// @run-at       document-start
// ==/UserScript==
