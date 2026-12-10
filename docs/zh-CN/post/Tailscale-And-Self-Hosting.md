---
date: "2026-12-10T23:38:09+09:00"
id: FOGEGY
---

# Tailscale 与自托管

在 [多设备协同与自定义](./Multi-Device-Collaboration-And-Customize.md) 一章中我提到自己购买了 [Mac mini M4](./Multi-Device-Collaboration-And-Customize.md#mac-mini-m4)，后面也使用了 [Mac mini 来当我的 Minecraft 服务器](./SSH.md#奔向-ssh)，虽然最近也没有怎么玩 Minecraft 就是了 —— 倒是有玩新出的 [Minecraft Dungeons II](https://store.steampowered.com/app/1912410/Minecraft_Dungeons_II)。

自己其实不是很想往 Google Photos 存自己的照片和视频，以及想好好地利用这台 Mac mini，于是选择了自托管 [immich](https://github.com/immich-app/immich)。它几乎就是 Google Photos 的复刻，移动端用的还是我熟悉的 Flutter 写的😋，实在是深得我心。于是在今年哪月来着，将 Google Photos 里的全部东西下载后，转到了自托管的 immich 中。

当时给 Mac mini 配的还是 `note-of-me.top` 这个域名的二级域名，所以如果访问 `mac-mini.note-of-me.top` 的 443 HTTPS 端口的话，那么就访问到了自托管的 immich，这其实我也不乐意的，能不能给这台机子配多个域名呢？这样我就能不带端口地用干净的 URL 访问多个服务了呀。

[DDNS](./Network.md#ddns) 一节讲了怎么利用定时脚本往 DNS 解析商定期上传自己机子的 IP，这未免有些复杂。也是在折腾我这台 [GL-MT3600BE](https://gl-inet.com/products/gl-mt3600be) 时，见到有 Tailscale 这种工具，也就开始搭建自己的内网。

Tailscale 的登录方式一开始就惊艳（？）到了我，它的账号若是通过已有的 Google、Microsoft、GitHub、Apple 认证提供商登录，就不能再绑定其他的登录方法。为什么会这样设计呢🤔？

当时还以为 Tailscale 和 DDNS 一样只能做到一台机子一个域名 [^1]，结果它有叫作 [Tailscale Services](https://tailscale.com/docs/features/tailscale-services) 的功能，完全解决了我之前的那个问题 —— 其实就是反向代理啦。

[^1]: 严谨来说，我当然能往 DNS 解析里把多个二级域名都指向 Mac mini 的 IP，但重点应该还是我们 Mac mini 里面有什么服务（反向代理）通过域名分流。

于是严肃把所有 DDNS 相关的脚本和自动任务删掉，完全转向 Tailscale 了。

到现在，我的 Desktop 主机、Mac mini、Fedora Laptop、GL-MT3600BE 路由器、iPad Pro M5、iPhone 16 Pro Max、Redmi K70 都加入了 Tailscale 大家族😋。

是的，自托管只托管个 immich 怎么过瘾呢？于是 [OpenCloud](https://opencloud.eu)、[Open WebUI](https://openwebui.com) 和 [Lemonade](https://lemonade-server.ai) 全都整上了。

## OpenCloud

这应该是 [云盘同步及 Obsidian 相关](./Cloud-Drive-Sync-And-Obsidian-Related.md) 的后续了。immich 迁移完，自然会考虑完全抛弃 Google Drive 和 iCloud Drive，我的数据是不是能完全放在自己的机子上呢？

自托管 OpenCloud 之后，我就不需要焦虑 Google 云空间不足，iCloud 不够安全之类的事了，当然没有像 iCloud Drive 那样的抽风挂起。哦，OpenCloud 对多平台的支持也足够好，至少我用下来确实很顺心。唯一的不足，可能就是缺失翻译这点吧！

## Open WebUI 和 Lemonade

Open WebUI 托管在 Mac mini 上，Lemonade 则是 Desktop 主机上，因为 Mac mini 可能确实不够显存什么的。

但自托管 LLM 还是对硬件要求太高了，就我使用下来，完全没法做到商业 LLM 那么流畅。所以目前最多是玩具性质地托管在那里，自己也的确很少使用。

Open WebUI 是去年南京时期就接触过的东西，今年又出了什么新功能呢？后者则是 Ollama 的替代，Ollama 死妈了。

## 结尾

今年对计算机网络的理解可以说又进了一步吧，主要还是实用方面的认识。也期待未来能对底层有些新的认识就是了。

顺便插一句，我记得大学时期自己室友有帮我配 [ZeroTier](https://zerotier.com)，这好像和 Tailscale 的定位差不多？用来内网穿透？和 [Sakura Frp](https://natfrp.com) 一个性质？

嘛，那也是未来了解的事了，今天就告一段落咯😋。
