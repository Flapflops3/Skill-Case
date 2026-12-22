# Skill Case   /   安装与更新

[English](INSTALL.md)   ·   [简体中文](INSTALL.zh.md)   ·   [日本語](INSTALL.ja.md)

**[下载 Windows x64 版 v1.0.26](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip)**   ·   [SHA-256](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip.sha256)   ·   [README](../README.zh.md)

## 安装到 Windows 10 或 11 x64

1. 检查 .NET Framework 4.8 和 Microsoft Edge WebView2 Runtime。到[发布页](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.26)下载文件名带 Windows-x64 的 ZIP。GitHub 自动生成的 Source code 压缩包里是公开说明和试用资料
2. 当前安装程序未签名。可在下载目录用 PowerShell 计算校验值，与上方 SHA-256 文件对照。不一致时先停止安装

```powershell
Get-FileHash .\Skill-Case-v1.0.26-Windows-x64.zip -Algorithm SHA256
```

3. **完整解压**到同一目录，让 `Setup.exe` 和「技能卡带盒」文件夹保持同级，双击 `Setup.exe` 安装到当前账户
4. 在桌面或开始菜单打开「技能卡带盒」。首次启动默认英文，右上角齿轮可选中文、日本語或 English。打开 **SKL-001**，确认能看见演示

## 按需配置

- **编程助手** · 可以直接把提示词粘贴到兼容的客户端。要从软件发起学习，先安装并登录 Codex CLI，在新终端运行 `codex login status` 检查登录状态
- **逐帧提取** · 在当前账户下检查 `ffmpeg -version` 和 `ffprobe -version`
- **自动核验视频** · 需要 Python 及 NumPy、Pillow、pypdf，Node.js、Playwright、浏览器、媒体工具和对应的 learn-favorites、手册及语音环境。选取内容完整的短片，时长 0.6 至 30 秒，最多 900 帧
- **收藏夹计划学习** · 需有已初始化的收藏记录和已登录的 XhsPilot 专用 Edge 会话。保持电脑开机、联网且账户已登录，先立刻学习一次确认可读取。标准安装包不会代为登录或配齐整套自动化环境

## 升级或卸载

等学习任务结束，关闭软件，备份 `%LOCALAPPDATA%\Codex\learn-favorites` 和自己的 Skill 文件夹。将新版解压到新目录后运行 Setup。升级保留已有语言选择

卸载前先暂停计划，在 `%LOCALAPPDATA%\Programs\SkillCase` 运行 `卸载技能卡带盒.exe`。个人库数据会保留

Windows 快捷方式沿用原有中文文件名。八张内置卡带都提供中日英三语的 16 页手册与 PDF，外部导入文件保留原文

![Skill Case · ZH](media/zh-settings.png)
