---
date: "2026-05-31T17:34:56+09:00"
id: AEBGAK
---

# Nuxt と Vue.js 使用報告

使用報告連載、遂に [Nuxt](https://nuxt.com) と [Vue.js](https://vuejs.org) に到達したぞ。ちょっと使い心地と [Next.js と React](./NextJs-And-React-Report.md) との比較について話してみる。

## Vue.js

Vue は code 部分を `<template>{:vue}` と `<script>{:vue}` に分ける。React の JSX/TSX のように、全てを JavaScript/TypeScript file の中に直接書く形とは違う。この書き方を実現するために、Vue は `.vue` という独自の file 形式を作った。

先ず `<template>{:vue}` の利点から話そう。[Nuxt UI](https://ui.nuxt.com) のような component library を使うとき、`<template header>{:vue}` のような slot 記法は、page layout にとても便利だ。対して React では、似たような layout を実現するのに CSS を組み合わせる必要がある。でも CSS って奴は…… 正直、僕には中々上手く書けない。

あと Edge と Chrome の開発者 tool にはちょっと言いたいことがある。CSS の問題を調べる時、本当に酷すぎる。或る要素の style が何故効かないのか、ただ灰色表示にするだけで、理由は全く教えてくれない。Firefox の開発者 tool の方が良いらしいけど、僕はまだ使ったことがない。

`<script>{:vue}` 部分は React にかなり近い。JavaScript/TypeScript の code だし、状態管理も大体同じだ。最近の frontend framework の多くは、関数 component や Hooks のような書き方に寄っていて、Vue も例外ではない。ただ、組み合わせ方によっては、再描画の繰り返しや無限 loop みたいな問題が出ることもある。最近仕事で同じ会社の二つの project に関わったけど、<KbdGroup><kbd>Ctrl</kbd> + <kbd>S</kbd></KbdGroup> で保存したあと、hot reload された page の状態が消え、backend に HTTP request を送れなくなる問題が起きた。僕のざっくりした推測では、或る状態をどこかの component 内に持っていて、hot reload 時にその component の状態が初期化され、結果として page 全体の状態まで消えてしまったのだと思う。

`<style>{:vue}` 部分もあるけれど、これは良い書き方だとは思わない。やっぱり style は component の近くにあればあるほどいい。つまり、Tailwind CSS のように `<template>{:vue}` の中で直接 style を書くべきだ。

ここからは文句だ。

先ず、component の props は通常 `<script>{:vue}` 内の `defineProps` で定義される。IDE が手掛かりを出してくれるとはいえ、source をただ読むだけなら、その component がどんな props を持つのかを知るために、先ず `defineProps` の位置を探さなければならない。特に component の code が長いと、何度も上下に scroll する羽目になる。

それに、Vue 自体も実際には component の import が必要だ。但し多くの project は、Nuxt や各種の component 自動登録 plugin のような自動 import 方式を使っている。そうすると、template では手動で `import` しなくても component 名をそのまま書ける。でもその代償として、component 名が file 名や directory 構造にかなり強く結びつく。Component 名を変えると、大抵 file 名も合わせて変える必要があるし、名前の衝突が起きた時も、file 名や directory 構成を変えて解決することが多い。これに対して React は明示的な import / export を好むので、component と file 名の結びつきがそこまで強くなく、refactoring 時の柔軟性は高い。

## Nuxt

なんて良い framework なんだろう。かなり好きだ。Next.js とかなり似ているから、いつもの良さについては敢えて細かくは言わない。

ただ、module system についてはもっと話したい。Nuxt の module system は本当に強力で、認証、国際化、PWA 対応などを簡単に組み込める公式・第三者製 module が沢山ある。こういう生態系は、Next.js にはない。

その [Nuxt Content](https://content.nuxt.com/) module こそ、僕にとって一番刺さった部分だ。Next.js で似たことをやろうとすると、[Contentlayer](https://contentlayer.dev) のような第三者製 library を組み合わせる必要がある。勿論公式には SSG もあるけれど、Markdown file などの資源を扱う専用の内容管理 system は用意されていない。

[note-of-me.top](https://note-of-me.top) の blog は今は VitePress で動いているけれど、もし将来 Next.js 時代の blog を意識したものを作りたくなったら、Nuxt Content は間違いなく次の候補になるだろう。勿論、複雑さはかなり増すけどね（（。

## 纏め

まさか悪くないとは！まさか予想を遥かに超えてくるとは！

というわけで、おめでとう Nuxt！Next.js に次ぐ、或いは Next.js と並ぶ、僕のお気に入り frontend framework になった！
