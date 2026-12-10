---
date: '2024-07-01T19:31:29+08:00'
id: LVYMSF
---

# ArkUI 使用報告

皆さんこんにちは、今日は皆さんが見たくないものをお届けします。

## ArkTS 言語

> [ArkTS](https://developer.huawei.com/consumer/cn/arkts) は鴻蒙生態系の application 開発言語です。
>
> [TypeScript](https://www.typescriptlang.org) の基本的な構文様式を保ちながら、更に仕様を通じて静的検査と解析を強化し、program 実行前の開発段階でより多くの error を検出し、code の堅牢性を向上させ、より良い実行性能を実現します。
>
> 同時に、宣言的 UI paradigm、状態管理の支援などの機能を提供し、開発者がより簡潔で自然な方法で高性能 application を開発できるようにします。

公式 site ではこう言っているが、僕はただ「うえぇ...」としか言えない。恐らく HUAWEI には独自の言語を作る能力がないのだろう、結局 TypeScript を Swift や Kotlin と継ぎ接ぎした継ぎ接ぎ怪物にしてしまった。僕が嫌いな書き方、例えば無名関数の `.bind(this)` や、template 文字列で backquote `` const str = `Show: ${another} value` `` を使う時も `this` を付けなければならない、これは絶対に言語実装の制限によるものだろう。

同様に、僕は ArkTS が好きではない：

1. ArkTS 言語を使用するには DevEco Studio を使わなければならない
2. DevEco Studio に内蔵されている code 整形の結果が酷い：

   ```TypeScript
   .toolBar({ items: [
     { value: "Plunger", icon: "house", action: () => {
     } },
     { value: "Intelligent", icon: "house", action: () => {
     } },
     { value: "Shop", icon: "house", action: () => {
     } },
     { value: "Me", icon: "house", action: () => {
     } },
   ]
   })
   ```

   本当に見てられないでしょう、こんなところまで Xcode の真似をするの？

3. 整形様式が統一されていない、Swift と同じで、改行と空白を数個追加するだけで整形結果が変わってしまう、複数人での共同作業がどうなるか想像もできない
4. Hot reload はないが、SwiftUI と同じように `Preview` 機能が提供されている —— 何故なら `Preview` 機能すらなければ、emulator にすら対応していない DevEco Studio にとって、鴻蒙機器がなければ鴻蒙開発なんて諦めるしかないから

## DevEco Studio

おい、これ我らの Android Studio じゃないか、いや違う、これ我らの IntelliJ IDEA じゃないか？次の公開時には明記してね。

実は自社で IDE を開発する能力がないから、「IntelliJ IDEA Community open source 版を土台に構築」することを選択したのだ。この選択は正しいが、結果は満足のいくものとは言えない。

先ずは code 整形の問題、これは上で話したので、次は他のことを話そう。

Plugin が少なすぎる、僕が最もよく使う code editor は VS Code なので —— 実は僕の心の中ではこれは IDE と同等の存在だと言える —— だから key 割り当ても勿論 VS Code に合わせたい、IntelliJ IDEA と Android Studio には VS Code KeyMap の plugin があって VS Code から key 割り当てを import できるが、Dev Studio にはない。

まさか HUAWEI は完全に VS Code を使っていないのか…… おい、Xcode もないのか、これで謎が解けた。

Code 補完が酷い、これは極めて出来が悪い。Code 補完が全く文脈に基づいていない感じ、つまり cursor が現在いる場所にどんな型のものを入力すべきか、既定で何を入力できるかを考慮して補完内容を提示していない —— 本来の TypeScript の VS Code 上での code 補完は真逆の極端で、文脈に過度に依存しすぎて、時々欲しい結果が補完結果に含まれていないこともある。

現地化が不十分、理屈から言えばこれは中国企業の software なのだから現地化はもっと良くできるはずなのに、多くの場所が翻訳されていない —— 全英語の画面の方が良い、開発者はもっと英語に触れるべきだと言う人もいるかもしれないが、~~僕は英語が分からない~~ 僕はもっと慣れ親しんだ環境にいたいのだ。

## ArkUI

君達の文書も Apple から学んだの？ArkUI、SwiftUI、Jetpack Compose、そして XML view 基盤の Android 文書がどうして全部同じような感じなの？

これで tutorial 本の生存空間があるってわけね。

公式入門 tutorial の UI も醜すぎるでしょう、それとも Harmony Design がこんな感じなの？実際、これが Harmony Design と言えるのかどうかも分からない、本当に醜いから。

Icon はどうやって使えばいいの？本当に SVG の山を download してから素材 file として使わなければならないの？鴻蒙には独自の icon library があるのに、Flutter や SwiftUI のようにもっと ArkTS と統合できないの？

`Symbol` があるのは見たよ、でも同じく、見本 code は？後で見本 code を見つけたけど、今もう一度探せと言われたら、どこから掘り出した見本 code なのか本当に分からない。

```TypeScript
SymbolGlyph($r('sys.symbol.ohos_trash'))
  .fontWeight(FontWeight.Lighter)
  .fontSize(96);
```

```TypeScript
Text() {
  SymbolSpan($r('sys.symbol.ohos_trash'))
    .fontWeight(FontWeight.Normal)
    .fontSize(96)
}
```

おい、僕には `SymbolGlyph` と `SymbolSpan` がないんだけど、version 要件があるの？次回は明記してね。

同じく component gallery もなくて Harmony Design の既定 component style を展示していない、Apple を真似るのはやめてよ、君達はもっと良くできるはずだよ。

## 纏め

疲れる。
