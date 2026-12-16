---
date: '2024-12-15T22:59:00+08:00'
id: PTXJTS
---

# Next.js and React Usage Report (2)

Ahem. This blog has now moved to Next.js, which is ample proof of how advanced the Next.js framework is (says I, singing my own praises).

Regrettably, I still haven't become interested in Vue, so this usage report won't include that comparison, but there's other content.

## Vercel

My blog used to be hosted on [GitHub Pages](https://pages.github.com). GitHub Pages is a static web hosting platform, meaning that the content of the pages is static, which is a great fit for things like blogs that are updated infrequently and don't need user logins or interaction.

I moved to [Vercel](https://vercel.com) this time purely because of its great support for Next.js - because Vercel was made by the very same people who make Next.js.

There's much more to play with than on GitHub Pages. No longer confined to the old [Hexo framework](https://hexo.io) and [Butterfly theme](https://butterfly.js.org), I can design every part of it myself.

Vercel also provides [Analytics](https://vercel.com/docs/analytics) and [Speed Insight](https://vercel.com/docs/speed-insights), which let you check the status of your site. They work out of the box and are very convenient.

I'd actually also thought about using GitHub Actions to watch the repository for changes and automatically build and deploy the site, but it was a hassle, and the idea quietly fizzled out. Vercel, on the other hand, does CI/CD automatically once linked to a GitHub repository, which makes simple online changes extremely convenient - it's just a matter of writing some [MDX](https://mdxjs.com) in the GitHub app.

## International

Internationalization has always been something I love doing. [Mercurius](https://github.com/Cierra-Runis/mercurius) supports three languages: en, zh-CN, and ja, and I'd like my blog to support multiple languages too.

There's still relatively little material on internationalization, and it wasn't until Next.js 15 that this feature was built in (doubtful) - although before that I had no idea what internationalization was all about either.

At one point I actually wanted to build the blog with [Docusaurus](https://docusaurus.io), but as I mentioned earlier, I didn't want to be confined by any particular framework, so in the end I decided to build it myself.

But this also brought up a question: how do I internationalize MDX content? I haven't come up with a good approach yet.

## Fonts

The internationalization above brings up another question: how to internationalize fonts. Chinese characters, after all, have different glyph shapes in different countries and regions...

Anyway, I'll slack off for now. Low-priority issues are always like this: ignored, put off...

## NextUI

I really like [NextUI](https://nextui.org) as a UI library, and it's updated quite frequently. Unfortunately, I seem to have picked a slightly bad time to rewrite my blog: right when Next.js was going from 14 to 15, [Tailwind CSS](https://tailwindcss.com) from v3 to v4, NextUI was releasing v2.6, and ESLint was ending maintenance of v8.x. Many of the tutorials I found online were still based on older versions, which caused some inconvenience.

I seem to have drifted off topic a bit. Back to UI.

I don't know how to design colors, or rather, it's hard to find a good-looking palette for the color I want to use:

Take the seven colors of the rainbow: red is used for Error, orange for Warning, green for Success, blue for Primary, and purple for Secondary. But as soon as I want orange as Primary, it suddenly becomes very hard to design a palette that's both good-looking and intuitive.

For the background color, I straight up copied [One Dark Pro](https://binaryify.github.io/OneDark-Pro). It really does look good, doesn't it?

Another thing: I haven't used light mode in a very long time, so I feel extremely uncomfortable with the light mode color scheme I came up with...

I actually only wanted the blog to support dark mode, but ~~challenge yourself, turn the tables~~ I'll count this as learning - in fact, we shouldn't even be stuck with just light and dark. Wouldn't multiple themes be better?

## Package Managers

I'm currently using [yarn v4](https://yarnpkg.com), and I quite like it as a package manager, but I'd also love to try things like [pnpm](https://pnpm.io) and [bun](https://bun.sh). There's no telling when I might switch to pnpm or bun, especially bun, a pretty impressive JavaScript runtime with lots of goodies added...

But I ran into some trouble upgrading it after installing it on Windows, so I've shelved it for now.

## Conclusion

Next.js really is a very nice web frontend framework. Don't rush me, the comparison with Vue will come eventually. In fact, I already have some opinions about Vue, but I'll keep those to myself for now, meow.
