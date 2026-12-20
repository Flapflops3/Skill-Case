[简体中文](INSTALL.md)　·　[日本語](INSTALL.ja.md)　·　[English](INSTALL.en.md)

# Skill Case · Installation guide

**[Download for Windows x64](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.1/Skill-Case-v1.0.1-Windows-x64.zip)**　 · 　[Release notes and checksums](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.1)

Windows 10 / 11 x64 · Installer and portable app · Unsigned · WebView2 Runtime required

## 01　Download and verify

Download the Windows x64 ZIP above. Right-click it, choose **Extract All** and open the extracted folder. Keep the installer next to the 技能卡带盒 folder

The program is unsigned. Get it from the project release page. In PowerShell, run `Get-FileHash .\Skill-Case-v1.0.1-Windows-x64.zip` and compare the full SHA-256 value with the published checksum

## 02　Choose how to launch

**Install for your account**　Run `安装技能卡带盒.exe` at the top level. No administrator rights are required. The destination is `%LOCALAPPDATA%\Programs\SkillCase`. Launch from the desktop or Start menu. Setup skips shortcuts with existing names

**Run the portable app**　Open `技能卡带盒\技能卡带盒.exe`. Keep the DLLs, ui, cards and editions together. Move the whole folder if necessary

When the case opens with its built-in cards, you are ready. Both options share your local library

## 03　Check prerequisites

Check for .NET Framework 4.8 and the [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). If a DLL is missing, extract the complete ZIP again and check the location of the EXE

Only video export needs [FFmpeg](https://ffmpeg.org/download.html) and ffprobe. Add their directory to PATH, run `ffmpeg -version` and `ffprobe -version` in a new terminal, then restart Skill Case

AI features are optional. Use a signed-in codex.exe or claude.exe on PATH, or set the DEEPSEEK_API_KEY environment variable for DeepSeek. Restart after configuration. Service charges may apply

## 04　Update or uninstall

Before updating the app, close it and back up the entire `%LOCALAPPDATA%\Codex\learn-favorites` folder. Choose **卸载技能卡带盒** from Start or run `%LOCALAPPDATA%\Programs\SkillCase\卸载技能卡带盒.exe` and confirm. Then run the new installer. Setup stops if its destination exists, so review and save any remaining files elsewhere first

Uninstall removes the unchanged files tracked by setup and the shortcuts it created. Added or edited files, personal skills, favorites and usage history remain. For the portable edition, close the app and remove the extracted program folder

---

[User manual](../README.en.md#guide)
