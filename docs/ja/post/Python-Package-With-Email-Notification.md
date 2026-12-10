---
date: '2023-01-08T13:50:21+08:00'
id: WKYXGD
---

# Python パッケージとメール通知

## 切っ掛け

Python で listener を書く際、よく mail 通知を使って listener の変化を知らせていたんだけど、最初は簡単な一言の通知で済ませていた。でも後になって、これも以前受け取った mail みたいに見栄え良くできるんじゃないかと思い、平文ではなく HTML 形式の mail を送信してみることにした。色々と試行錯誤した結果、最終的に Python package [listener_email](https://github.com/Cierra-Runis/listener_email) を作り上げた。

## 問題

Apple の購入詳細 mail を参考にした：

![Email](./image/email.png)

ところが、修正していく過程で各 platform での表示結果がバラバラであることが分かった。その中で：

- QQ mail web 版が最も対応が良く、`<table>{:html}`、`<tbody>{:html}`、`<tr>{:html}`、`<td>{:html}` などの tag を使わず、普通の `<div>{:html}` と CSS の `display: flex` 属性で layout できる。他の mail client は無理。また、`raw.githubusercontent.com` domain 下の画像ではなく、`github.com` domain 下の画像が使える。これも他の mail client では無理。唯一の欠点は dark mode がないこと
- iPad 版 Gmail は `<table>{:html}`、`<tr>{:html}`、`<td>{:html}` などの tag でしか layout できず、`<tbody>{:html}` tag を使うと Gmail がその中身を取り出してしまい、layout が崩れる。また、独自 font にも非対応
- Web 版 Gmail も同様で、更に背景が強制的に白色表示され、dark mode を有効にしても変わらない
- iPad 標準の `メール` app も同様。更に `設定 > メール > プライバシー保護` の `"メール"のアクティビティを保護` が off になっておらず、下の `すべてのリモートコンテンツをブロック` も off になっていない場合、既定で画像が表示されない
- QQ mobile 版の `QQ メール通知` 内の mail は独自 font に非対応。`QQ サイドバー設定 > 一般 > モード選択` で `体験モード` を選択すると、背景が強制的に白色表示される。逆に `普通モード` を選択すると、夜間 mode で背景が黒色表示される
- WeChat mobile 版の `QQ メール通知` 内の mail が最悪。Mail address を自動的に link として認識せず、独自 font にも非対応。Link の色が一律青色に変更され、page 全体で dark mode 対応が全くされていない。上の `送信者` の見た目もダサすぎる。「小而美」（「小さくて美しい」という皮肉）と鑑定

> [!TIP] 2025-01-05 21:44:39 補足
>
> 最新の iPadOS 18.2 では、`設定 > メール > リモートイメージを読み込む` を有効にするだけでよい

以上の情報を纏めるまで長い時間を要し、最終的にやっと満足のいく HTML を書き上げた。これを package にして使いやすくしようと思い、package 作成の旅が始まった。

## Python package

結論から言うと、中国国内の資料が少なすぎた。取り敢えず package [listener_email](https://github.com/Cierra-Runis/listener_email) を upload して使うことにした。

でも、一般的に package って `import listener_email{:py}` してから `listener_email.sent_email(){:py}` で関数を使うものだと思うんだけど、`from listener_email import sent_email, ListenerEmail{:py}` してから `sent_email(){:py}` で関数を使うものじゃないと思うんだけど……

よく分からない。取り敢えず面倒なので放っておく ——
