# Skill Case   /   インストールと更新

[English](INSTALL.md)   ·   [简体中文](INSTALL.zh.md)   ·   [日本語](INSTALL.ja.md)

**[Windows x64 版 v1.0.26 を入手](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip)**   ·   [SHA-256](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.26/Skill-Case-v1.0.26-Windows-x64.zip.sha256)   ·   [README](../README.ja.md)

## Windows 10 / 11 x64 にインストール

1. .NET Framework 4.8 と Microsoft Edge WebView2 Runtime を確認します。[リリース](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.26)から Windows-x64 の ZIP をダウンロードします。GitHub の Source code には公開ガイドと試用データが入っています
2. このインストーラーは署名されていません。ダウンロード先で PowerShell を開き、次の値と上記の SHA-256 ファイルを比較します。一致しない場合は中止してください

```powershell
Get-FileHash .\Skill-Case-v1.0.26-Windows-x64.zip -Algorithm SHA256
```

3. ZIP を**すべて展開**し、`技能卡带盒` フォルダーと同じ場所にある `Setup.exe` を実行します。現在のユーザー用にインストールされます
4. デスクトップまたはスタートメニューから「技能卡带盒」を開きます。初回は英語です。右上の歯車で中文、日本語、English を選べます。**SKL-001** を開いて作例が表示されることを確認します

## 必要に応じて準備するもの

- **コーディングエージェント** · 指示文は対応するクライアントに貼り付けられます。アプリからの学習には Codex CLI をインストールしてログインし、新しい端末で `codex login status` を確認します
- **フレーム抽出** · 同じアカウントで `ffmpeg -version` と `ffprobe -version` を確認します
- **動画の自動検証** · Python と NumPy、Pillow、pypdf、Node.js、Playwright、ブラウザー、メディア処理ツールに加え、対応する learn-favorites、手順書、音声処理の環境が必要です。0.6～30 秒、900 フレーム以内の完結した動画を選びます
- **定期学習** · 初期化済みの履歴と、ログイン済みの XhsPilot 専用 Edge セッションが必要です。PC の電源、サインイン、ネット接続を維持します。まず「今すぐ学習」で読み取りを確認してください。標準インストーラーはログインや自動処理環境のすべてを設定するものではありません

## 更新とアンインストール

学習処理の終了後にアプリを閉じ、`%LOCALAPPDATA%\Codex\learn-favorites` と自分のスキルフォルダーをバックアップします。新版を別の場所に展開し Setup を実行します。言語設定は引き継がれます

削除する前に予約を一時停止します。`%LOCALAPPDATA%\Programs\SkillCase` にある `卸载技能卡带盒.exe` を実行します。個人用ライブラリは残ります

Windows のショートカット名は中国語のままです。同梱 8 枚の手順書と印刷用 PDF はすべて日本語、中国語、英語に対応しています。取り込んだ資料は原文のままです

![Skill Case · JA](media/ja-settings.png)
