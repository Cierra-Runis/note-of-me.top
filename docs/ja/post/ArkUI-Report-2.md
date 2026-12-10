---
date: '2024-07-10T15:48:00+08:00'
id: MVYPGA
---

# ArkUI 使用報告（二）

良いことを言いたくない。何故なら、HarmonyOS の ArkUI は純粋に糞だからだ。

これまで触れたことのある、広い意味での frontend framework を順位付けすると：

| 順位 |    Framework    |                                  備考                                   |
| :--: | :-------------: | :---------------------------------------------------------------------: |
|  1   |     Flutter     |                                文句なし                                 |
|  2   |     SwiftUI     | 文書に例がない、code 整形が快適でない以外は、framework 自体に問題はない |
|  3   |     Next.js     |                              Frontend の神                              |
|  4   |    Electron     |         Desktop の神だが、何でも browser で包むのは好きじゃない         |
|  5   |  React Native   |                  Page routing が面倒、開発 tool が不便                  |
|  6   | Jetpack Compose |                                 半製品                                  |
|  7   |      ArkUI      |                                 不良品                                  |

その IDE はどれだけ馬鹿なのか？最低限の変数型すら正しく表示できず、linter は謎の動作で全く機能せず、code 補完は完全に破綻し、code fix すらない。

この糞に誇りを持ってどれだけ凄いと言える奴は、糞ばかり食って飯の味を知らないんだろう。

状態管理はパクってもパクれてないじゃないか！最も簡単な親 component から子 component への引数渡しさえ、親 component の状態が変化しても子 component に影響しない。子 component の引数に `@Link` annotation を追加しなければならない。それなら子 component が依存する引数が沢山ある場合、全ての引数に `@Link` annotation を追加しなければならないのか？そうなったら、[boilerplate code](https://ja.wikipedia.org/wiki/ボイラープレートコード) の量がまた増えるじゃないか？

ArkUI の将来の発展には全く期待していない。早く死んでほしい。
