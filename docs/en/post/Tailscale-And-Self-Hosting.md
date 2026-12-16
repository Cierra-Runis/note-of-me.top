---
date: "2026-12-10T23:38:09+09:00"
id: FOGEGY
---

# Tailscale and Self-Hosting

In [Multi-Device Collaboration and Customization](./Multi-Device-Collaboration-And-Customize.md) I mentioned buying a [Mac mini M4](./Multi-Device-Collaboration-And-Customize.md#mac-mini-m4), and later I also [used the Mac mini as my Minecraft server](./SSH.md#onward-to-ssh). Not that I've been playing much Minecraft lately, though I have been playing the newly released [Minecraft Dungeons II](https://store.steampowered.com/app/1912410/Minecraft_Dungeons_II).

I never really wanted to keep my photos and videos on Google Photos, and I wanted to put this Mac mini to good use, so I decided to self-host [immich](https://github.com/immich-app/immich). It's practically a replica of Google Photos, and its mobile app is even written in Flutter, which I know well 😋. A project after my own heart. So, in whichever month of this year it was, I downloaded everything from Google Photos and moved it over to my self-hosted immich.

At the time, the Mac mini was still using a subdomain of `note-of-me.top`, so visiting `mac-mini.note-of-me.top` on HTTPS port 443 took you to my self-hosted immich. I wasn't too happy with that, actually. Couldn't I give this machine several domain names? Then I could reach multiple services through clean URLs, with no port numbers.

The [DDNS](./Network.md#ddns) section covered how to use a scheduled script to regularly upload my machine's IP to the DNS provider, which is a bit too complicated. It was while tinkering with my [GL-MT3600BE](https://gl-inet.com/products/gl-mt3600be) that I came across a tool called Tailscale, and so I started building my own private network.

Tailscale's login method wowed (?) me right from the start: if you sign in through an existing identity provider such as Google, Microsoft, GitHub, or Apple, you can't link any other login method to that account. Why would they design it like that 🤔?

At first I thought that Tailscale, like DDNS, could only do one domain name per machine [^1]. It turns out it has a feature called [Tailscale Services](https://tailscale.com/docs/features/tailscale-services), which completely solved the problem I had before. It's really just a reverse proxy.

[^1]: Strictly speaking, I could of course point multiple subdomains at the Mac mini's IP in DNS, but the point here is how the services on the Mac mini get routed by domain name (reverse proxying).

And so, with all due solemnity, I deleted every DDNS-related script and scheduled task and switched entirely to Tailscale.

By now, my desktop, Mac mini, Fedora laptop, GL-MT3600BE router, iPad Pro M5, iPhone 16 Pro Max, and Redmi K70 have all joined the big Tailscale family 😋.

Of course, how could self-hosting just immich be enough? So I went and set up [OpenCloud](https://opencloud.eu), [Open WebUI](https://openwebui.com), and [Lemonade](https://lemonade-server.ai) as well.

## OpenCloud

This is something of a sequel to [Cloud Drive Sync and Obsidian](./Cloud-Drive-Sync-And-Obsidian-Related.md). Once the immich migration was done, I naturally started thinking about ditching Google Drive and iCloud Drive altogether. Could I keep all of my data on my own machine?

With OpenCloud self-hosted, I no longer have to fret about Google storage running out or iCloud not being secure enough, and of course there's none of iCloud Drive's habit of randomly acting up and leaving files hanging. Oh, and OpenCloud's multi-platform support is good enough too; at least, it has been a real pleasure for me to use. Its only shortcoming is probably the missing translations!

## Open WebUI and Lemonade

Open WebUI is hosted on the Mac mini, while Lemonade runs on the desktop, since the Mac mini probably doesn't have enough VRAM and whatnot.

But self-hosting LLMs still demands too much of the hardware. In my experience, it can't get anywhere near as smooth as commercial LLMs. So for now it's hosted there as a toy at most, and I do indeed rarely use it.

Open WebUI is something I'd already tried last year, back in my Nanjing days. I wonder what new features it has gained this year? As for Lemonade, it's a replacement for Ollama. Ollama can go to hell.

## Closing

I'd say my understanding of computer networking took another step forward this year, mostly on the practical side. I look forward to learning something new about the lower layers in the future.

By the way, I remember a roommate helping me set up [ZeroTier](https://zerotier.com) back in college. Is it aimed at about the same thing as Tailscale? For NAT traversal? Is it the same sort of thing as [Sakura Frp](https://natfrp.com)?

Well, that's something to look into in the future. Let's call it a day here 😋.
