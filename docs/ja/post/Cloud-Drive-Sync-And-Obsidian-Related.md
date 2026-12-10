---
date: "2023-01-02T23:58:49+08:00"
id: TPUGYY
---

# Cloud drive の同期と Obsidian 関連

以前、とある配信で誰かが新しそうな tool で Markdown を書いているのを見て、とても気になって [Obsidian](https://obsidian.md) を download してみた。公式の同期 service の価格が滅茶苦茶高いのを見て配信で愚痴ったところ、自前で同期できるという情報を得て、iCloud を活用することにした～

## iCloud と Obsidian

具体的には、Apple が Windows 向けに [cloud 同期 tool](https://www.microsoft.com/store/productId/9PKTQ5699M62) を公開していて、install して login すれば、PC で iPad の file 管理 app と同期された iCloud Drive の項目が見られるようになる。iPad の Obsidian app で iCloud に vault を作成すると、iCloud Drive に Obsidian folder が現れ、app の設定や file の作成・編集・削除が直ぐに同期される。勿論、iCloud が偶に調子悪くて file を宙ぶらりんにしちゃうこともなくはない 😡。

個人的には、iCloud に毎月 <ruby>CNY 6<rt>約 JPY 120</rt></ruby> を払うのは凄く価値があると思う。安くて使いやすいなら価値がある —— だからこの同期空間を無駄にはできない。僕は元々 PC に溜め込んでいた写真や音楽、file を全部 upload して、開発 tool を沢山入れて重くなった PC の負担を軽減した。

> [!TIP] 2025-01-05 21:51:25 補足
>
> 現在は Google Drive に移行し、Obsidian の使用をやめた

あ、元々は自分の「private file」も upload して便利にしようと思っていたけど、**頭上三尺に神明あり** で、鉄拳が <ruby>雲上貴州<rt>中国の iCloud の運営会社</rt></ruby> に届く可能性もあるから、他の cloud に移行したんだ。

## Google Drive

Google Drive は分かる人には分かる理由で直接 access できないから、ここなら「private file」を安全に保存できる。そもそも僕がこういうものを鑑賞する時は、同時に技術的手段で Wikipedia を調べたり、iPad の凄く便利な GoodNotes で note を取ったりするから、GoodNotes の backup 先も Google Drive に設定した～

## OneDrive と MaterialFiles と FolderSync

ここまでは主に iPad と Windows 間の file 同期に注目してきたけど、明らかに Android 陣営も一言あるよね。

僕は [osu!](https://osu.ppy.sh) を遊んでいて、公式の [stable](https://osu.ppy.sh/home/download) 版、[lazer](https://osu.ppy.sh/wiki/zh/Help_centre/Upgrading_to_lazer) 版、[MATRIX-夜翎](https://space.bilibili.com/305637715) が lazer 版から fork して保守している [mfosu](https://github.com/MATRIX-feather/osu) 版、ずっと更新されなくて「このままだといつか僕自身が fork して更新するぞ」と思ってる [osu!droid](https://github.com/osudroid/osu-droid) 版がある。そのうち僕が遊んでいるのは Windows の stable 版と Android の osu!droid 版。いいところは、file 構造が互換性があって、単に両者の `Songs` folder を同期すればいいだけ。

> [!TIP] 2024-06-10 20:45:00 補足
>
> 現在 Windows は lazer 版に移行し、lazer 版の譜面 file system は異なるため、単純な同期はできなくなった

だけど、こんな単純な方法でも実装するのは凄く面倒。

先ず同期する cloud を選ぶ必要がある。iCloud は Android に対応してないし、Google Drive にはあの技術的手段が必要だから、他の方法を考えることにした。

実はここで別の方法もあったんだけど、続けなかった理由は少し分かりにくいのと、速度が遅かったから。でも一応記録しておく。bilibili で [Syncthing](https://syncthing.net) という software を紹介する動画を見たことがある。特徴は [P2P](https://en.wikipedia.org/wiki/Peer-to-peer) で安全・高速（疑問符付き）。両機器で相互に友達登録して、其々対象 folder を設定すれば、接続が成功したら同期が始まる。残念ながら僕の環境では接続が不安定だった —— よく考えると、これは僕の使用場面にはあまり合っていない。これは両方が online で接続成功している必要があるから、結局諦めた。

あれこれ試して、やっぱり Microsoft の OneDrive に落ち着いた。cmd で次の command を実行：

```PowerShell
cmd /c mklink /d "D:\OneDrive\Songs" "D:\osu\Songs"
```

Link を作成して、`D:\OneDrive` という僕が個人的に設定した OneDrive folder（既定の場所がどこだったか忘れた）に `Songs` folder を出現させる。中を見たら、なんと `D:\osu\Songs` の中身じゃないか。これで Windows 側は成功。

問題は Android 側で、こっちは iCloud が任意の folder を同期できないよりも更に酷くて、file manager にすら表示されない ——

> ここで明記すべきは、Android 端末によって file manager が異なるけど、Android 13 以降は底層の file manager でないと `data` folder を開けない。その底層 file manager で OneDrive が見えるけど、あまり役に立たない。任意の folder を管理できないから。

色々調べた結果、file manager として [MaterialFiles](https://github.com/zhanghai/MaterialFiles)、file 同期 manager として [FolderSync](https://play.google.com/store/apps/details?id=dk.tacit.android.foldersync.lite) をお勧めする。

前者は [Material Design](https://m3.material.io) style を採用したとても簡素な file manager で、主な特徴は：

- `data` folder に直接 access できる
- FTP で遠隔接続できる
- Install package は 8 MB と小さく、使用量も 20 MB を超えない

一言で言うと、凄く使いやすい～

後者は任意の folder を選択でき、超多数の cloud 同期 service に対応した file 同期 manager。詳しい説明は省くけど、「folder の組」を作成して file 同期すればいい —— まあ、僕の file が 2 万個近くあって同期するのはちょっと重いんだけどね。

## 纏め

Apple のものは自社製品で使うととても便利だし、Android の良さは自由度が高いこと～ Windows？最高だね！
