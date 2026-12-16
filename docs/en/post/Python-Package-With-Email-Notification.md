---
date: '2023-01-08T13:50:21+08:00'
id: WKYXGD
---

# Python Package and Email Notifications

## Origin

When writing listeners in Python, I often use email to notify me of changes. At first, a simple one-sentence notification was enough, but later I figured these things ought to look as good as the emails I'd received before, so I tried sending emails in HTML instead of plain text. After a fair bit of fiddling, I ended up with a Python package: [listener_email](https://github.com/Cierra-Runis/listener_email).

## Problems

I used Apple's order details email as a reference:

![Email](./image/email.png)

But while tweaking it, I found that every platform displayed it differently:

- The web version of QQ Mail has the best support. It can be laid out with plain `<div>{:html}` and the CSS `display: flex` property, rather than tags such as `<table>{:html}`, `<tbody>{:html}`, `<tr>{:html}`, and `<td>{:html}`, which no other mail client can do. It can also use images under the `github.com` domain rather than insisting on `raw.githubusercontent.com`, which again no other client can do. Its only drawback is the lack of a dark mode
- Gmail on iPad can only be laid out with tags such as `<table>{:html}`, `<tr>{:html}`, and `<td>{:html}`. If you use `<tbody>{:html}`, Gmail scoops out whatever is inside and breaks the layout. It doesn't support custom fonts either
- The web version of Gmail is the same as above, but the background is forced to white, even with dark mode on
- The built-in `Mail` on iPad is the same as above. In addition, under `Settings > Mail > Privacy Protection`, if `Protect Mail Activity` isn't turned off and `Block All Remote Content` below it isn't turned off, images can't be viewed by default
- Emails in `QQ 邮箱提醒` (QQ Mail Notifications) on mobile QQ don't support custom fonts. And if you choose `体验模式` (Experience Mode) under `QQ 侧拉栏设置 > 通用 > 模式选择` (QQ sidebar settings > General > Mode), the background is forced to white; with `普通模式` (Normal Mode), on the other hand, the background can be black in night mode
- Emails in `QQ 邮箱提醒` on mobile WeChat are the worst. It doesn't automatically recognize email addresses as links, doesn't support custom fonts, and changes all link colors to blue. The whole page has no dark mode whatsoever, and even the styling of the `发件人` (Sender) field at the top is ugly as hell. Verdict: "small and beautiful"

> [!TIP] 2025-01-05 21:44:39 Addendum
>
> In the latest iPadOS 18.2, you just need to enable it under `Settings > Mail > Load Remote Images`

It took a long time of troubleshooting to piece together the information above, and only then did I manage to write HTML I was reasonably happy with. I thought it could be turned into a package for convenience, and so my package-writing journey began.

## The Python Package

The upshot is that there are too few resources in Chinese, but I've uploaded the package [listener_email](https://github.com/Cierra-Runis/listener_email) for use anyway.

But I was thinking that with most packages you `import listener_email{:py}` and then call functions with `listener_email.sent_email(){:py}`, rather than `from listener_email import sent_email, ListenerEmail{:py}` and then `sent_email(){:py}`...

No idea. I'll be lazy for now -
