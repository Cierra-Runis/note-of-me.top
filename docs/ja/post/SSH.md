---
date: "2024-11-03T12:57:45+08:00"
id: NIBYKQ
---

# SSH

## Command line への旅立ち

皆さんが初めて command line を使ったり、terminal を見たりしたのはいつでしょうか？大半は初めて C 言語 program を書いた時でしょうね。

僕は小学生の時に `bat` file で Minecraft server を立ち上げた時に触れました。その時は「この画面、本当に醜いな。真っ黒だし」と思っていました —— でも今は違います。思う存分美しく飾っちゃうにゃ。

Terminal は shell を表示する window で、shell といえば、Windows には [cmd](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd)、[PowerShell](https://github.com/PowerShell/PowerShell)、[Windows PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/what-is-windows-powershell) があり、macOS や Linux には [Bash](https://www.gnu.org/software/bash) があり、Android では [Termux](https://github.com/termux/termux-app) が使えます —— これも Linux みたいなものですね。Termux の設定については [Termux 高級 terminal の install・使用・設定 tutorial](https://www.sqlsec.com/2018/05/termux.html) を参照してください。

macOS と Linux は関係がより近く、どちらも Bash の代わりに [Zsh](https://ohmyz.sh) を shell として使えます。Zsh の設定については [この記事](https://www.mintimate.cn/2021/02/05/configZsh) を参照してください。

Zsh は Bash と比べて command line 履歴の補完機能を提供してくれます。Windows では、これを実現するには [PowerToys](https://github.com/microsoft/PowerToys) を download して、その中の `コマンドが見つかりません` 機能を有効にする必要があります —— command line 補完は PowerShell の機能のようですが、兎に角このように設定すれば問題ありません。

macOS では、既定の terminal はそれほど「美しく」ないので、僕は [iTerm2](https://iterm2.com) に乗り換えました。関連する設定については省略します。

## SSH への旅立ち

Mac mini を購入した後、[SwiftUI](https://developer.apple.com/xcode/swiftui) を書く以外にも、Mac mini で何か別のことをしたいと思いました —— 僕は macOS を使いこなせないんです。操作の論理が Windows と比べて違和感がある部分が多すぎて、僕はやはり Windows を主な開発環境として使い続けると思います。

そこで動画を見て、Mac mini が [software router](https://bulianglin.com/archives/openwrt.html)、[NAS](https://en.wikipedia.org/wiki/Network-attached_storage)、server…… などとして使えることを知りました。おっ、server。

丁度最近 Minecraft で遊んでいて、Mac mini は Minecraft server の立ち上げに完全に適しています —— 実は試してみたかっただけなんですけど、兎に角僕の Windows note PC の負担を少し軽減できるでしょう。Mac mini に論理処理を専念させて、Windows note PC には描画を専念させるんです。

これは遠隔操作に関わってきます —— 実はこれは「遠隔」とは言えないかもしれません。LAN 内だけの操作ですからね。でも —— 僕は嘗て発作的に意味もなく Alibaba Cloud の server を購入したことがあって、何故使うべきか、どう使うべきか全く理解していませんでした。兎に角僕は [SSH](https://en.wikipedia.org/wiki/Secure_Shell) 接続の手順については記憶があります。

具体的な SSH の有効化手順についてはここでは詳しく述べません。今は別のことを話しましょう。

SSH は password 不要の login に対応しています。つまり [GPG](https://gnupg.org) の非対称暗号化を使います —— 僕は実は楕円曲線の数学的性質に特に興味があるんですが、現在見つけた資料は抽象代数の方法を使ったものばかりで、伝統的な解析幾何学のような説明はありません。

> 暗号化：公開鍵で暗号化、秘密鍵で復号化
>
> 公開鍵は公開され、公開鍵を持つ誰もが秘密鍵の所有者に送りたい情報を暗号化して送信できます。この情報は秘密鍵の所有者だけが復号化できます。
>
> 署名：秘密鍵で暗号化、公開鍵で復号化
>
> 公開鍵は公開され、公開鍵を持つ誰もが秘密鍵で暗号化された暗号文を復号化できます。この過程は message の安全性を保証するものではありませんが、message の送信元の正確性と否認不可性を保証します。つまり、公開鍵で正常に復号化できる暗号文があれば、その暗号文は必ず秘密鍵の所有者が発行したものであり、第三者が発行したものではないことを証明でき、秘密鍵の所有者はその message を発行したことを否定できません。

## PowerShell への旅立ち

Windows と macOS の SSH service を設定した後、Windows から macOS への遠隔接続に成功しました。同様に、macOS からも Windows へ遠隔接続できますが、遠隔接続後に既定で入る shell がなんと cmd だったんです。これは本当に笑えました。

- [SSH で Windows に接続する際に既定で PowerShell を有効にする](https://learn.microsoft.com/zh-cn/windows-server/administration/OpenSSH/openssh-server-configuration#configuring-the-default-shell-for-openssh-in-windows)

- [WSL の既定 directory](https://whlit.github.io/linux/wsl-default-dir.html)

以上のように設定した後、SSH がもたらす便利さを存分に楽しみましょう。

## BUG

そうなんです。Windows から macOS に access して `ls/ll` command で中国語 file 名を含む folder の内容を一覧表示すると、以下のような文字化けが発生します：

```Bash
➜  mods git:(main) ✗ ll
total 80440
-rw-r--r--  1 cierra_runis  staff   2.0M Oct 28 04:33 ???Fabric API???fabric-api-0.92.2+1.20.1.jar
-rw-r--r--  1 cierra_runis  staff   6.3M Oct 28 04:50 ???Kotlin ?????????fabric-language-kotlin-1.9.5+kotlin.1.8.22.jar
-rw-r--r--  1 cierra_runis  staff   533K Oct 28 05:15 ???Masa ????????????malilib-fabric-1.20.1-0.16.3.jar
...
```

解決策は `.zshrc` で以下の comment を解除して、`LANG` を `en_US.UTF-8` に固定することです：

```Bash
# You may need to manually set your language environment
export LANG=en_US.UTF-8
```
