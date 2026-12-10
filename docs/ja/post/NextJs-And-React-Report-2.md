---
date: '2024-12-15T22:59:00+08:00'
id: PTXJTS
---

# Next.js と React 使用報告（二）

えへん、この blog は既に Next.js に移行したことで、Next.js framework の先進性を十分に証明している（自画自賛）。

残念なことに、今日に至るまで Vue に興味を持てなかったので、今回の使用報告にはそういった比較は含まれないが、それでも他の内容はあるよ。

## Vercel

以前、僕の blog は [GitHub Pages](https://pages.github.com) で hosting していた。GitHub Pages は静的 web page の hosting platform で、これは page の内容が静的であることを意味する。これは blog のような更新頻度が低く、利用者の login 操作が不要な場面に非常に適している。

今回 [Vercel](https://vercel.com) に移行したのは、単純に Next.js への対応が素晴らしいからだ —— 何故なら、Vercel は Next.js を作っている人達が作ったものだからね。

GitHub Pages と比べて遊びの幅が格段に広く、元の [Hexo framework](https://hexo.io) や [Butterfly theme](https://butterfly.js.org) に縛られることもなく、どの部分でも自分で設計できる。

Vercel は [Analytics](https://vercel.com/docs/analytics) と [Speed Insight](https://vercel.com/docs/speed-insights) 機能も提供しており、web page の状態を確認できて、直ぐに使える非常に便利なものだ。

実は以前、GitHub Actions を使って repository の変更を監視し、自動的に build して deploy する仕組みを作ろうとしたことがあるけど、結局面倒で、最終的には有耶無耶になってしまった。一方、Vercel は GitHub repository に link するだけで自動 CI/CD ができるので、online で簡単な変更を加えるのが極めて便利だ —— GitHub client で [MDX](https://mdxjs.com) を書くだけでいい。

## International

国際化は僕がずっと好きでやってきたことで、[Mercurius](https://github.com/Cierra-Runis/mercurius) では en、zh-CN、ja の三言語を実装した。Blog にも多言語対応を持たせたいと思っている。

国際化の資料はまだ比較的少なく、Next.js 15 になって漸くこの機能が内蔵された（要確認）—— とはいえ、それ以前は国際化がどういうものなのかも知らなかったんだけどね。

実は一時期 [Docusaurus](https://docusaurus.io) を使って blog を構築しようと思ったこともあったけど、先ほど述べたように、特定の framework に制限されたくないので、最終的には自分で構築することにした。

しかしこれも一つの問題を引き起こした。MDX の内容をどのように国際化すればいいのか？今のところ、まだいい方法が思い浮かばない。

## Font

先ほどの国際化も同様に一つの問題をもたらす。Font をどのように国際化するか。知っての通り、漢字は国や地域によって異なる字形を持つ……

兎に角、今は怠けておく。優先度が低い issue はいつもこうで、無視され、先延ばしにされる……

## NextUI

僕は [NextUI](https://nextui.org) という UI library がとても気に入っている。更新頻度もかなり高い。残念なことに、今回 blog を書き直す時機が少し良くなかったみたいで、Next.js が 14 から 15 へ、[Tailwind CSS](https://tailwindcss.com) が v3 から v4 へ、NextUI が v2.6 版に更新、ESLint が v8.x 版の保守を終了する、この時機に挟まれてしまった。Internet で見つかる多くの tutorial はまだ旧版に基づいているので、不便なことも多い。

少し話が逸れてしまったけど、UI の話に戻そう。

僕は色の設計が苦手だ。というか、使いたい色で美しい配色を見つけるのが非常に難しい：

例えば虹に現れる七色について言えば、赤は Error、橙は Warning、緑は Success、青は Primary、紫は Secondary に使われる。しかし、橙を Primary にしたいと思った瞬間、美しく直感的な配色を設計するのが一気に難しくなる。

背景色については、[One Dark Pro](https://binaryify.github.io/OneDark-Pro) の色を直接真似した。これは本当に美しいと思う。

もう一点、僕はもう長い間 light mode を使っていないので、設計した light mode 下の配色に対して、極度に不適応を感じている……

実は blog は dark mode だけに対応したかったんだけど、~~自分に挑戦して、逆境から逆転~~ これも学習だと思うことにした —— 実際には light と dark の二つの mode に拘るべきではなく、複数 theme の方がいいんじゃないか？

## Package manager

現在、僕は [yarn v4](https://yarnpkg.com) を使っていて、今のところこの package manager がかなり気に入っている。でも [pnpm](https://pnpm.io) や [bun](https://bun.sh) もとても試してみたくて、いつ pnpm や bun に移行するかも分からない。特に bun は、かなり凄い JavaScript runtime で、沢山の良いものが追加されている……

でも以前 Windows に install した後、更新で少し問題が出たことがあって、取り敢えず保留にしている。

## 纏め

Next.js は確かにとても優れた web frontend framework だ。焦らないで、Vue との比較もいつか来る。実際、僕は既に Vue に対して少し意見があるんだけど、それはまた別の話だにゃ。
