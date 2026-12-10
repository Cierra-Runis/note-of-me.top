---
date: "2025-01-01T02:23:13+08:00"
id: XGMTLY
---

# 計算機教育に欠けている一課

本記事は MIT の講義「計算機教育に欠けている一課」を受けた僕の note と個人的な感想を纏めたもので、講義の代替となるものではありません。

ここに [中国語の講義資料](https://missing-semester-cn.github.io) と [bilibili の中国語字幕付き動画](https://www.bilibili.com/video/BV1b2421M7v3) を添付しておきます。

## Path

Path というのはまあ比較的基礎的なものですね。`.` は現在の directory を表し、`..` は一つ上の directory を表します。これらは Windows でも共通です。

但し Windows と Unix system の path 区切り文字は異なります。Windows は `\` を使用し、Unix は `/` を使用します。だから、Python の `os.path` のような library を使って path を処理するのが最善です。自分で path を処理すると問題が起きやすいです。

> [!TIP] 2025-01-11 14:25:09 注意
>
> Python の `os.path` は徐々に `pathlib` に置き換えられることが推奨されています。より現代的で、より読みやすいです

僕にとって印象深いのは [LeetCode の 71 題目](https://leetcode.com/problems/simplify-path) です。Unix 形式の path を簡素化することが求められます。是非皆さんもやってみてください。

## Shell と Bash

この節の内容は実際 [SSH](./SSH) で既に触れていますが、ここで少し補足します。

実を言うと、以前の僕は全部 Python で script を書いていました。例えば、Mercurius で APK や Windows ZIP を build して `out` folder に移動する script とか。でもこれって、script を使う人が皆 Python を install している必要があって、明らかに良い選択とは言えませんよね。

Bash は Unix system の既定の shell で、その script file は `.sh` で終わります。Windows では WSL を使って Bash script を実行できます —— 勿論、Windows ではやはり PowerShell を使うべきだと思います。その script file は `.ps1` で終わります。勿論、`.bat` や `.cmd` という古い batch file もありますね。

> Script を使う人全員に Python を install させるわけにはいきません。
>
> 先ず、Windows には PowerShell が内蔵されているし、Linux や macOS には Bash が内蔵されています。System 元々のものを使えば依存が一つ減りますよね。勿論問題もあって、`.ps1` と `.sh` の二つの script file を用意する必要があります（実際多くの repository がこうしています）。
>
> それから Python script に必要な Python の version が、system に既存の version と衝突する **可能性** があるし、一部の依存関係も既存の環境を汚染する **可能性** があります。勿論、uv を使ってにゃん、uv を使って有難うにゃん。でも uv も download して使う必要があるわけで、project が実際にこの tool を推せるかどうか、推す気があるかどうか次第です。
>
> 最後に、project 自体が多言語開発で Python が含まれているなら、それは何の問題もありませんね。

この講義を見ている間、僕も Termux を使っていました。最近 GitHub が調子悪くて、どの repository に新しい release があるのか全く分からなかったので、`GitHub CLI` と `jq` command を組み合わせて、最近の release を取得する script を書きました。ここでは恥ずかしいので詳細は省きます。

## Regex

正規表現は文字列を照合するための pattern で、検索 engine、text editor、IDE など、多くの場所で使われています。

Java を学び始めたばかりの頃、Minecraft の command を模倣する Java program を書いたのですが、まだ文字列の切り取りを使っていました：

```Java
// コマンドをマッチング
public void match(String input) {

    int i; // コマンドのインデックス
    for (i = 0; i < Command.length; i++) { // 検索
        // 入力されたコマンドの左側がコマンドライブラリのコマンドと一致する場合
        if (input.regionMatches(0, Command[i], 0, Command[i].length())) {
            // 左側を切り取り、コマンドのインデックスと右側のスライスを toCommand 関数に渡す
            input = input.substring(Command[i].length());
            String[] splitCommand = input.split(" "); // 空白で入力されたコマンドを分割する
            toCommand(i, splitCommand);
            return;
        }
    }

    // 一致するコマンドがない場合は通知
    if (i == Command.length) {
        System.out.print("\33[31;1mNo matched command!\33[0m\n\n");
    }
}
```

正規表現を使えば、この program はもっと簡潔になるかもしれません —— 勿論、こういった command line program 用の package はちゃんとあります。例えば [Picocli](https://github.com/remkop/picocli)、[JCommander](https://github.com/cbeust/jcommander)、Kotlin 専用の [Clikt](https://ajalt.github.io/clikt) などです。

その後、VS Code も正規表現に対応していることに気づき、Python の crawler を書くときも正規表現を使って欲しい内容を抽出しました。今では [Mercurius](https://github.com/Cierra-Runis/mercurius) も正規表現を使って日記の内容を検索できます。正規表現は本当に強力だと言わざるを得ません。

ただ、正規表現には時々落とし穴もあります。例えば [「熟肉」非常慢代码来自 Cloudflare, 使整个公司瘫痪](https://www.bilibili.com/video/av1350874531) という動画では、小さな `.*.*=.*` の正規表現が Cloudflare 全体を停止させてしまいました。

## Vim

僕は今でも VS Code を使っています。完全に Vim に移行するのはまだまだ難しいです：

1. Vim の習得難易度が高い
2. Vim は shell 上で動作するので、PDF、web page、app など、即時 preview の内容をどう操作すればいいのか？

Mouse を捨てるのはまだ現実的ではないですが、確かに自分の coding 速度を上げたいとは思っています。多分 VS Code の Vim plugin が助けてくれるかな？

でもこれって本物の Vim とどれくらい違うんでしょうか？Vim plugin を使う前に Vim を学ぶ必要があるんでしょうか？

## Semantic versioning

Semantic versioning については [この link](https://semver.org) を参照してください。

僕が最初に version 番号を意識したのは、Minecraft の version 番号でした。`1.7.2` のような奴です。但し Minecraft はこの規範に完全には従っておらず、snapshot version では別の version 番号形式も見られます：`24w06a`。ここで `24` は 2024 年、`w06` は 6 週目、`a` はその週の最初の snapshot version を表しています。

その具体的な形式については [この link](https://minecraft.wiki/w/Version_formats) を参照してください。

## `source script.sh` と `./script.sh` の違い

薄っすらと覚えているのですが、前者は「source 化」と呼ばれていて、初めて使ったのは Zsh を設定する時でした。

具体的には、前者は現在の session で sh file を実行します。File 内で環境変数の設定などをした場合、実行後その設定が現在の session に適用されます。一方、後者は subprocess で実行され、外部の session には影響しません。

それに加えて、後者は利用者に実行権限を要求します。`chmod +x script.sh` で設定する必要があります。

## 個人的な感想

これが「計算機教育に欠けている一課」だとすれば、僕に欠けているのは一課どころじゃないですね。

この講義は、この数年間で僕が理解した授業外の知識の殆どを含んでいると言えます。そしてこれらの知識は 408 の四大科目 —— まあそれらも無視できないとはいえ —— と比べて、より実践的です。僕は毎日 data 構造、計算機構成論、computer network、OS とか弄っているわけじゃないですから。

僕は興味もとても重要だと思っています。あの四大科目の教育体系は、完全に机上の空論で、全く興味が湧きません —— でもこの前 GFW の仕組みを勉強した時は楽しく見れたじゃないですか？

同時に、自分が学んだことがあまりにも少ないということにも気づきました。知識の範囲はそこそこ広くても、その深さは満足いく水準には達していません。だから、今の卒業まで半年ある時間を利用して、こういった公開講座をもっと見ていきたいと思います。
