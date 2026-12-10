---
date: '2023-09-30T12:43:42+08:00'
id: HTOYGW
---

# React Native 使用報告

最近、七牛云の学生向け programming 大会に参加しないかと誘われた。何か学べることがあると思ったので、半ば同意することにした。

昨夜、3 人で簡単に話し合った後、どの framework を選ぶか決めることになった。現在は 2 つの方向性がある —— [React Native](https://reactnative.dev) と [Flutter](https://flutter.dev) 。前者は名前は聞いたことがあるが実際には触れたことがないもので、後者は去年の 11 月から学んでいるものだ。

そこで昨日、React Native の基本環境を設定した後、今日は tutorial を見に行ったのだが、見れば見るほど React Native は使いにくいと感じた。具体的に分析してみよう。

## 言語が駄目

先ず、React Native は JavaScript 又は TypeScript 言語で program を書くが、前者の JavaScript は僕が最も不快に感じる言語だ —— PHP もかなりゴミだけど —— 変数の型は散々たるもので、動的型付けは Python にもあるが、Python は僕が小さなものを書くために使うだけで、それで program 開発をしろと言われても…… 書いたことがないわけではないが、WordCloud は Python で書いたが、体験は非常に悪かった。それに加えて、`==` と `===` の区別があるのが非常に嫌いだ。暗黙の型変換は悪い文明だ。

後者の TypeScript については率直に言うと、僕には理解できない！

Python で型検査を追加する方法は、変数の後ろに colon を付けて型を書くだけで、重要なのは、全ての変数に型を付けなくても program は動くということだ。つまり、lint で警告を出すだけのようなものだが、TypeScript は型を書くなら全部書かなければならず、型も直感的ではない。以前 React を学んでいた時に TypeScript に移行しようとしてもできなかった。その後、React にはあまり興味が持てなくなった。

次に Flutter が使用する言語 Dart について話そう。これは僕が最も気に入って使っている言語だ。

![Most Used Languages](https://github-stats-extended-cierra-runis.vercel.app/api/top-langs/?username=Cierra-Runis&show_icons=true&title_color=ad80ff&icon_color=ff8000&text_color=9f9f9f&bg_color=22272E00&layout=compact&langs_count=10&border_radius=16&size_weight=1&count_weight=0&hide=cmake,c%2B%2B&exclude_repo=github-readme-stats,LiteLoaderQQNT,qweather_icons)

先ず、Java に非常に似ていて、僕は嘗て一定期間 Java program を書いていたので、直ぐに使いこなせた。そして Java と比べて、null 安全検査があり、つまり変数の型の後ろに疑問符を付けた時だけ `null` を代入できる。

それに対して、Java にはそのような要件がないため、null pointer error を投げやすい。その構文は Java よりも簡潔で、`new` 予約語は最早必須ではない。動的型付けもあるので、動的型付けの利点も Dart にはある。

次に、`extension` method が非常に気に入っている。既存の class、例えば `DateTime` に、自分が必要とする便利な method を「注入」できる。これは非常に良いことで、[pub.dev](https://pub.dev) には多くの `extension` を専門に収録した package もあり、開発を大いに便利にしてくれる。

## Framework が駄目

### Package 管理

React と React Native は両方とも巨大な `node_modules` folder を作り出す。これは非常に糞な設計で、あまり文句を言わないでおくが、yarn、pnpm は全てこのゴミを解決するためのものだ。[この blog](https://gadzan.com/npm-yarn-pnpm) を参照。

そして React Native で僕が不快に感じる点は、その `core` component が少なすぎることだ。Navigation のようなものさえ package を import する必要がある。以前は `core` に含まれていたが、後に分離されたと聞いた…… うーん……

次に Flutter の package 管理について話そう。外部の package manager などはなく、`flutter pub add <パッケージ名>` の一文で解決するか、自分で `pubspec.yaml` file に `<パッケージ名>: <バージョン番号>` の一行を追加するだけだ。Version 番号を記入しなくても、colon だけを残しておけば、Flutter 自身が最新で互換性のある package を取得してくれる。一手に引き受けてくれる感じが最高だ。

では Flutter の package はどこに置かれるのか？Windows を使用している場合、`%LOCALAPPDATA%\Pub\Cache\hosted` の下にある。取得元ごとに複数の folder に分かれており、一般的には `pub.dev` folder と `pub.flutter-io.cn` folder だ。`pub.dev` folder に入ると、多くの package の異なる version の folder が見られるが、統計してみても 2 GB にも満たない。

```PowerShell
PS > "{0} MB" -f [math]::round((Get-ChildItem -Path "$env:LOCALAPPDATA\Pub\" -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB, 2)
1301.09 MB
```

優劣は明白だ。

### Component 設計

React と React Native の class component と Flutter の component は非常に似ているが、自分で状態を管理する component と状態を持たない component を明確に区別していない。言い換えれば、全て `Component` を継承しており、全て `state` を持っているが、使うか使わないかだけの問題だ。

似ている点は、前者の `constructor` が後者の `initState` に相当し、前者の `render` が後者の `build` に相当し、lifecycle が非常に似ているということだ。

Flutter は `StatelessWidget` と `StatefulWidget` に分かれている。前者は `build` method を 1 つ上書きするだけで、後者は lifecycle 全体を上書きできる。

### Component の変更

これは僕が非常に嫌いな点だが、component に対する全ての変更は、component から遠く離れた key と値の組で設定しなければならない。これは非常に分断されている。

実は HTML と CSS を学んでいる時にも同じような感覚があった。何故 style を別の file に入れる必要があるのか？直ぐ側にあった方が便利ではないか？仕方がない、web page がこのようになっているのは歴史的な理由があるからで、React も web page を作るものだから理解できるが、React Native の場合は…… 各 platform の WebView で React を実行しているわけではないと知った時、僕は理解できなかった。

しかも書いた設定で、`key` には lint の提示がない。Mouse をその上に移動しても、この component にどのような変更可能な属性があるかを教えてくれない。記憶の負担が増える。`value` は更に酷く、殆どが文字列で、全て同じ型だ。打ち間違えたらどうするのか、code 補完がなかったらどうするのか？

それに対して、Flutter の component の設定はより快適で、constructor に設定の属性を入力するだけだ。しかも lint は constructor の引数と引数の型を表示し、[dart doc](https://dart.dev/tools/dart-doc) で使用例も表示される。それに加えて、全体的な theme 設定も可能で、例えば `MaterialApp` には `theme` 属性があり、その子 component tree に適用できる。

### 複数 platform での component の挙動

React Native は 1 つの code で複数の platform で動作すると言っているが、僕はその出来は期待に応えていないと思う。複数 platform 間の挙動の差が大きすぎる。円形読み込み component を例に挙げると、size 属性値が Android でのみ有効というのはどういうことだ？

これは native component の制約によるもので、iOS には size 属性値がない……

一方、Flutter も実際には複数 platform 対応があり、既に複数 platform に対応している一部の component、例えば `AlertDialog` には `adaptive` method がある。しかも「native component の制約を受ける」という話はない。

### Navigation

もう呆れた。僕の理解が間違っているのかもしれないが、route に入る全ての component が改造を受けなければならず、しかも `Navigation` root component で名前付き route を登録しなければならないのか？

Flutter にはそんなに面倒なことはない。`MaterialApp` の `home` 属性に初期 route —— つまり `"/"` の名前付き route —— を入力し、`Navigator.push` method で名前のない route を push するか、React Native と同様に `MaterialApp` に名前付き route を入力して、`Navigator.pushNamed` method で名前付き route を push する。

柔軟性は React Native よりも遥かに優れている。

## 僕の理解が足りない

これは僕自身の問題だが、以上は全て 1 日接しただけで体験したことで、上記の一部の問題については既に解決策があるかもしれない。
