# Skill Case

[English](README.md)   ·   [简体中文](README.zh.md)   ·   [日本語](README.ja.md)

**记得动效长什么样，却想不起 Skill 的名字？看卡带就能找回来**

Skill Case 把 Windows 上的 Skill、Agent 和 Tool 分进三个盒子。按颜色认分类，看插画找卡带，打开就能查看用法

**[下载 Windows x64 版 v1.0.26](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip)**   ·   **[在线试用](https://flapflops3.github.io/Skill-Case/?lang=zh)**   ·   [安装与更新](docs/INSTALL.zh.md)

[![Skill Case · Windows · 1.0.26](docs/media/zh-case.png)](https://flapflops3.github.io/Skill-Case/?lang=zh)

## 先玩一张卡

1. 从桌面打开「技能卡带盒」，首次启动默认英文。点右上角齿轮选「中文」，打开左上角 **SKL-001 轮播卡片互补展开**
2. 点红色播放键，向左拖海报，停在一半。观察 04 缩窄了多少，05 就展开多少，两张海报之间的缝始终一样宽
3. 点书本翻阅手册，了解怎么计算宽度。想用到项目里，就点「复制提示词」

![从卡带盒打开轮播，来回拖动并查看手册](docs/media/zh-play.gif)

点齿轮切换语言。八张内置卡带都配有三语交互演示、16 页折页手册和打印版 PDF

![Paperfold · SKL-001](docs/media/zh-book.png)

### 把效果用到项目里

从盒子里把卡带拖进支持文件的 Codex 聊天框。看到 Markdown 附件后，补充任务再发送

> 把这个交互用到我的商品图集。间距固定 4 px，图片居中裁切，保持原比例。请在窄屏上测试反向拖动

聊天框不接收附件时，粘贴刚才复制的提示词。按住 **Ctrl** 拖出文本，按住 **Shift** 拖出原文件或包。发送前检查其中的内容。只拖动不会增加 **USE**，实际完成后需由支持回报的工具记录

![卡带详情中的演示、手册、提示词、PDF 和文件夹](docs/media/zh-card.png)

## 下次怎么找

- 点卡带下方的星星收藏。点右上角星星只看收藏，再点一次恢复全部
- 用放大镜搜名称或筛分类。内置卡带里蓝色代表动效，金色代表设计。左下角数字能打开记录
- 左上角三个按键切换盒子。**Skill** 存可复用的方法，**Agent** 显示已配置的助手，**Tool** 用来运行工具。新电脑还没配置助手时，Agent 盒可以是空的
- 点扳手，打开 **TOL-001 视频逐帧提取**，选择本机视频导出画面。需要 FFmpeg 和 ffprobe

![搜索、导入、立刻学习、计划学习与工具盒](docs/media/zh-tour.gif)

## 从 GitHub 导入一张卡

先试试这份[动效核验清单](https://github.com/Flapflops3/Skill-Case/tree/main/examples/motion-review-zh)，复制下方目录网址

```text
https://github.com/Flapflops3/Skill-Case/tree/main/examples/motion-review-zh
```

1. 点右上角 **＋**，粘贴网址，点「检查」
2. 查看原始指令、文件清单和分类，点「确认入库」，回到盒子搜索 `motion-review-zh`
3. 导入本机 Skill 时，选整个文件夹或 ZIP 可以保留素材、脚本和参考资料。单独选择 Markdown 只导入该文件

![粘贴公开 GitHub 目录并检查](docs/media/zh-import.png)

同一方法有两个版本时，在支持合并的卡带上右键点「合并」，选第二张后核对草稿。永久删除前请先备份要保留的内容

## 让 Codex 学习收藏

内置八张 Skill 可以离线浏览。学习会调用已登录的本机 Codex CLI，消耗当前账号额度。视频和计划学习需要提前核对[运行条件](docs/INSTALL.zh.md)

### 立刻学习

点右上角学士帽，选「立刻学习」。填写你的文件路径、公开链接或主题，替换截图里的演示路径。写清楚要学哪个动作、怎么验收。需要手册时勾选「翻阅手册」，点「开始学习」

![输入本机视频和复现要求，勾选翻阅手册](docs/media/zh-learn.png)

重新打开「学习」，点「查看回复」了解结果，在「审核入库」里检查候选卡。把原作与复现停在起点、中点、终点，核对后再确认。已配置的自动视频流程可在核验通过后直接入库，未通过会保留进度

### 每天接着学

配置好小红书读取环境后，在自己的主页打开「收藏」里的笔记，复制该页网址。进入「计划学习」，粘贴地址，保持勾选「翻阅手册」，选频率和本地时间，填写要求后点「提交计划」

> 优先动效和设计，排除生活类。先检查新增，没有合适的新内容就接着处理以前没学完的。对照原作核验后再入库

![计划学习中的收藏夹地址、频率和时间](docs/media/zh-plan.png)

在 Windows 任务计划程序里查看 `SkillCase-XhsDaily` 的下次运行时间。要暂停后续运行，在频率里选暂停并提交。其他来源请核对助手回复里是否已安排下次运行

**黄灯**表示正在学习，**绿灯**表示运行正常，**红灯**表示运行异常。绿灯时也可能有待审核内容或需要重新登录，请查看本轮回复

## 发送素材前

本机 MD 和 TXT 可能全文发给 Codex，请先去掉密钥和个人信息。导入的正文保留原语言。此仓库提供闭源 Windows 软件的安装包、指南和试用 Skill

[发布记录与校验值](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.26) · [反馈问题](https://github.com/Flapflops3/Skill-Case/issues)
