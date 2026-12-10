---
date: "2026-12-10T23:38:09+09:00"
id: FOGEGY
---

# Tailscale と自前構築

[マルチデバイス連携とカスタマイズ](./Multi-Device-Collaboration-And-Customize.md) で [Mac mini M4](./Multi-Device-Collaboration-And-Customize.md#mac-mini-m4) を買ったと書いた。その後、[Mac mini を Minecraft server として使う](./SSH.md#ssh-への旅立ち) ようにもなった。まあ、最近は Minecraft をあまり遊んでいないんだけど —— 新しく出た [Minecraft Dungeons II](https://store.steampowered.com/app/1912410/Minecraft_Dungeons_II) なら遊んでいる。

実は自分の写真や動画を Google Photos に置くのはあまり気が進まなかったし、折角の Mac mini も活用したかったので、[immich](https://github.com/immich-app/immich) を自前で構築することにした。ほぼ Google Photos の再現と言っていい出来で、mobile app はなんと僕の慣れ親しんだ Flutter 製😋。実に僕好みだ。というわけで、今年の何月だったか、Google Photos の中身を全部 download して、自前構築の immich に移した。

当時の Mac mini には、まだ `note-of-me.top` の subdomain を割り当てていた。だから `mac-mini.note-of-me.top` の 443 番 port（HTTPS）に access すると、自前構築の immich に繋がる。でも、実はこれも不満だった。この機器に複数の domain を割り当てられないものか？そうすれば、port 番号なしの綺麗な URL で複数の service に access できるのに。

[DDNS](./Network.md#ddns) の節では、script を定期実行して自分の機器の IP を DNS provider に登録する方法を書いたけど、これはちょっと複雑すぎる。そんな中、手元の [GL-MT3600BE](https://gl-inet.com/products/gl-mt3600be) を弄っている時に Tailscale という tool を見かけて、自分の private network を作り始めた。

Tailscale の login 方式には最初から魅了された（？）。Google、Microsoft、GitHub、Apple といった既存の認証 provider で login した account には、他の login 方法を紐付けられないのだ。なんでこんな設計なんだろう🤔？

当時は、Tailscale も DDNS と同じで 1 台につき domain 1 つしか使えないと思っていた [^1]。ところが [Tailscale Services](https://tailscale.com/docs/features/tailscale-services) という機能があって、さっきの問題を完全に解決してくれた —— 要するに reverse proxy だね。

[^1]: 厳密に言えば、DNS で複数の subdomain を全部 Mac mini の IP に向けることは勿論できる。ただ、ここで大事なのは、Mac mini 上の各 service を domain 名で振り分けること（reverse proxy）のほうだろう。

というわけで、DDNS 関連の script と自動 task を厳粛に全部削除して、Tailscale に完全移行した。

今では、Desktop PC、Mac mini、Fedora の note PC、GL-MT3600BE router、iPad Pro M5、iPhone 16 Pro Max、Redmi K70 が皆 Tailscale 家族の一員だ😋。

そう、immich だけの自前構築で満足できるわけがない。というわけで、[OpenCloud](https://opencloud.eu)、[Open WebUI](https://openwebui.com)、[Lemonade](https://lemonade-server.ai) も全部入れてしまった。

## OpenCloud

これは [Cloud drive の同期と Obsidian 関連](./Cloud-Drive-Sync-And-Obsidian-Related.md) の続きにあたる。immich への移行が終われば、当然 Google Drive と iCloud Drive も完全に捨てることを考える。自分の data を全部自分の機器に置けないものか？

OpenCloud を自前構築してからは、Google の容量不足だの、iCloud の安全性だのを気に病む必要がなくなった。勿論、iCloud Drive みたいに調子が悪くなって file が宙ぶらりんになることもない。そうそう、OpenCloud は multi platform 対応も十分で、少なくとも僕が使った限りではかなり快適だ。唯一の欠点は、翻訳が足りていないところかな！

## Open WebUI と Lemonade

Open WebUI は Mac mini に、Lemonade は Desktop PC に置いている。Mac mini だと VRAM とかが多分足りないからだ。

とはいえ、LLM を自分の機器で動かすのは、やっぱり hardware への要求が高すぎる。僕が使ってみた限り、商用 LLM ほどの快適さには全く届かない。だから今のところは精々玩具として置いてあるだけで、実際殆ど使っていない。

Open WebUI は去年の南京の時にはもう触っていたものだ。今年はどんな新機能が増えたんだろう？Lemonade のほうは Ollama の代わりだ。Ollama はくたばれ。

## 終わりに

今年は computer network への理解がまた一歩進んだと言えそうだ。まあ、主に実用面での話だけど。今後はもっと低い層の仕組みについても新しい発見があるといいな。

序でに言うと、大学時代に roommate が [ZeroTier](https://zerotier.com) を設定してくれた覚えがある。これって Tailscale と似たような立ち位置なのかな？NAT 越えに使うやつ？[Sakura Frp](https://natfrp.com) と同じようなもの？

ま、それは将来調べるとして、今日はこの辺で😋。
