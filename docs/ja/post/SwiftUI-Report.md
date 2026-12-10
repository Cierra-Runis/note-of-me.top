---
date: "2024-05-25T22:56:46+08:00"
id: TELMXD
---

# SwiftUI 使用報告

## Swift 言語

[Swift](https://developer.apple.com/swift) は [Apple](https://www.apple.com) が開発した programming 言語である —— [某社](https://www.huawei.com) の [ArkTS 言語](https://developer.huawei.com/consumer/cn/arkts) のように [TypeScript](https://www.typescriptlang.org) の皮を被っただけのものとは違う —— 使用範囲も非常に狭く、自社製品の開発にしか使われていない。

Swift と [Kotlin](https://kotlinlang.org) は非常に似ており、中々面白い構文を幾つか新たに生み出している。例えば：

```Dart
// Dart
callFunction(parma1, (value) {
  final value2 = value * 2;
  print(value2);
});
```

このように最後の引数が関数の場合、次のように書ける：

```Swift
// Swift
callFunction(parma1) { value in
  let value2 = value * 2
  print(value2)
}
```

Code が見やすくなったかというと確かに見やすくはなったが、code 整形時にこの見やすい形式に自動整形してくれないし、この形式で書こうとしても code 補完がこの形式で補完してくれない。結局時間の無駄になってしまう。

僕は Swift があまり好きではない。その理由は以下の通りだ：

1. Swift 言語を使うには Xcode を使わなければならない
2. Xcode には code formatter が標準搭載されておらず、自分で plugin を探す必要がある
3. 整形様式が統一されていない
4. Hot reload がない（Dart は Flutter に依存せずに hot reload ができる）

Swift 関連の project を探していた時、Swift を hot reload 可能にする [InjectIII](https://github.com/johnno1962/InjectionIII) project を見つけた。何故 Apple は追加しないのだろうか？

> [!TIP] 2024-07-05 12:50:35 訂正
>
> Swift は macOS、Linux、Windows で使用できる。詳しくは [公式文書](https://www.swift.org/getting-started) を参照。
>
> これで Swift がもっと好きになった 🥰

## Xcode

本当に文句を言いたい：これは人間が使う IDE なのか？

本当に信じられないのは、Xcode に国際化機能がないこと、そしてその panel の配置が何故こんなにも反人間的なのか、file 管理 view が何故こんなに窮屈に感じられるのか。

Xcode も Android Studio と同じように project view があることは知っているが、Android Studio なら file view に切り替えられる。しかし Xcode では、僕の選択肢はどこに？

`Preview` 機能は評価すべきだ。SwiftUI は hot reload に対応していないので、`Preview` すらなかったらもう書き続けることができないだろう。

しかしこの `Preview` は状態を失うので、やはり少し使えない。

## SwiftUI

君達の文書は罵り倒してやりたい。例を載せるのが惜しいのか？文章の説明だけでは、この component、関数、class をどう使えばいいのか分からないじゃないか？

`List` も不可解だ。文書には子 component に自動的に背景と区切り線を追加することが説明されていない。僕は考え込んでしまった。

`LabeledContent` というこんなに良い component があるのに、よくもまあ放置しておけるものだ。僕は最初ずっと `HStack { Label() Space() Text() }` のように書いて、Flutter の `ListTile` component のようなものを実現していた。

Flutter のような [component gallery](https://flutter.github.io/samples/web/material_3_demo) があって展示してくれればいいのに、でもそれがない。

称賛すべき点は `Text` component だ。Markdown を直接書いて URL link に変換できる：

```Swift
Text("[byrdsaron@gmail.com](mailto:byrdsaron@gmail.com)")
```

## 纏め

資料が少なすぎる。僕は悲しい。

自分で SwiftUI を使って手書き font 作成 software を書いているが、[Unicode](https://home.unicode.org)、font、glyph に関する知識を理解する必要がある。特に SwiftUI でこれをどう実現するかは、かなり低水準な関数と interface に触れる必要があるからだ。

しかし資料は少なすぎる、公式文書は簡略すぎる、哀れな鼠の僕は滅茶苦茶悲しい😢。
