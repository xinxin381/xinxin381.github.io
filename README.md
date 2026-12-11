# 星辰之家 · COSMIC HOUSE

一个关于宇宙的五板块科普网站。纯静态 HTML / CSS / JavaScript，无需构建、无需联网字体，双击 `index.html` 即可浏览。

> **五个板块（除首页外）**：关于宇宙 · 深空探索 · 太空资讯 · 星球图鉴 · 星际留言
> **六个独立页面**：首页（站点入口，不计入板块）、关于宇宙、深空探索、太空资讯、星球图鉴、星际留言
> **另加**：资讯详情页（太空资讯的下级页面）

---

## 一、页面结构

| 文件 | 板块 | 主要内容 |
| --- | --- | --- |
| `index.html` | 首页 / 入口 | 全屏首屏（宇宙悬崖 + 星空 canvas + 数字滚动）、宇宙简介、太阳系八行星、「地球是人类的摇篮」引言带、四个探索理由、**深空探索入口（轨道动效 + 三个关键数字）**、页脚 |
| `about.html` | ① 关于宇宙 | 页面头图、章节导语、**宇宙尺度滑块（27 个数量级可拖拽）**、宇宙的起源（暗能量 / 暗物质 / 普通物质）、关键数字、人类仰望星空简史 8 节点、中国航天 |
| `exploration.html` | ② 深空探索 | 宇航员头图、「我们出发了」分栏（1968 地球升起）、**探测器坐标轴（对数刻度，地球 → 旅行者 1 号 167 AU）**、三张探测器卡、半个世纪任务年表、三台机器档案（旅行者 / 新视野 / 毅力号）、**望远镜口径对比（对数圆）**、卡尔·萨根引言、下一站四张未来卡 |
| `news.html` | ③ 太空资讯 | 精选头条、分类筛选（全部 / 航天任务 / 深空观测 / 宇宙探索）、8 篇资讯卡片、分页 |
| `planets.html` | ④ 星球图鉴 | 页面头图、八行星图鉴卡、**行星大小对比条（平方根缩放，入场逐个放大）**、行星之最 4 张、「太阳只有一个篮球那么大」距离比例尺 |
| `contact.html` | ⑤ 星际留言 | 留言表单（校验 + 成功反馈）、「找到我们」信息卡、三种联系渠道、5 条 FAQ 折叠 |
| `news-detail.html` | 详情 | 阅读进度、首字下沉正文、内嵌图、标签、上下篇、三张相关阅读 |

公共部分：固定顶栏（品牌 + 6 个导航 + 坐标 + 「观测日志」）、移动端全屏菜单、返回顶部、Toast、页脚订阅。

## 二、交互与特效

- **星空 canvas**：星点闪烁 + 随机**流星拖尾**；`prefers-reduced-motion` 下自动降级。
- **轨道动效**：首页深空入口三圈缓慢旋转的轨道与光点核心。
- **鼠标光晕**：跟随指针的径向金色光晕（仅精确指针设备）。
- **3D 倾斜**：图片框架与卡片随指针轻微倾斜，叠加高光。
- **视差**：首屏与深空页元素随滚动反向位移。
- **滚动进度**：顶部 1px 金色阅读进度线。
- **页面转场**：站内跳转时整页淡出再进入。
- **数字滚动 / reveal**：进入视口后计数、淡入上移，`--delay` 错峰。
- **轻交互**：资讯筛选与计数、表单校验、FAQ 手风琴、尺度滑块、行星大小入场放大、磁吸按钮。

## 三、设计说明

- **配色**：深空底色 `#05060d` / 面板 `#0b0e1b` / 正文 `#f2f3f7` / 次要 `#a2a9ba`，强调星尘金 `#e7c98f`，点缀冷蓝 `#6fd8ff`。
- **字体**：标题宋体（STZhongsong / Noto Serif SC）营造天文年鉴感；正文微软雅黑；数字与英文用 Bahnschrift 窄体，形成「观测数据」的技术感。
- **栅格**：1200px 容器、8pt 间距；首页 100vh，内页头图 520px，章节间距 112px。
- **极简处理**：大量 1px 描边与细分隔线，避免重色块；数据区只用数字、单位与一条细线。
- **图片处理**：行星抠背景成透明 PNG「浮」在光晕上；页面头图底部用遮罩渐隐，融入页面背景。

## 四、素材来源

照片来自 NASA / ESA / JPL-Caltech / STScI / JAXA 公开发布图库（多为 Public Domain），原始文件保存在 `images/raw/`。

| 用途 | 文件 | 来源 |
| --- | --- | --- |
| 首屏 / 头条 / 详情头图 | `hero.jpg` `news-carina.jpg` `news-detail-hero.jpg` | 韦布「宇宙悬崖」（船底座星云 NGC 3324），NASA / ESA / CSA / STScI |
| 资讯页头图 / 内嵌图 | `banner-news.jpg` `article-inline.jpg` | 哈勃「创生之柱」（鹰状星云 M16），NASA / ESA / Hubble Heritage Team |
| 关于页头图 | `banner-about.jpg` | 猎户座星云，NASA / ESA |
| 深空页头图 | `banner-explore.jpg` | 国际空间站舱外活动（EVA），NASA |
| 留言页头图 / 星系 / 地球升起 | `banner-contact.jpg` `contact-map.jpg` `intro-galaxy.jpg` | 仙女座星系（GALEX 紫外）、月球地平线，NASA / JPL-Caltech |
| 星球页头图 / 深空 | `banner-planets.jpg` `news-deepfield.jpg` | 哈勃深场，NASA / ESA / STScI |
| 八行星 | `planet-*.png` | NASA Planetary Photojournal；土星为卡西尼号 PIA06077 |
| 探测器 / 行星 | `craft-voyager.jpg` `craft-pluto.jpg` `craft-perseverance.jpg` | 旅行者号镀金唱片 PIA21741、冥王星 PIA19952、毅力号与机智号 PIA24542，NASA / JPL-Caltech |
| 探索理由卡片 | `card-mars.jpg` `card-jwst.jpg` `card-iss.jpg` `card-earth.jpg` | NASA / ESA / JPL-Caltech |
| 时间线 / 中国航天 | `about-history.jpg` `about-moon.jpg` `about-launch.jpg` `about-eva.jpg` | NASA、ESA、CNSA 公开图 |
| 资讯配图 | `news-earthset.jpg` `news-moon.jpg` `news-curiosity.jpg` `news-aurora.jpg` `news-blackhole.jpg` `news-voyager.jpg` `news-milkyway.jpg` `news-pluto.jpg` | NASA / ESA / JPL-Caltech（黑洞为艺术家想象图） |

文字依据 NASA、ESA、JPL 科普资料整理，数据取近似值（系外行星「5,800+」、旅行者 1 号「167 AU」等，2026 年量级）。

## 五、效果图

`../space-site-mockups/` 下为 7 张页面效果图，**1920 × 1080 px、RGB、300 dpi**，同时提供 PNG 与 JPG：

```
01-首页          02-关于宇宙      03-太空资讯      04-星球图鉴
05-星际留言      06-文章详情      07-深空探索
```

## 六、运行

```bash
# 方式一：直接双击 index.html
# 方式二：本地静态服务器（推荐）
python -m http.server 8765
# 访问 http://127.0.0.1:8765/index.html
```

页面按 1920 × 1080 设计，已在 1920 / 1440 / 390 宽度下检查；兼容最新版 Chrome / Edge。
