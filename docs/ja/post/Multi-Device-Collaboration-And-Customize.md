---
date: "2025-03-25T01:45:57+08:00"
id: EBGSQV
---

# マルチデバイス連携とカスタマイズ

皆さんこんにちは、今日は皆が見たいものをお届けしますよ。

![otto](./image/otto.gif)

一人で複数の機器を使う状況はもう珍しくなくなりましたね。ここでは僕の複数機器連携の体験を共有します。

## 機器一覧

|        機器        |             型番              |                                                             簡単な備考                                                              |
| :----------------: | :---------------------------: | :---------------------------------------------------------------------------------------------------------------------------------: |
|        携帯        |          [Redmi K70]          |                                                       USB-C×1；Bluetooth 5.4                                                        |
|        携帯        |      [iPhone 16 Pro Max]      |                                                   USB-C 10 Gb/s×1；Bluetooth 5.3                                                    |
|     ~~Tablet~~     | ~~[iPad Pro 11-inch (3rd)]~~  |                                          ~~Thunderbolt 4×1（DP 1.4 対応）；Bluetooth 5.0~~                                          |
|       Tablet       |    [iPad Pro 11-inch (M5)]    |                                             Thunderbolt 4×1（DP 1.4 対応）；Bluetooth 6                                             |
|      ~~Mac~~       |       ~~[Mac mini M2]~~       |                               ~~Thunderbolt 4×2（DP 1.4 対応）；USB-A×2；HDMI 2.0×1；Bluetooth 5.3~~                                |
|        Mac         |         [Mac mini M4]         |                        正面 USB-C 10 Gb/s×2；背面 Thunderbolt 4×3（DP 1.4 対応）；HDMI 2.1×1；Bluetooth 5.3                         |
|      Note PC       |  [Lenovo Legion R7000P 2021]  |                HDMI 2.1×1；USB-C 10 Gb/s×2（DP 1.4 対応、うち 1 つは PD 100 W 対応）；USB-A 5 Gb/s×4；Bluetooth 5.1                 |
| Bluetooth earphone |       [AirPods Pro II]        |                                                       USB-C×1；Bluetooth 5.3                                                        |
|      Display       |    泰坦军団 P2SA2V 4K@144     | DP 1.4×1、HDMI 2.1×2（何れも DSC 対応）；USB-C×1（DP 1.2、PD 65 W 対応）、USB-B×1（何れか一方が USB-A の upstream）、USB-A 5 Gb/s×2 |
|      Keyboard      | 狼蛛 custom flagship F99 系列 |          USB-C×1、polling rate 1000 Hz；Bluetooth 5.0、polling rate 125 Hz；2.4G 無線、polling rate 1000 Hz；電池 8000 mAh          |
|       Mouse        |      Logicool G502 HERO       |                                           Button macro programming；dual mode 高速 scroll                                           |

[Redmi K70]: https://www.mi.com/redmi-k70/specs
[iPhone 16 Pro Max]: https://support.apple.com/zh-cn/121032
[iPad Pro 11-inch (3rd)]: https://support.apple.com/zh-cn/111897
[iPad Pro 11-inch (M5)]: https://support.apple.com/zh-cn/125406
[AirPods Pro II]: https://support.apple.com/zh-cn/111834
[Mac mini M2]: https://support.apple.com/zh-cn/111837
[Mac mini M4]: https://support.apple.com/zh-cn/121555
[Lenovo Legion R7000P 2021]: https://item.lenovo.com.cn/product/1013207.html

### 自作 PC

|    部品     |                           型番                           |
| :---------: | :------------------------------------------------------: |
|     CPU     |                       AMD 9800X3D                        |
| Motherboard |              华硕 TUF GAMING X870-PLUS WIFI              |
| CPU cooler  |                   瓦尔基里 B360-GT VK                    |
|   Memory    |       阿斯加特 16 GB×2 女武神瓦尔基里 II 代 极夜黑       |
|  記憶装置   |          西部数据 M.2 接口 SN7100 PCIe 4.0 1TB           |
|     GPU     |            华硕 TUF GAMING [RTX 5070Ti] O16G             |
|    筐体     |                   先马 境界 Lite 黒色                    |
|    電源     |                 华硕 ATS850G 巨齿鲨金牌                  |
|  筐体 fan   | 橘击手 棱镜 4 代 PRO MAX 黒色 逆羽根 3 基・通常羽根 1 基 |

[RTX 5070Ti]: https://www.nvidia.com/ja-jp/geforce/graphics-cards/compare/#compare-50

## 参考情報

![DisplayPort-HDMI](./image/DisplayPort_HDMI.png)

|    USB protocol    |                旧名称                 |  帯域幅  |
| :----------------: | :-----------------------------------: | :------: |
| USB 2.0 Low-Speed  |                USB 1.0                | 1.5 Mb/s |
| USB 2.0 Full-Speed |                USB 1.1                | 12 Mb/s  |
| USB 2.0 High-Speed |                USB 2.0                | 480 Mb/s |
|     USB 5 Gb/s     | USB 3.0、USB 3.1 Gen 1、USB 3.2 Gen 1 |  5 Gb/s  |
|    USB 10 Gb/s     | USB 3.1、USB 3.1 Gen 2、USB 3.2 Gen 2 | 10 Gb/s  |
|    USB 20 Gb/s     |            USB 3.2 Gen 2×2            | 20 Gb/s  |
|    USB 40 Gb/s     |              USB 4 V1.0               | 40 Gb/s  |
|    USB 80 Gb/s     |              USB 4 V2.0               | 80 Gb/s  |

|      項目      | 全機能 USB-C |  USB 40 Gb/s  | USB 80 Gb/s | Thunderbolt 3 |     Thunderbolt 4      |     Thunderbolt 5      |
| :------------: | :----------: | :-----------: | :---------: | :-----------: | :--------------------: | :--------------------: |
|  帯域幅 Gb/s   |      10      |      40       |     80      |     20/40     |           40           |           80           |
|   PCIe Gb/s    |      -       |       -       |      -      |      16       |           32           |           64           |
|   外付け GPU   |    非対応    |     任意      |    任意     |     必須      |          必須          |          必須          |
|    PD 給電     |  任意 100 W  |  任意 100 W   | 任意 240 W  |  任意 100 W   | 標準 100 W、任意 140 W | 標準 140 W、任意 240 W |
|     逆給電     |    4.5 W+    |    7.5 W+     |   7.5 W+    |     15 W+     |         15 W+          |         15 W+          |
| 映像 protocol  | 任意 DP 1.4  |  任意 DP 2.1  | 任意 DP 2.1 |    DP 1.4     |         DP 1.4         |         DP 2.1         |
|    映像伝送    |    4K@120    | 4K@240、8K@60 |    4K×2     |     4K×2      |          4K×2          |          8K×2          |
|   USB 4 規格   |     互換     |     準拠      |    準拠     |     互換      |          準拠          |          準拠          |
| Intel DMA 保護 |      -       |       -       |      -      |     任意      |          必須          |          必須          |
|   Cable 認証   |      -       |       -       |      -      |     必須      |          必須          |          必須          |

## Hardware 接続

各機器を物理的に接続するのは、本当に一苦労でした。

[USB-C](https://en.wikipedia.org/wiki/USB-C) で接続端子を統一できるとはいえ、各端子が具体的にどの protocol に対応しているかは曖昧で、Internet で各機器の端子がどの protocol に対応しているか調べる必要があり、更にそれらの protocol を満たす cable も必要です。本当に面倒ですね。

兎に角、僕の構成について話しましょう。

### Keyboard と mouse の共有

先ず、note PC と display を USB-C to [DP](https://en.wikipedia.org/wiki/DisplayPort) cable で接続すると、display は期待通りの 4K@144 mode で映像を表示できます。次に、mouse と keyboard の 2.4G USB 受信機を display の USB-A 端子に挿します。

ここで問題が発生しました。理論上、これら 2 つの周辺機器は note PC に接続されるはずです。DP protocol は双方向の USB 信号を送ることができるんです —— 兎に角、note PC から USB-C to USB-B cable をもう 1 本接続し、display の設定で USB-B を upstream として使用します。

そして、display と Mac を両端 USB-C の cable で接続すると、display は 4K@60 の **残念な** mode で映像を表示します —— 顧客窓口に問い合わせたところ、display の USB-C 端子は最大 4K@60 までしか対応していないとのことでした。

何故か分かりませんが、display の入力元を DP から USB-C に切り替えると、USB-C が USB-B の upstream 権限を奪ってしまいます。つまり、この USB-C cable は映像信号と USB 信号の両方を同時に伝送しているんです。

兎に角、これで keyboard と mouse が note PC と Mac の間を自由に切り替えられるようになりました。しかも、keyboard には Android、Windows、macOS、iOS の 4 つの mode があり、<KbdGroup><kbd>Fn</kbd><span>+</span><kbd>Q/W/E/R</kbd></KbdGroup> の shortcut key で切り替えられるので、とても便利です。

### Mac mini M4

Mac mini M4 に買い替えた後、以前の HDMI 2.0 端子が HDMI 2.1 になり、この端子で以前の問題を解決できました。ここでは海贝思の 8K@60（4K@240 との下位互換）対応の両端 HDMI cable を使用して Mac mini を display に接続し、display は 4K@144 mode で映像を表示できます。

そう、この cable で note PC を接続した場合、display は 4K@144 mode で映像を表示できず、4K@120 までしか対応できません。どうやら [DSC display stream 圧縮技術](https://en.wikipedia.org/wiki/Display_Stream_Compression) が機能していないようです…… まあ、これもかなり高い更新頻度ではありますが、僕は 144 Hz を最大限に使いたいので、note PC と display は USB-C to DP cable で接続するしかありません。

更に、display は入力元を切り替える際に「upstream 権限を奪う」ようなことはせず、display は各入力元ごとに upstream 端子を記憶します。Note PC は USB-B を upstream として使用し、Mac mini は USB-C を upstream として使用します —— ここで注意すべき点は、Mac mini に接続するこの両端 USB-C cable は充電専用でなければならず、data cable ではいけません。そうでないと、Mac mini は HDMI 2.1 端子から映像信号を出力すると同時に、USB-C 端子からも映像信号を出力してしまい、何とも滑稽なことになります。

### 音声の共有

ここで Mac の糞みたいな設計を名指しで批判したいと思います。Display に接続した後、status bar で音量を調整できなくなり、調整したければ display の button を押すしかありません。完全に馬鹿げています —— Windows の音質は劣化しているから好きに音量調整できるので、Mac を買って Windows 機器を買わないという人がいるらしいですが —— 超馬鹿げてます。じゃあ僕に足りない音量調整機能は誰が補ってくれるんですか。

兎に角、幾つかの software を試した結果、どれも満足できなかったので、Mac の音声再生を直接禁止しました。

そう、解決策は AirPods Pro で Mac に無線接続することです。これで音量調整は earphone の軸をなぞるだけで OK です。更に良いことに、AirPods Pro は Apple 機器の音声転送に対応しており、Mac と iPad を同時に earphone に接続でき、どちらかに音が出ればそちらを再生します —— ちょっと待って？何故同時じゃないの？馬鹿 Apple 😅

Note PC は音量を自由に調整できるので、speaker 出力で OK ですし、勿論 earphone を接続しても OK です。

Bluetooth earphone に関してもう一つ。僕が AirPods Pro を使い始めてから分かったんですが、他の機器は既に earphone に接続されている機器がある時でも、接続を中断して自分が接続できるんですね。これは Bluetooth earphone 全般の機能だと思います。

序でにもう一つ。Mac は iPad に画面 mirroring できるし、mouse で iPad を操作できます（この 2 つは意味が違います）。これは本当に凄いと思います。~~格好よくないですか？~~

## Software 接続

### File 転送

[LocalSend](https://github.com/localsend/localsend) は超お勧めですにゃ！これは Flutter で開発された cross-platform の file 転送 software で、同じ LAN 内の機器同士で file をやり取りできます。

じゃあ何故 [SMB](https://en.wikipedia.org/wiki/Server_Message_Block) や [FTP](https://en.wikipedia.org/wiki/File_Transfer_Protocol) を使わないのかって？面倒すぎるからです。IP address は network 環境によって変わるし、host 名、利用者名、domain、password のどれがどれに対応するのか分からないし、各機器に統一された操作方法がなく、学習の負担が大きいんです。

勿論、どうしても FTP を使いたいなら [MaterialFiles](https://github.com/zhanghai/MaterialFiles) という software をお勧めします。これは以前 [Cloud drive の同期と Obsidian 関連](./Cloud-Drive-Sync-And-Obsidian-Related) で紹介したもので、Android 機器で FTP server を起動できます。

> [!TIP] 2025-01-05T19:11:42+08:00 追記
>
> 実際には router を設定して IP を固定することができます

### Android 画面を PC に mirroring

[scrcpy](https://github.com/Genymobile/scrcpy) は超お勧めですにゃ！これは特に優れた mirroring software で、有線接続に対応しています —— 無線もできるかも？初めて使った時に [ADB](https://developer.android.com/tools/adb) に似ているなと感じたので —— mouse 操作、高更新頻度……

詳しくは多くは語りませんが、少し敷居が高いのは GUI のない software だという点です。勿論、誰かが GUI で包んだものを探すこともできます。

## その他

Windows の弄り甲斐は macOS よりもずっとあります。[Wallpaper Engine](https://store.steampowered.com/app/431960/Wallpaper_Engine) に macOS 版があれば、僕は嬉しさのあまり笑って目を覚ましますよ。次は殆ど Windows 関連のことを話します。

### Dock

macOS には dock があり、Windows には taskbar がありますが、全ての program を「taskbar に固定」したくありません。幸いなことに [LightFrame](https://lightframe.vertillusion.xyz) という software があり、その中に Minecraft の持ち物欄風 dock という component があります。これは本当に素晴らしい発想なので、ガンガン使っています —— でも欠点もあります：作者が open source にしておらず、年齢が若い（？）ため、code がぐちゃぐちゃな可能性が高い；最背面設定がよく無効になる問題がある、複数 display に対応していない問題がある（外付け display に drag すると、その後 note PC だけで使うときに見えなくなる）、[DPI](https://en.wikipedia.org/wiki/Dots_per_inch) の変化に対応していない問題がある —— display 間で drag しても大きさが変わらない。

最大の問題は、macOS でも使いたいのですが、全く対応していないことです。

個人的には Flutter で headless application —— GUI がなくても裏で実行できる app —— と multi view —— 0 個又は 1 個以上の window に対応 —— が実現したら、自分で作りたいと思っています。

### Mouse macro

Logicool mouse は button macro programming に対応しており、つまり key 割り当てに対応しています。しかも Windows と macOS の両方に対応しています。

|      App       | 設定                                                                                                                                      |
| :------------: | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Microsoft Edge | Wheel 左右傾倒で `タブを戻る` と `タブを進む`、つまり browser 履歴の移動；親指 button 上下で `閉じたタブを再び開く` と `タブを閉じる`     |
|   Minecraft    | G Shift key で一定間隔の攻撃、mob 罠での AFK に便利                                                                                       |
|    VS Code     | G Shift key を F5 に割り当て、debug に便利；親指 button 上下で `前の位置へジャンプ` と `次の位置へジャンプ`、つまり cursor 位置履歴の移動 |

遊び方は沢山あって、とても役立ちます。

### Global tool

Windows では [PowerToys](https://github.com/microsoft/PowerToys) の [PowerToys Run](https://learn.microsoft.com/zh-cn/windows/powertoys/run) をお勧めします。macOS では [Raycast](https://www.raycast.com) をお勧めします。

Quick launcher を呼び出す shortcut key は何を使うか？Windows では <KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Win</kbd><span>+</span><kbd>Alt</kbd><span>+</span><kbd>␣</kbd></KbdGroup> です。macOS では……

僕が知るわけないでしょう。macOS の key 配置は変だし、keyboard を macOS mode に切り替えると <kbd>Win</kbd> と <kbd>Alt</kbd> が入れ替わって、更に macOS の設定で <kbd>Command</kbd> と <kbd>Ctrl</kbd> を入れ替えて、やっと macOS の key 配置が Windows と一致しました。

![macOS_shortcut](./image/macOS_shortcut.png)

ここでは、macOS の方がより良い仕事をしています。拡張が多い —— 翻訳、辞書、ChatGPT 対話など、但し一部の機能は定期課金が必要 —— 各機能に global shortcut key を自由に設定でき、操作画面も快適 —— 比較して、Windows の最初の見た目は醜すぎて全く使いたくなかった —— macOS に本来あるべき多くの機能を補完しています。

例えば：Windows の <KbdGroup><kbd>Win</kbd><span>+</span><kbd>V</kbd></KbdGroup> clipboard、QQ が提供する <KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Alt</kbd><span>+</span><kbd>A</kbd></KbdGroup> 画面撮影機能、Windows の Everything 全体検索機能。

そうそう、[Everything](https://www.voidtools.com/support/everything) について話しましょう。これは Windows 上の非常に強力な全体検索 software で、瞬時に結果を検索でき、正規表現にも対応しています。

最新版 `1.5a (1.5.0.1366a)` では dark mode にも対応し、紛れもない名作です！

### より良い Windows 11

より良い Windows 11 とは Windows 10 のことです。Windows 11 の一部は本当に Windows 10 に及びません。そこで [ExplorerPatcher](https://github.com/valinet/ExplorerPatcher) という tool があり、Windows 11 をより Windows 10 らしく改造します。一部の機能は以下の通り：

- Win 10 と Win 11 の taskbar を自由に切り替え、taskbar button の結合、機能表示などを設定可能。
- Win 10 の右 click menu と file explorer の command bar を復元。
- Start menu の version 切り替え、推奨を無効化、「すべてのアプリ」の page を自動的に開く。
- App switcher を調整、Win 11、Win 10、Win NT などの様式を選択可能。

😤 Microsoft、開発者が仕事のやり方を教えてくれてるんだから、よく見とけ 😤

### その他

更に詳しくは [この GitHub repository](https://github.com/Cierra-Runis/desktop_modified) をご覧ください。より多くの調整 tool を共有しています。

## 接続図

```mermaid
flowchart TD
    P("Redmi K70")
    T("iPad Pro 11-inch (M5)")
    L("Lenovo Legion R7000P 2021")
    M4("Mac mini M4")

    A("AirPods Pro II")
    D("泰坦军団 P2SA2V 4K@144")
    K("狼蛛 custom flagship F99")
    M("Logicool G502 HERO")

    L -- "USB-C to DP" --> D
    L -- "USB-C to USB-B" --> D

    M4 -- "HDMI 2.1" --> D
    M4 -- "USB-C" --> D

    D -. "USB-A 2.4G 受信機" .-> K
    D -- "USB-A" --> M

    P & T & L & M4 -. "Bluetooth" .-> A
```
