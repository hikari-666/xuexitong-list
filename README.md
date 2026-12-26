# 学习通学习仪表盘

[![版本](https://img.shields.io/badge/版本-2.6.2-blue?style=flat-square)](CHANGELOG.md) [![许可证](https://img.shields.io/badge/协议-AGPL--3.0--or--later-green?style=flat-square)](LICENSE)

在超星学习通网页版集中查看待办、作业、考试和课程进度。v2.6.1 将工作台、学习通顶栏和左侧导航统一为冰蓝液态玻璃外观；原有搜索、筛选、跳转和同步方式不变。v2.6.2 修复打开个人空间时先后闪过原生内容、作业列表，以及从设置返回工作台时闪过整页占位的问题。

[安装本仓库脚本](https://raw.githubusercontent.com/hikari-666/xuexitong-list/main/chaoxing-list.user.js) · [查看更新记录](CHANGELOG.md)

本仓库由 [hikari-666](https://github.com/hikari-666) 维护玻璃界面，基于 [Coren 的优化版](https://github.com/Cooanyh/chaoxing-list)，原作是[甜檸Cirtron（lcandy2）的 chaoxing-assignment](https://github.com/lcandy2/user.js/tree/main/websites/chaoxing.com/chaoxing-assignment)。

## 核心功能

- **冰蓝液态玻璃工作台**：浅色模式使用冰蓝和淡紫渐变，深色模式保留清晰的导航和边缘高光。顶栏、左侧导航、任务区与课程进度沿用同一套配色。
- **全页面深浅色模式**：支持浅色、深色与跟随系统，自动同步适配学习通外层主框架（`i.chaoxing.com` / `i.mooc.chaoxing.com` 顶栏与侧边栏），切换时提供以主题按钮为圆心的实时内容圆形扩散动画。
- **`Ctrl+K` 全局搜索与分类筛选**：支持跨待办、作业、考试、课程任务与课程进度的分组检索；课程任务提供固定类别列与动态二级分类胶囊标签，默认聚焦未完成任务（可在设置中调整）。
- **免拦截直达与考试整卷预览**：支持作业直接解析并打开做题/查看页；支持讨论、分组、问卷等活动免浏览器二次弹窗拦截直达；进入考试作答页自动触发「整卷预览」。
- **低风控同步与缓存体系**：短时缓存（5 分钟）与定时同步默认开启，支持「轻量刷新」快速同步作业与考试，课程活动采用两阶段并发限速抓取并内置 429/验证码自适应退避与熔断保护。
- **课程管理与配置备份**：支持课程忽略弹窗 `Shift` 区间连选、0 任务点课程一次提醒一键隐藏、JSON 配置导出/导入。
- **聚光灯新手引导与帮助中心**：首次进入自动以模拟数据展示 6 步高亮新手引导，设置页内提供「帮助与指南」（支持重看引导与高频 Q&A）。

## 安装与更新

1. 安装脚本管理器，如 [Tampermonkey](https://www.tampermonkey.net/) 或 [ScriptCat](https://scriptcat.org/)。
2. 首次安装请打开[学习通学习仪表盘（本仓库）](https://raw.githubusercontent.com/hikari-666/xuexitong-list/main/chaoxing-list.user.js)，在管理器中确认安装。
3. 登录[学习通网页版](https://i.chaoxing.com/)并刷新。后续可在脚本管理器中检查更新。

**已安装本仓库 v2.6.1：** 在脚本管理器中检查更新，确认版本为 `2.6.2` 后刷新学习通，无需另装一份。

**从上游旧版迁移：** 本仓库从「学习通作业/考试/任务列表（优化版）」改名为「学习通学习仪表盘」。直接点安装可能会多出一份脚本。要沿用本机设置，先在旧仪表盘的设置中导出配置，再在脚本管理器中打开**原脚本的编辑器**，打开[本版源码页](https://github.com/hikari-666/xuexitong-list/blob/main/chaoxing-list.user.js)，用「Copy raw file」复制完整源码，覆盖编辑器中的旧内容并保存；刷新后核对原设置。若列表中已有新旧两项，只启用新版，保留旧项，必要时导入刚才的配置。

## 使用与提示

脚本会在学习通页面左侧菜单自动添加并打开「学习仪表盘」。

- **快捷检索**：按下 `Ctrl+K`（macOS 为 `Cmd+K`）快速唤起全局搜索面板。
- **直达异常回退**：若直达解析失败，会自动回退打开课程对应列表页；若讨论/问卷提示新标签页被拦截，请点击地址栏右侧允许当前站点弹窗。
- **读取异常与重试**：课程任务出现「读取不完整」横幅时，点击「重试读取」即可手动补抓；课程列表读取失败时会保留已有缓存结果，不会误覆盖为空列表。

## 界面预览

**v2.6.1 冰蓝玻璃界面（模拟数据，不是真实账号截图）**

以下为 v2.6.1 的稳定界面预览；v2.6.2 修正启动和返回过程，沿用相同外观。图片由工作台组件与原生导航的匿名离线示例渲染；使用模拟学校、账号及课程信息。

| 浅色 | 深色 |
| :---: | :---: |
| ![冰蓝玻璃工作台与导航，浅色](docs/images/liquid-glass-light.png) | ![冰蓝玻璃工作台与导航，深色](docs/images/liquid-glass-dark.png) |

<details>
<summary>v2.6.0 历史界面（模拟数据，非本版外观）</summary>


| 浅色工作台 | 深色工作台（课程任务分类） |
| :---: | :---: |
| ![浅色工作台](docs/images/dashboard-light.png) | ![深色工作台](docs/images/dashboard-dark.png) |

| 双栏设置中心 |
| :---: |
| ![双栏设置中心](docs/images/settings-panel.png) |

</details>

## 验证说明

冰蓝玻璃外观已在 Edge 159 的匿名离线样例中检查浅色、深色及 390 / 1440 CSS 像素宽度。2.6.1 发布稿通过 JavaScript 语法检查、脚本与更新元数据一致性检查，并确认除名称、版本和发布信息外与已验收界面版的代码一致。v2.6.2 的首屏和返回过程使用实际 Edge 的离线模拟页面验证：两组旧版对照及九组新版场景均通过。未在真实账号替换安装实测。此修复将界面准备时机提前至 `document-start`，不增加授权项，不更改课程、任务和考试数据的读取或同步逻辑。

## 更新记录与历史归档

- 本仓库当前版本为 **v2.6.2**，完整版本变更记录见 [CHANGELOG.md](CHANGELOG.md)。
- 如需回退旧版本（如 `v2.5.1`、`v2.3.0`），可在 [archive/](archive/README.md) 目录获取对应完整快照。

## 问题反馈

本仓库当前未开放 Issues。排查问题时请记录脚本版本、浏览器与管理器类型、控制台报错或提示内容。分享截图或响应数据前，请移除账号、Cookie、密码以及课程链接中的 `enc` 等敏感信息。

## 许可证与致谢

本脚本采用 [GNU AGPL v3 或更高版本](LICENSE)（`AGPL-3.0-or-later`）。内嵌的 [Vuetify 3.6.6](https://github.com/vuetifyjs/vuetify/tree/v3.6.6) 样式表使用 MIT 许可证；脚本中保留了该依赖的完整版权和许可声明。

* **原作者**：[甜檸Cirtron (lcandy2)](https://github.com/lcandy2)
* **原项目地址**：[chaoxing-assignment](https://github.com/lcandy2/user.js/tree/main/websites/chaoxing.com/chaoxing-assignment)
* **原作者脚本地址**：[脚本猫地址](https://scriptcat.org/zh-CN/script-show-page/1845)
* **上游优化版**：[Coren (Cooanyh)](https://github.com/Cooanyh/chaoxing-list)
* **本仓库的玻璃界面与发布维护**：[hikari-666](https://github.com/hikari-666)

如果你觉得本脚本有用，请优先支持原作者的项目。
