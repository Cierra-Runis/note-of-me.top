---
date: '2024-11-03T12:23:32+08:00'
id: KXZIVN
---

# Minecraft

最近 Minecraft の server を弄っていて、書きたいことができたので、ここに纏めて書いておく。

## Minecraft Java Edition

これは本当に僕に最も大きな影響を与えた game で、他に並ぶものはない。残念なことに、僕が初めてこの game に触れた時の記憶は全く残っていない。話したいことは沢山ある。

当時最も遊んだ一人用の version は `1.7.2` で、他には `1.6.4`、`1.7.10`、`1.8`、`1.10.2` といった印象に残る version も、比較的少なめに遊んだ。Server については、その server がどの version を使っているかによった。

PC では「麦块我的世界盒子」という名前の software を使っていた。当時の僕は Java を全く学んだことがなく、Minecraft が Java で書かれていることは知っていたが、Minecraft 自体は EXE program のように double click で起動できるものではなく、launcher から起動する必要があることを知らなかった。Launcher というのも GUI を一枚被せて、起動引数を設定しやすくしたもので、最終的には command line で起動するものだ —— そりゃそうだ、EXE は Windows system の実行可能 file だし、Minecraft Java Edition は Windows だけに対応しているわけではなく、macOS や Linux でも動く。~~本当に Linux で game をする人なんているのか？~~

今は [HMCL](https://github.com/HMCL-dev/HMCL) と [PCL2](https://github.com/Hex-Dragon/PCL2) という 2 つの launcher が人気で、麦块と同じようなものだが、麦块には掲示板のような要素もあって、確か関連動画も見られたはずだ。

実際、Minecraft は有料 game だが、公式は海賊版に対して寛容な態度を取っており、取り締まりを行っていない。そのお陰で、僕のような game を買うお金のない子供達も数多く遊ぶことができた。海賊版行為については、今後記事を書いて議論したいと思う。当時の僕は本当に正規版 account が欲しかった。何故なら、海賊版 account には skin がなく、既定は Steve だったし、一部の server は「正規版認証」を有効にしていて、正規版 account を持つ player しか参加できなかったからだ。

当時の価格は CNY 165 で、僕にはそんな大金を手に入れることは絶対に不可能だったし、更に通販も障壁だった。中学 3 年生の後になって漸く通販ができるようになった。そして 2022 年 5 月 13 日、Minecraft で Bedrock Edition を買うと Java Edition も付いてきて、しかも価格が非常にお得だったので、漸く正規版を購入し、長年の付き合いへの感謝とした。

正規版 account を持っていない時は、skin station で skin を変更できた。今でも運営されている [LittleSkin](https://littleskin.cn) のようなものだ。具体的な skin file は、[McBBS](https://www.mcbbs.co) や [我的世界中文下载站](http://www.minecraftxz.com) で好きなものを探すことができたし、勿論自分で作ることもできた。僕自身は絵が描けないので、気に入った skin を見つけて、ちょっとだけ修正して、今まで使っているこの skin ができた。

[世界のトロッコから](https://ja.minecraft.wiki/w/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%88%E3%83%AA%E3%82%A2%E3%83%AB:%E5%AE%9F%E7%B8%BE%E3%82%AC%E3%82%A4%E3%83%89#%E4%B8%96%E7%95%8C%E3%81%AE%E3%83%88%E3%83%AD%E3%83%83%E3%82%B3%E3%81%8B%E3%82%89) は Minecraft の [実績](https://ja.minecraft.wiki/w/%E5%AE%9F%E7%B8%BE_(%E6%9B%96%E6%98%A7%E3%81%95%E5%9B%9E%E9%81%BF)) の一つで、player は「トロッコで旅をし、出発地点から少なくとも 500 m 離れた位置まで移動する」ことが求められる。しかし、何故か僕はこの実績を獲得できなかった —— そのために非常に長い線路を敷設したんだ、無限遠点に消えていくような —— 今思えば、creative mode では実績が獲得できないのかもしれない。

## Minecraft Bedrock Edition

携帯では「多玩我的世界盒子」を使っていた。当時の中の動画の多くは YouTube から転載されたもので、Pink Sheep や DanTDM などがあった。

ここで 2 つの動画を紹介する。最初のは厳密に言えば連作動画で、公式名称は [Minecraft for Noobs](https://youtube.com/playlist?list=PLjxIP-vsTvu3Xg6zWYVNB_urX6dXoI3nY) という animation 動画だ。お勧めなので見てみてほしい。第 10 話では [OMFG-Hello](https://www.youtube.com/watch?v=ih2xubMaZWI) という曲が使われていて、兎に角いい曲だ（今はちょっとダサいと思うけど）。

次は

## Server

/// TODO: server で遊ぶ

その後、自分で server を構築し始めた。初めて `bat` file を書いて、真っ黒な `cmd` と大量の log に直面して、本当に頭を抱えた。

当初選んだのは [Sponge](https://spongepowered.org) server だった —— 公式 site によると今年で 10 周年だそうで、これは 2014 年以降のことだったようだ —— tutorial は McBBS に従った。今見ると Sponge server の人気は今一つで、今の僕ならもうこの server は選ばないだろう —— いや、分からないな、いつか気が向いたら全ての server を体験してみるかもしれない。

Sponge server は従来の mod ではなく plugin を使う。当初は `mods` folder に入れていたはずだが、今は `plugins` folder だ。これが Sponge を比較的特殊な server にしている。

## 再出発
