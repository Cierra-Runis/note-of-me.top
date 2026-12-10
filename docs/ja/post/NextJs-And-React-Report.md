---
date: "2024-03-28T13:52:05+08:00"
id: DZXTHU
---

# Next.js と React 使用報告

使用報告連載、また新しいのを始めたぞ。今日話すのは [Next.js](https://nextjs.org/docs) 14 だ。何故 14 なのかって？僕が 14 から学んだからだよ、文句言うなよ。

先ず紹介しようか、最新の Next.js 公式 site では自分自身を「The React Framework for the Web」と称している。以前は「本番環境向け」という肩書きが付いていた記憶があるけど、兎に角、これは framework で、開発のあらゆる面を親切に考えてくれているんだ。

そうだ、もしかしたら [React](https://react.dev/learn) についても紹介する必要があるかもしれない。React は自分自身を「JavaScript library」と紹介している。僕から見ると、それは従来の命令型 JavaScript 操作を、より簡潔な宣言型 component に変えて、component の再利用性を向上させているんだ。

そう、大学の授業では [jQuery](https://jquery.com) を使って HTML 要素を操作することを教えられたけど、なんでまだこれ死んでないの？めっちゃ疲れるじゃん？古代の遺物じゃん？

それに、React が操作するのは [DOM](https://developer.mozilla.org/ja/docs/Web/API/Document_Object_Model/Introduction) node で、`<Link>` component を通じて、「page 遷移」時に実際に page を遷移することなく、新しく取得した情報に基づいて現在の page を更新できる。直感的に言えば、browser の左上に読み込み中のぐるぐる icon が表示されなくなり、Single Page Application を可能にしているんだ。

[Single Page Application](https://developer.mozilla.org/ja/docs/Glossary/SPA) って何かも説明する必要あるかな（？）

## 凄くいい routing

Next.js の大きな利点は、file system に基づく routing だ。React が提供していた元の route 登録の方式を取り除いて、動的 routing を提供してくれる。

具体的には細かく話さないけど、一つ説明しておくべきことがある。たとえ [React Native](https://reactnative.dev) が file system に基づく動的 routing を持っていても、僕は React Native を好きにはならない。何故なら、mobile は mobile、web は web だから。本当に web のやり方が好きなら、WebView で web を動かせばいいじゃん。

## Component 設計

Next.js は React の framework で、React 向けに開発された全ての UI library が Next.js で使える（某 React Native とは違って（指差し.jpg））。

以前、謝大先生と大会に参加した時は [MUI](https://mui.com) 傘下の [Joy UI](https://mui.com/joy-ui/getting-started) を使っていたけど、React の生態系はあまりにも広大で、Joy UI に限定されない。自分は [NextUI](https://nextui.org/docs/components/avatar) と [Ant Design](https://ant.design/components/overview-cn) に乗り換えた。前者は Next.js を開発している Vercel 社とは何の関係もないけど、UI が凄く似ているし、後者は Ant Group が開発している。

他人の component を使うのは、基本的に彼らの文書通りにやればいい。彼らが提供する属性は一般的に十分だ。

でも、僕達はやっぱり自分で style を書くこともある。ここで [Tailwind CSS](https://tailwindcss.com) について触れないわけにはいかない。

## Component の修正

Inline style を `style` 属性で設定すると、非常に冗長になってしまう。Tailwind CSS はこれを大幅に改善してくれるし、responsive 対応も優れている —— 例えば、画面の大きさへの対応、dark mode への対応、印刷状態への対応など。

僕が好きじゃない外部 CSS file のことは言うまでもない。

## Server component と client component

これについては tutorial を見たけど、tutorial の方法は Next.js 14 より前のもので、僕の理解はまだあまり明確じゃない。よく error が出て `"use client"` を使えと言われてから気づくんだ。

これはもっと理解を深めないとな。

> [!TIP] 2025-01-05 18:48:20 追記
>
> Minecraft にも server side mod と client side mod の区別がある。Server side は client side だけが持つ API を呼び出せない。これに準えると、利用者の browser に依存する内容は、全て `"use client"` を使うべきなんだ

## 状態管理と Hook

React 自体が [状態管理](https://react.dev/learn/passing-data-deeply-with-context) と幾つかの簡単な [Hooks](https://react.dev/reference/react/hooks) を持っている。僕が Flutter を学んだ時、Flutter 自体に組み込まれている、やはり `context` を通じて上方向に root component に保存された状態を検索する [状態管理](https://api.flutter.dev/flutter/widgets/InheritedWidget-class.html)、そして [flutter_hooks](https://pub.dev/packages/flutter_hooks) package の Hooks について或る程度理解していたから、というか Flutter と flutter_hooks 自体が React から多くを学んでいるから、僕も React の状態管理と Hooks について大まかな概念を持っていた。

具体的な深堀りはやっぱり project を書くことに頼らないとね。原理は分からなくてもいいけど、使い方が分からないってのは駄目でしょ —— まあ面接で聞かれるかもしれないけどね。

Flutter に community の状態管理手法があるように、React にも他の状態管理手法がある —— [Redux](https://redux.js.org)（実際 Flutter community にも [同名 package](https://pub.dev/packages/redux) がある）けど、僕は使えない。

それに謝大先生によるとこれは複雑すぎるらしく、[zustand](https://github.com/pmndrs/zustand) を勧めてくれた。その時が来たら色々学んでみるつもりだ。

Hooks に関しては、`useEffect` が何のために使われるのかあまり理解していない。`useState` だけで十分な気がする —— `useEffect` の network request への応用を見たけど、明らかにもっと凄い Hooks を見つけた —— [useSWR](https://swr.vercel.app/ja/docs/getting-started)、これも Next.js の背後にいる同じ開発陣によって作られたものだ。

本当に超便利なんだよこれ。

## 纏め

Next.js と React の組み合わせは、web 開発に非常に適している。もしかしたら今後 [Vue](https://vuejs.org) を学ぶ時に、また彼らの比較をするかもしれない。だからこの報告には絶対第二期があるはずだ。
