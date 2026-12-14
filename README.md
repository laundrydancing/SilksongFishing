# 丝之歌钓鱼图鉴 · 悲恸之海

《空洞骑士：丝之歌》的非官方中文钓鱼图鉴，收录 60 种水生虫，方便玩家规划钓鱼路线、查找缺漏。

## 功能

- 图鉴包含全部水生虫及其分布点位、获得概率，同时包含各个大地区的地图及水生虫分布，支持按地区、鱼饵和收竿难度筛选。
- 支持上传存档解析进度，同时可以手动标记，方便查漏补缺。
- 将图鉴和收集进度导出为 PNG 长图，方便分享。

## 存档与隐私

存档只在浏览器内读取，网站不会上传或修改原文件。确认导入会替换当前图鉴进度。进度保存在当前浏览器中，清除站点数据会丢失记录。

## 本地运行

运行 `node preview.cjs` 启动本地预览，运行 `node test.cjs` 执行测试。


## 资料与致谢

- 钓点、概率与玩法参考 [emptySet 的小黑盒攻略](https://www.xiaoheihe.cn/app/bbs/link/014c72f4a048)。
- 图鉴图片和地区地图来自 [Hollow Knight Wiki](https://hollowknight.wiki/w/Hollow_Knight_Wiki)。
- 存档解析逻辑来自 [omarbhl/sea-of-sorrow-fishing](https://github.com/omarbhl/sea-of-sorrow-fishing/tree/7601aedd7b277916cc88d0a6368fa9e673a04c5d)。

## 开源许可与版权声明

本项目的原创代码采用 [MIT 许可证](https://opensource.org/license/mit)。使用、修改或分发代码时，请在代码副本或其重要部分中保留版权声明和许可声明。

Copyright © 2026 SilksongFishing contributors

以下内容不在本项目的 MIT 授权范围内，相关权利归各自权利人所有。

- 《空洞骑士：丝之歌》的游戏名称、角色、商标及原作美术归 Team Cherry 所有。
- 第三方图片、地图和攻略按原作者的授权条件使用。
- [`save.js`](save.js) 中改编的存档解析代码遵循[上游项目的授权说明](https://github.com/omarbhl/sea-of-sorrow-fishing/blob/7601aedd7b277916cc88d0a6368fa9e673a04c5d/README.md#license)。[`assets/qrcode.js`](assets/qrcode.js) 保留 Kazuhiko Arase 的原始 MIT 许可声明。

## 使用声明

本项目由玩家独立制作，与 Team Cherry 无隶属关系。所有功能免费开放，赞赏完全自愿。

地图标记为估算位置，实际概率可能随垂钓次数和游戏版本变化。图鉴与存档解析结果仅供参考，请以游戏内记录为准。如发现数据错误或有版权疑问，请通过 GitHub Issues 联系维护者，并附上相关出处。
