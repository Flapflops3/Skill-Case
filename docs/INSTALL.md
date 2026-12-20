[简体中文](INSTALL.md)　·　[日本語](INSTALL.ja.md)　·　[English](INSTALL.en.md)

# Skill Case · 安装说明

**[下载 Windows x64 安装包](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.1/Skill-Case-v1.0.1-Windows-x64.zip)**　 · 　[版本说明与校验值](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.1)

Windows 10 / 11 x64 · 安装版与免安装版 · 未签名 · 需要 WebView2 运行时

## 01　下载与检查

从上方下载 Windows x64 压缩包，右键选择「全部解压」，完成后打开解压目录。先保留最外层的安装器和旁边的「技能卡带盒」文件夹

请从项目发布页获取文件。程序未签名，可在 PowerShell 中运行 `Get-FileHash .\Skill-Case-v1.0.1-Windows-x64.zip`，把结果与发布页的 SHA-256 逐位核对

## 02　选择一种启动方式

**安装到当前账户**　双击最外层的 `安装技能卡带盒.exe`，无需管理员权限。安装目录为 `%LOCALAPPDATA%\Programs\SkillCase`。完成后从桌面或开始菜单打开，已有同名快捷方式会跳过

**免安装**　双击 `技能卡带盒\技能卡带盒.exe`。把 DLL、ui、cards 和 editions 留在原位。要移动程序，请移动整个文件夹

打开后能看到卡带盒和内置卡带，就可以开始使用。两种方式共用本机资料

## 03　程序打不开时

确认系统有 .NET Framework 4.8 和 [Microsoft Edge WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)。若提示缺少 DLL，先重新完整解压，检查是否单独移动过 EXE

仅视频导出需要额外准备 [FFmpeg](https://ffmpeg.org/download.html) 和 ffprobe。将两者所在目录加入 PATH，重新打开终端，分别运行 `ffmpeg -version` 和 `ffprobe -version` 检查，再重启卡带盒

可选的 AI 学习功能需要以下任一服务。Codex 或 Claude Code 需要可从 PATH 找到且已登录的 codex.exe 或 claude.exe。DeepSeek 使用环境变量 DEEPSEEK_API_KEY。设置后重启软件。各服务独立配置，可能收费

## 04　升级与卸载

升级程序前先退出，备份整个 `%LOCALAPPDATA%\Codex\learn-favorites`。从开始菜单选择「卸载技能卡带盒」，或运行 `%LOCALAPPDATA%\Programs\SkillCase\卸载技能卡带盒.exe`。确认后再安装新版本。若仍提示目录存在，先检查并另存其中的文件，安装器不会覆盖已有目录

卸载只移除安装器记录且未修改的文件和它创建的快捷方式。新增或改过的文件、个人技能、收藏和使用记录会保留。免安装版只需退出后移除解压出的程序文件夹

---

[使用手册](../README.md#guide)
