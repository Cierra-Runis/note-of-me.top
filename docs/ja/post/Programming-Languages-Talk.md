---
date: '2025-09-14T00:05:13+08:00'
id: BXMDGI
---

# Programming 言語雑談

皆さんこんにちは、今日は皆さんが見たいものをお届けしますね。

世界には沢山の programming 言語があり、其々の言語には独自の長所と短所があり、使用場面も異なります。中国の教育では一般的に C 言語を入門言語として選び、その後 Java、Python などを教えます。僕はこれまで長い間 code を書いてきて、多くの言語に触れてきたので、やはり色々な考えがあります。ここでそれを共有したいと思います。注意として、本記事は雑談なので、文章はかなり気楽です。

僕は中学生の頃から programming に興味を持ち始めて、『C 语言从入门到精通』という本を買いました —— そして Hello World を書いた後、二度と読むことはありませんでした。やはり若すぎたというか、思考力がまだ足りなかったですし、教材自体も遅れていました。どう遅れていたかは本当に言いにくいですが、中国の殆どの教材は常に実際の生産現場から大きく遅れており、これは誰もが知っていることです。開発 tool について言えば、本の中で推奨されていたのは Visual Studio 6.0 でした。なんて古いものなんだって感じですね。

C 言語そのものに話を戻すと、今から幾つかの欠点について話したいと思います。そうです、僕は実は C 言語があまり好きではありません。高級言語とは言われていますが、低水準層にあまりにも近すぎて、ちょっと「高級」とは言えないと思っています。

## 文字列

C 言語における文字列の定義はこうなっています：

```C
char s[6] = {'H', 'e', 'l', 'l', 'o', '\0'}; // 長さ 6 の文字列を定義
char s2[5] = {'H', 'e', 'l', 'l', 'o'};      // 長さ 5 の文字列を定義、'\0' で終わっていない
```

C 言語を学んでいた時、僕は文字列の処理が本当に面倒だと思っていました。C 言語には専用の文字列型がなく、文字列は実際には文字配列で、終わりに特殊な null 文字 `\0` を使って終了を示します。何故でしょうか？それは C 言語が配列の範囲外 access を許しているからで、`\0` がなければ文字列がどこで終わるか分からないのです。

Python で `list` を使って文字列を模擬する例と比較してみましょう：

```Python
s = ['H', 'e', 'l', 'l', 'o']                # 長さ 5 の文字列を定義
```

もし 6 番目の要素 `s[5]{:py}` に access しようとすると、Python は `IndexError` 例外を投げて、添字が範囲外であることを教えてくれます。一方、C 言語では、`s[5]{:c}` に access すると文字列が終わったことが分かりますが、`s2[5]{:c}` に access すると完全に [未定義動作](https://en.wikipedia.org/wiki/Undefined_behavior) になり、脆弱性や異常終了が発生する可能性が高いです。

YouTube の動画 [The worst programming language of all time](https://www.youtube.com/watch?v=7fGB-hjc2Gc) は 2 時間も C++ を批判していて、笑い死にそうでした。

実は、[The Rust Programming Language](https://doc.rust-lang.org/stable/book/ch08-02-strings.html#strings-are-not-so-simple) が言っているように、文字列は決して簡単ではありません。文字符号化や Unicode などの問題を処理する必要があり、文字化けを見たことがない人は殆どいないと思います。

## 渡された引数の変更

先ず結論から言うと：僕は渡された値を変更することに断固反対です。このやり方は直感的でもなく、安全でもなく、更に関数型 programming の基本原則に反しています。

```TypeScript
export const authOptions: NextAuthOptions = {
  callbacks: {
    jwt({ token, user }) {
      // The arguments user, account, profile and isNewUser are only passed the first time this callback is called on a new session,
      // after the user signs in. In subsequent calls, only token will be available.
      // token : The current JSON Web Token
      // user : The user object returned by the callback for the session (only available on first sign in)
      if (user) {
        token = { ...token, ...user };
      }
      return token;
    },

    session({ session, token }) {
      if (session.user == undefined) {
        session.user = {};
        session.user.name = token.name;
      } else {
        session.user.name = token.name;
      }
      session.step = token.step;
      session.secretCode = token.secretCode;
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.mfaSession = token.mfaSession;
      return session;
    },
  },
};
```

C 言語では、引数の渡し方には 2 つの方法があります：値渡しと pointer 渡しです。値渡しはまだいいです。少なくとも元の data には影響しませんから。しかし pointer 渡しは厄介で、関数が渡された引数をこっそり変更するかどうか、永遠に分かりません。

```C
void mysterious_function(int *arr, int size) {
    // この関数は何をするの？
    // 配列の内容を変更するの？
    // 実装を見ないとわからない！
}
```

このような設計がもたらす問題は明らかです：

1. 可読性が悪い：関数呼び出しからだけでは引数が変更されるかどうか判断できない
2. Debug が困難：data が予期せず変更された時、どの関数がやったのか追跡するのが難しい
3. 副作用が氾濫：関数は最早純粋関数ではなく、副作用に満ちた「black box」になる

更に悪いことに、C 言語には `const` 予約語の厳密な制限がなく（初期 version）、明確な入出力引数の標記もありません。関数を手に入れても、それが貴方の data に何をするか全く分かりません。

## undefined か null か？

JavaScript/TypeScript では、`undefined` と `null` がありますが、彼らには一体どんな違いがあるのでしょうか？僕は JavaScript/TypeScript に触れ始めた時からずっとよく分かりませんでした。

`Map` という data 構造を知って初めて、値を取得する際に両者の違いに気付きました：

## 酷い NullPointerException

Java 言語では、`NullPointerException`（略して NPE）は最も一般的な runtime error の一つです。NPE は通常、`null` である object の member や method に access しようとした時に発生します。

```Java
String str = null;
int length = str.length(); // ここで NullPointerException が投げられる
```

NPE の問題は、通常実行時に初めて発見されることで、これによって debug が非常に困難になります。更に悪いことに、NPE は program のどこでも発生する可能性があり、program の異常終了や予測不可能な動作を引き起こします。

## 早期 return

では、[実際の code](https://github.com/vuejs/vitepress/issues/3093#issuecomment-2840860942) を取り、その修正版を貼り付けてみましょう。違いは直ぐに分かると思います。

原版：

```TypeScript
export const inlineHighlightPlugin = (md) => {
  const codeRender = md.renderer.rules.code_inline;
  md.renderer.rules.code_inline = (...args) => {
    const [tokens, idx, options] = args;
    const token = tokens[idx];
    if (token.attrs == null) {
      return codeRender(...args);
    } else {
      const lang = token.attrs[0][0];
      if (options.highlight) {
        const htmlStr = options.highlight(token.content, lang, '');
        return htmlStr
          .replace(/^<pre class="/, '<span class="inline-code-highlight ')
          .replace(/<\/pre>$/, '</span>');
      } else {
        return codeRender(...args);
      }
    }
  };
};
```

修正版：

```TypeScript
export const inlineHighlightPlugin = (md) => {
  const codeRender = md.renderer.rules.code_inline;
  md.renderer.rules.code_inline = (...args) => {
    const [tokens, idx, options] = args;
    const token = tokens[idx];
    if (token.attrs == null || !options.highlight) return codeRender(...args);
    const lang = token.attrs[0][0];
    const htmlStr = options.highlight(token.content, lang, '');
    return htmlStr
      .replace(/^<pre class="/, '<span class="inline-code-highlight ')
      .replace(/<\/pre>$/, '</span>');
  };
};
```
