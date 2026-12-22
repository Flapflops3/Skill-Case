# Skill Case   /   Installation and updates

[English](INSTALL.md)   ·   [简体中文](INSTALL.zh.md)   ·   [日本語](INSTALL.ja.md)

**[Download v1.0.26 for Windows x64](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip)**   ·   [SHA-256](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip.sha256)   ·   [README](../README.md)

## Install on Windows 10 or 11 x64

1. Check that .NET Framework 4.8 and Microsoft Edge WebView2 Runtime are installed. Download the **Windows x64 ZIP** from the [release assets](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.26). GitHub’s source archives contain the public guides and samples
2. This build is unsigned. Check the download with PowerShell and compare the result with the linked SHA-256 file. Stop if they differ

```powershell
Get-FileHash .\Skill-Case-v1.0.26-Windows-x64.zip -Algorithm SHA256
```

3. Extract **all** files into one folder, keeping `Setup.exe` next to `技能卡带盒`. Double-click `Setup.exe` to install for the current user
4. Launch **技能卡带盒** from the desktop or Start menu. The first launch uses English. Select the gear and choose 中文, 日本語 or English. Open **SKL-001** to verify that its preview loads

## Optional features

- **Coding agent** · Copy instructions into a compatible client. For built-in learning, install the Codex CLI, sign in and confirm `codex login status` in a fresh terminal
- **Frame extraction** · Check `ffmpeg -version` and `ffprobe -version` in the same account
- **Automatic video review** · Requires a configured local learning environment including Python with NumPy, Pillow and pypdf, Node.js, Playwright, browser and media tools, plus the applicable learn-favorites, handbook and speech dependencies. Use a self-contained clip of 0.6–30 seconds and at most 900 frames
- **Scheduled collections** · Requires your initialized collection history and a signed-in dedicated XhsPilot Edge profile. Keep Windows on, signed in and online. Verify that a first manual run can read the collection before relying on the schedule. The standard installer does not provision these accounts or the full automation environment

## Update or uninstall

Finish learning jobs, close the app and back up `%LOCALAPPDATA%\Codex\learn-favorites` and your own Skill folders. Extract the new ZIP separately and run Setup. Your saved language stays in effect

Pause any schedule before removing the app. Run `卸载技能卡带盒.exe` in `%LOCALAPPDATA%\Programs\SkillCase`. Personal library data remains on disk

Windows shortcuts retain their original Chinese file names. All eight starter cartridges include a 16-page handbook and printable PDF in English, Chinese and Japanese. Imported files keep their own language

![Skill Case · EN](media/en-settings.png)
