---
date: '2025-05-01T22:13:14+08:00'
id: WKQYMU
---

# Prettier と ESLint

## 始めに

この website を構築する際、僕は [Prettier](https://prettier.io) と [ESLint](https://eslint.org) の併用について混乱していた。関連資料を調べた後、project の README.md に次のように記録した：

### Prettier の機能は ESLint と競合しているか？

Code 品質を向上させるための tool を設定する過程で、僕は import、属性、Tailwind CSS の class 名の並べ替えを処理するために、Prettier と ESLint のどちらを使うべきか迷っていた。

[prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) や [prettier-plugin-sort-imports](https://github.com/trivago/prettier-plugin-sort-imports) のような Prettier plugin で対応できるが、僕はそれらを「最善の方法」とは考えていない。

この [GitHub Issue](https://github.com/prettier/prettier/issues/2460) とこの [Reddit の投稿](https://www.reddit.com/r/typescript/comments/15lr8p1/sorting_imports_eslint_vs_prettier) で議論されているように、並べ替えは副作用を引き起こす可能性がある。従って、並べ替えは ESLint で処理する方が適している。

更に、Prettier は誤った順序について警告してくれないが、ESLint は警告してくれる。これこそが **linter** が本来すべきことだからだ。

## 再考

[何故 Prettier を使わないのか](https://antfu.me/posts/why-not-prettier-zh) の記述によれば、Prettier と ESLint は確かに「生活を簡単にしてくれない」。寧ろ、それらの競合を処理するために、より多くの時間を費やして設定する必要がある。

だから今後は、全ての code 整形の問題を ESLint で処理することを考えている。
