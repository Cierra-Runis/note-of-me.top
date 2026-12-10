---
date: '2026-03-12T21:01:11+08:00'
id: QGHCIF
---

# 新しいホームページ、新しい気分

## 開発の歴史

最初の blog は GitHub Pages を土台に構築され、[Hexo](https://hexo.io) framework を使用していたが、theme は覚えていない。「元の theme は長い間実質的な更新がなく、手を加える際にあちこちで壁にぶつかったので、他の blog theme を探し始めた。」次の theme は [Butterfly](https://butterfly.js.org) で、確かにとても良い。

新しい版本の blog の theme は遥かに見栄えが良く、多くの場所を自由に変更できるようになった。僕は少しお金を掛けて [阿里云](https://www.aliyun.com) で domain を購入したので、当時は GitHub に host されていたため、website は [https://cierra-runis.github.io/](https://cierra-runis.github.io) と [https://www.note-of-me.top](https://www.note-of-me.top) の両方から access でき、どちらも [https://note-of-me.top](https://note-of-me.top) に redirect されていた。

更に、当時は [去不画像 hosting](https://7bu.top) を website の画像 hosting service として使用しており、価格も特に手頃で、中国本土の利用者にとって速度が一定程度向上している。

その後、Hexo と Butterfly はどちらもあまり面白く感じられなくなり、その当時は Next.js を学ぶためだったと思うが、blog を [refactoring](https://github.com/Cierra-Runis/note-of-me.top/commit/5ae42b8f8fd08ad89c71b6fb1bfdac6709a58c87) して、非常に滑らかに動作し、Vercel に deploy できるようになり、非常に素晴らしいと感じた。

最近では、Next.js はこの種の blog project には少し重すぎると感じており、幾つかの問題に直面している：

1. Build 速度が遅い
2. 多言語対応があまり良くない
3. [Contentlayer](https://contentlayer.dev) の更新停滞
4. Markdown の hot update が無効になっており、解決策が見つかっていない

より軽量な framework に切り替えたいと思い、一度は [Docusaurus](https://docusaurus.io) を考えたが、見た目が少し醜い…… 色々回ってみて、最終的に [VitePress](https://vitepress.dev) を選択した。見た目は非常に簡素で、build 速度も非常に速く、更新停滞も気にせず、多言語対応も良好だ。

元の blog の MIDI application も別の project に移動され、別の site [https://app.note-of-me.top](https://app.note-of-me.top) で access できるようになり、この site は blog の内容に専念することになる。

兎に角、そんな感じです。
