[简体中文](README.md)　·　[日本語](README.ja.md)　·　[English](README.en.md)

![Skill Case · Windows](docs/images/zh-cover.jpg)

记得轮播卡片展开的样子，却想不起 Skill 的文件名？看封面找画面，用颜色认类别。点开卡带就能试拖、看步骤、复制用法

**[下载 Windows x64 安装包](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.0/Skill-Case-v1.0.0-Windows-x64.zip)**　 · 　[版本说明与校验值](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.0)

Windows 10 / 11 x64 · 安装版与免安装版 · 未签名 · 需要 WebView2 运行时

界面和内置标签支持中、日、英三语。安装器使用中文，日文界面的内置作例、手册和技能文件使用英文


## 01　打开盒子，找到第一张卡

完整解压 ZIP，双击最外层的 `安装技能卡带盒.exe`，或直接打开 `技能卡带盒/技能卡带盒.exe`。点右上角齿轮，在「语言」中切换

![七张技能卡和一个空槽](docs/images/zh-case.png)

点放大镜按名称、用途或分类查找。点卡带下方右侧的星星收藏，再点右上角的星星只看收藏。再点卡带下的星星即可取消

| 按分类找卡 | 只看收藏 |
|:---:|:---:|
| ![按分类找卡](docs/images/zh-search.png) | ![只看收藏](docs/images/zh-favorites.png) |

## 02　试一试轮播卡片

打开 **SKL-001**，按播放键，拖到两张卡等宽时停下，再反向拖回。留意两张卡之间的缝隙，宽度交接时它应该保持不变

| 示例与操作步骤 | 折页手册 |
|:---:|:---:|
| ![示例与操作步骤](docs/images/zh-card.png) | ![折页手册](docs/images/zh-book.png) |

点书本翻阅手册，点复制键把操作方法交给编程助手。也可以拖入支持拖放的输入框，检查接收的内容，再补上任务并发送

> 把这个交互用在我的作品集首页。保持图片比例和卡片间距，支持反向拖动和键盘切换，完成后检查窄屏

## 03　从 GitHub 导入新卡

复制下面的「动效逐帧核验」链接，点右上角 **+**，粘贴后点「检查」，确认内容和分类再导入。也可以选择本地 Markdown 文件或 ZIP

```text
https://github.com/Flapflops3/Skill-Case/blob/main/examples/motion-review-zh/SKILL.md
```

![检查公开 GitHub 链接](docs/images/zh-import.png)

GitHub 导入只读取公开的 SKILL.md 文本，不安装依赖或执行脚本。每批最多 24 份，单份不超过 256 KB，合计不超过 4 MB

## 04　把一个视频变成可复用的 Skill

点左下角绿灯旁的数字，进入「交给助手学习」。第一次用先选「准备环境」，把指令发给 Codex 检查工具。再选「学习收藏」，填入可访问的链接或本地素材，写清想学的细节。也可以用一条帖子、一个标签页或你自己的录屏

| 学习记录 · 每格一张卡 | 填写学习目标 |
|:---:|:---:|
| ![学习记录 · 每格一张卡](docs/images/zh-activity.png) | ![填写学习目标](docs/images/zh-learn.png) |

> 逐帧看这段轮播，测量两张卡交接时的宽度、间距和松手回弹。换素材复现，生成同时间轴的对照 GIF，标出第一处偏差。核验通过后把方法和验收步骤写进含 name、description 的 SKILL.md

复制指令，检查隐私后连同有权使用的素材发给 Codex。核对结果后用 **+** 导入。卡带盒负责生成指令和管理卡片，实际分析需要另行使用 Codex。每天续学还要在 Codex 确认定时任务与访问权限

## 05　三种盒子，各放什么

**Skill · 7**　保存做法和验收标准。蓝色是动效，金色是设计，卡面插画用来区分同类方法

**Agent · 1**　分配角色、划分文件范围、指定谁整合验收。协作卡提供分工方法，实际执行需要支持多智能体的助手

| Agent 分工卡 | Tool 工具盒 |
|:---:|:---:|
| ![Agent 分工卡](docs/images/zh-agent.png) | ![Tool 工具盒](docs/images/zh-tool.png) |

**Tool · 1**　打开 **TOL-001**，选视频、起止秒数、逐帧或采样，再选 PNG 或 JPG 导出。请先把 FFmpeg 和 ffprobe 加入 PATH

![视频逐帧提取](docs/images/zh-extract.png)

## 06　盒子与本机数据

设置即时生效。每页可放 6、8、15 或 28 张卡，三种盒子共用一种外壳颜色，内槽可分别调整

![外壳、卡槽与语言](docs/images/zh-settings.png)

右键删除后，可在设置的「已删除」中恢复或永久删除。永久删除会清除对应收藏和计数，并删除导入副本。请先备份

升级前从开始菜单卸载旧版。卸载保留本机资料，位置为 `%LOCALAPPDATA%\Codex\learn-favorites`

---

此仓库提供应用下载、指南和导入示例。应用源码未公开。示例画面来自内置交互演示，未附私人收藏和原视频

[简体中文](README.md)　·　[日本語](README.ja.md)　·　[English](README.en.md)

