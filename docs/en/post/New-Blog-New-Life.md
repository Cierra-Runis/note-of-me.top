---
date: '2026-03-12T21:01:11+08:00'
id: QGHCIF
---

# New Homepage, New Look

## History

My very first blog was hosted on GitHub Pages and built with the [Hexo](https://hexo.io) framework, and the theme... I don't remember. "The original theme hasn't had a substantial update in a very, very long time, and I kept hitting walls when trying to customize it, so I started looking for other blog themes." Its successor was [Butterfly](https://butterfly.js.org), which is really quite good.

The new blog's theme looked much better, and many parts of it could be customized. I also spent a little money on a domain name from [Alibaba Cloud](https://www.aliyun.com). Since the blog was hosted on GitHub at the time, you could visit it through either [https://cierra-runis.github.io/](https://cierra-runis.github.io) or [https://www.note-of-me.top](https://www.note-of-me.top), and both would redirect to [https://note-of-me.top](https://note-of-me.top).

Besides that, I also used [去不图床](https://7bu.top) as the image host for the site. Its prices were especially friendly, and it made things somewhat faster for users in mainland China.

Later on, Hexo and Butterfly both started to feel a bit dull, and I think it was also to learn Next.js that I [rebuilt the blog](https://github.com/Cierra-Runis/note-of-me.top/commit/5ae42b8f8fd08ad89c71b6fb1bfdac6709a58c87). It was a real pleasure to use, and it could even be deployed to Vercel, which felt awesome.

As for recently, I kept feeling that Next.js is a little too heavy for a blog-type project like this, and I was facing a few problems:

1. Builds are slow
2. Multi-language support isn't great
3. [Contentlayer](https://contentlayer.dev) is no longer being updated
4. Hot reload for Markdown stopped working, and I couldn't find a fix

So I wanted to switch to a lighter framework. At one point I considered [Docusaurus](https://docusaurus.io), but its interface is a bit ugly... After looking around, I finally settled on [VitePress](https://vitepress.dev). Its interface is very clean, builds are very fast, there's no worry about updates stalling, and its multi-language support is decent too.

The MIDI app from the old blog has also moved to a separate project, which you can visit on another site, [https://app.note-of-me.top](https://app.note-of-me.top), while this site will focus on blog content.

Anyway, that's how it is.
