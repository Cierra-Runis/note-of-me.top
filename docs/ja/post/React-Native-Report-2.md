---
date: '2024-03-28T13:41:56+08:00'
id: YRJEQM
---

# React Native 使用報告（二）

本当に気持ち悪い、思いっきり愚痴らせてもらう。

最近 React、Next.js、React Native を猛勉強している。先ず React Native について話したい。

## 言語が駄目？

数ヶ月経って、[TypeScript](https://www.typescriptlang.org) への理解が深まり、基本的に TypeScript を使えるようになった。例えば分割代入なんかは結構面白い。自分でも TypeScript で [VS Code plugin](https://github.com/Cierra-Runis/based_vscode_extension) を開発したが、この project を経て漸く TypeScript に好感を持つようになったと言える。

型に関しては、まだあまり理解できていない。特に或る型が実際にどうなっているのかを知りたい時、つまり source code を掘る時に、多くの union type の間を行き来しなければならず、これは結構面倒だ。以前も話したが、[Dart](https://dart.dev) は非常に直感的で、こんなに回りくどくない —— とはいえ、Dart にも union type を追加してほしいとは思っているけど。

そうそう、補足だけど、以前 Java に null 安全性検査がないと言ったが、それはあまり正確じゃない。何故なら後の version の Java には null 安全性があり、幾つかの Java code で `@Nullable` annotation を使っているのも見たことがある。

企業で今どの version の Java を使っているのかは分からないが、まさか Java 8 のままじゃないよね？僕は言語でも framework でも常に最新版を追いかけるべきだと思う。何故彼らが更新するのか？新しいものを追加するからだ。それらはちゃんと議論された後に追加されるものだし、deprecated になったものは最終的には削除される。更新しないわけにはいかない。新 version は通常幾つかの不具合も修正するし、性能も向上させる。後方互換性の範囲も小さくなる可能性がある。兎に角更新は良いことだ。

但し、この過程は段階的であるべきで、そうでないと不具合が出た時に本当に辛い。例えば Windows の更新なんて、自動更新すらさせたくない。

## Framework が駄目？

### Component 設計

これはやはり批判せざるを得ない。基礎 component が少なすぎて、layout を書くのが非常に面倒だ。

そこで component library を探して、[React Native Paper](https://reactnativepaper.com) という library を見つけた。[Material Design 3](https://m3.material.io) の設計を採用しているが、Flutter の `Scaffold` のようなものはない。まあ何とか使える程度だ。

### Component の修正

Style は確かに別の folder に置く必要はなく、inline で書ける。React Native ではよく `style` 属性で修正する。Next.js を語る時に Tailwind CSS についてもまた言及する。

Lint の提示は正直あまり良くない。幾つかの属性名は元の CSS 属性名と違いがあって、疲れ死にたくない。

### 複数 platform での component の挙動

これについてはあまり語らないが、React Native は出来が結構悪い。でも今は Android 側だけをやっているから、まあいいか。

### Navigation

お前の母ちゃん糞食らえだ 😅、使いにくいったらありゃしない —— 今使っているのは [@react-navigation](https://reactnavigation.org/docs/getting-started) という package だ。

先ず、僕はやはり名前付き routing が好きじゃない。Flutter でも同じだ。第一に、これは route 名が hardcode された文字列であることを意味し、refactoring する時に非常に面倒だ。第二に、引数の受け渡しが型を全く持たなくなる。どうやって必要な引数があるかどうかを判断すればいいのか？引数を必要とする全ての page（route、dialog）で `as` を書かなければならないのか？しかも、引数の型を修正しても、`navigation.navigate` 側では何の提示もない。

そうそう、この `navigate` 関数自体の型にも問題があるようだ。何故か `never` が要求されているのに、僕は文字列と page への引数を渡す必要がある。でもそれは lint error が出ているだけで、使うことはできる。

それから Flutter で `AppBar` と呼ばれているもの —— 誰が勝手に全ての route 内の画面に自動で付けたんだ？でもこれで僕は混乱した。そうか、じゃあ自分で `AppBar` を書かないと駄目か。うん、React Native Paper には `Appbar` というものがある。いいじゃないか…… ちょっと待って、戻る button は自動実装されていない。何故ならこの二つの package は全く関係ないからだ。つまり、自分で `AppBar` component を書いて、この component の上位に route があるかどうかを確認し、あれば Flutter のように自動実装しなければならない。

唯一の利点は、page 間の遷移 animation が綺麗なことだ。何故なら遷移 animation は Android 標準のもので、遷移には native を使っているからだ。

## Debug tool が不便

そう、今日は第三節を開いて React Native を愚痴り続ける。

僕は VS Code と React Native CLI で開発していて、Microsoft が開発した plugin も使っている。

先ず嫌なところは起動だ。<kbd>F5</kbd> で起動できない（というか設定方法が分からない）。<KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Shift</kbd><span>+</span><kbd>P</kbd></KbdGroup> で panel から選択しなければならない。これはまだいいとして、次に僕は困惑した。VS Code が debug mode に入らない —— つまり下の status bar が黄色にならない。これは VS Code debugger がないということだ。これは？（丁度 VS Code debugger を使える plugin があるという [記事](https://blog.logrocket.com/debugging-react-native-vs-code) を見つけた。使ってみてから補足する）

Error が出ても具体的にどこで error が起きているのか分からない。Mouse が自動的に問題のある code に移動してくれない。

それに、これは hot restart ができない。僕は VS Code を reload してから起動するしかない —— hot reload も同じで、多くの場合それが更新されたかどうかが分からない。特に不具合が出た後、黒い画面のまま。自分で再起動しなければならない。

## 終わりに

兎に角書くのが疲れる。Flutter と比較して、layout、navigation、programming 言語、debug tool、どれをとっても React Native には大きな優位性がない —— 最大の優位性は恐らく React の恩恵を受けていることだろう。「Web frontend 開発に精通した技術者は少しの学習だけで mobile app 開発分野に入れる」という奴だ。でも React については、やはりちゃんと web 開発をやらせた方がいい。Mobile app は本当に向いていない。

PS：この報告には第三期があるかもしれない。
