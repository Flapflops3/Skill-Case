[简体中文](INSTALL.md)　·　[日本語](INSTALL.ja.md)　·　[English](INSTALL.en.md)

# Skill Case · インストールガイド

**[Windows x64 版をダウンロード](https://github.com/Flapflops3/Skill-Case/releases/download/v1.0.1/Skill-Case-v1.0.1-Windows-x64.zip)**　 · 　[更新情報と検証用ハッシュ](https://github.com/Flapflops3/Skill-Case/releases/tag/v1.0.1)

Windows 10 / 11 x64 · インストーラーとポータブル版を同梱 · 署名なし · WebView2 ランタイムが必要

## 01　ダウンロードと確認

上のリンクから Windows x64 版の ZIP をダウンロードし、右クリックで「すべて展開」を選びます。展開先のインストーラーと「技能卡带盒」フォルダーは同じ場所に置きます

プログラムに署名はありません。公式のリリースページから入手し、PowerShell で `Get-FileHash .\Skill-Case-v1.0.1-Windows-x64.zip` を実行して、表示された SHA-256 と公開値を照合できます

## 02　起動方法を選ぶ

**現在のユーザーにインストール**　最上位の `安装技能卡带盒.exe` を実行します。管理者権限は不要です。保存先は `%LOCALAPPDATA%\Programs\SkillCase` です。デスクトップかスタートメニューから開けます。同名のショートカットは上書きしません

**ポータブル版**　`技能卡带盒\技能卡带盒.exe` を開きます。DLL、ui、cards、editions を含むフォルダーごと移動してください

ケースと内蔵カードが表示されれば準備完了です。どちらの方法でも同じローカルデータを使います

## 03　起動できないとき

.NET Framework 4.8 と [Microsoft Edge WebView2 ランタイム](https://developer.microsoft.com/microsoft-edge/webview2/) を確認してください。DLL が見つからない場合は ZIP 全体を展開し直し、EXE の場所を確認します

動画の書き出しに限り [FFmpeg](https://ffmpeg.org/download.html) と ffprobe が必要です。両方の実行ファイルがあるフォルダーを PATH に追加し、新しい端末で `ffmpeg -version` と `ffprobe -version` を確認してからアプリを再起動します

AI 連携は任意です。Codex または Claude Code は PATH 上の codex.exe または claude.exe とログインが必要です。DeepSeek は環境変数 DEEPSEEK_API_KEY を設定してください。変更後に再起動します。各サービスの料金が適用される場合があります

## 04　更新とアンインストール

アプリの更新前に終了し、`%LOCALAPPDATA%\Codex\learn-favorites` 全体をバックアップします。スタートメニューの「卸载技能卡带盒」または `%LOCALAPPDATA%\Programs\SkillCase\卸载技能卡带盒.exe` を実行し、確認後に新版を導入します。既存のフォルダーは上書きされないので、残ったファイルは確認して別の場所に保存してください

削除対象はインストーラーが記録した未変更のファイルと作成したショートカットです。追加・変更したファイル、スキル、お気に入り、使用履歴は残ります。ポータブル版は終了後に展開したアプリのフォルダーを削除します

---

[ユーザーマニュアル](../README.ja.md#guide)
