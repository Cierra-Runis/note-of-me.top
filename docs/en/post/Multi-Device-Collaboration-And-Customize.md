---
date: '2025-03-25T01:45:57+08:00'
id: EBGSQV
---

# Multi-Device Collaboration and Customization

Hello everyone, today here's something you all want to see.

![otto](./image/otto.gif)

It's already very common for one person to own multiple devices. Here I'll share my own experience of multi-device collaboration.

## Device List

|      Device       |                Model                |                                                               Brief Notes                                                               |
| :---------------: | :---------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------: |
|       Phone       |             [Redmi K70]             |                                                         1× USB-C; Bluetooth 5.4                                                         |
|       Phone       |         [iPhone 16 Pro Max]         |                                                     1× USB-C 10 Gb/s; Bluetooth 5.3                                                     |
|    ~~Tablet~~     |    ~~[iPad Pro 11-inch (3rd)]~~     |                                             ~~1× Thunderbolt 4 with DP 1.4; Bluetooth 5.0~~                                             |
|      Tablet       |       [iPad Pro 11-inch (M5)]       |                                                1× Thunderbolt 4 with DP 1.4; Bluetooth 6                                                |
|      ~~Mac~~      |          ~~[Mac mini M2]~~          |                                 ~~2× Thunderbolt 4 with DP 1.4; 2× USB-A; 1× HDMI 2.0; Bluetooth 5.3~~                                  |
|        Mac        |            [Mac mini M4]            |                         Front: 2× USB-C 10 Gb/s; back: 3× Thunderbolt 4 with DP 1.4; 1× HDMI 2.1; Bluetooth 5.3                         |
|      Laptop       |        [Legion R7000P 2021]         |                      1× HDMI 2.1; 2× USB-C 10 Gb/s with DP 1.4, one with PD 100 W; 4× USB-A 5 Gb/s; Bluetooth 5.1                       |
| Bluetooth earbuds |          [AirPods Pro II]           |                                                         1× USB-C; Bluetooth 5.3                                                         |
|      Monitor      |      Titan Army P2SA2V 4K@144       | 1× DP 1.4 and 2× HDMI 2.1, all with DSC; 1× USB-C with DP 1.2 and PD 65 W, 1× USB-B, either one serving as upstream for 2× USB-A 5 Gb/s |
|     Keyboard      | AULA customized flagship F99 series |        1× USB-C, 1000 Hz polling rate; Bluetooth 5.0, 125 Hz polling rate; 2.4G wireless, 1000 Hz polling rate; 8000 mAh battery        |
|       Mouse       |         Logitech G502 HERO          |                                      Programmable button macros; dual-mode hyper-fast scroll wheel                                      |

[Redmi K70]: https://www.mi.com/redmi-k70/specs
[iPhone 16 Pro Max]: https://support.apple.com/en-us/121032
[iPad Pro 11-inch (3rd)]: https://support.apple.com/en-us/111897
[iPad Pro 11-inch (M5)]: https://support.apple.com/en-us/125406
[AirPods Pro II]: https://support.apple.com/en-us/111834
[Mac mini M2]: https://support.apple.com/en-us/111837
[Mac mini M4]: https://support.apple.com/en-us/121555
[Legion R7000P 2021]: https://item.lenovo.com.cn/product/1013207.html

### DIY Desktop

|     Part      |                         Model                         |
| :-----------: | :---------------------------------------------------: |
|      CPU      |                      AMD 9800X3D                      |
|  Motherboard  |            ASUS TUF GAMING X870-PLUS WIFI             |
|    Cooler     |                  VALKYRIE B360-GT VK                  |
|    Memory     |     Asgard 16 GB×2 Valkyrie II, Polar Night Black     |
|    Storage    |        Western Digital SN7100 M.2 PCIe 4.0 1TB        |
| Graphics card |           ASUS TUF GAMING [RTX 5070Ti] O16G           |
|     Case      |                 SAMA 境界 Lite, black                 |
| Power supply  |               ASUS ATS850G 巨齿鲨, Gold               |
|     Fans      | 橘击手 棱镜 4 PRO MAX, black, 3 reverse and 1 regular |

[RTX 5070Ti]: https://www.nvidia.com/en-us/geforce/graphics-cards/compare/#compare-50

## Reference Information

![DisplayPort-HDMI](./image/DisplayPort_HDMI.png)

|    USB Protocol    |             Former Names              | Bandwidth |
| :----------------: | :-----------------------------------: | :-------: |
| USB 2.0 Low-Speed  |                USB 1.0                | 1.5 Mb/s  |
| USB 2.0 Full-Speed |                USB 1.1                |  12 Mb/s  |
| USB 2.0 High-Speed |                USB 2.0                | 480 Mb/s  |
|     USB 5 Gb/s     | USB 3.0, USB 3.1 Gen 1, USB 3.2 Gen 1 |  5 Gb/s   |
|    USB 10 Gb/s     | USB 3.1, USB 3.1 Gen 2, USB 3.2 Gen 2 |  10 Gb/s  |
|    USB 20 Gb/s     |            USB 3.2 Gen 2×2            |  20 Gb/s  |
|    USB 40 Gb/s     |              USB 4 V1.0               |  40 Gb/s  |
|    USB 80 Gb/s     |              USB 4 V2.0               |  80 Gb/s  |

|      Parameter       | Full-Featured USB-C |   USB 40 Gb/s   |   USB 80 Gb/s   | Thunderbolt 3  |         Thunderbolt 4          |         Thunderbolt 5          |
| :------------------: | :-----------------: | :-------------: | :-------------: | :------------: | :----------------------------: | :----------------------------: |
|    Bandwidth Gb/s    |         10          |       40        |       80        |     20/40      |               40               |               80               |
|      PCIe Gb/s       |          -          |        -        |        -        |       16       |               32               |               64               |
|     External GPU     |    Not supported    |    Optional     |    Optional     |   Mandatory    |           Mandatory            |           Mandatory            |
|     PD charging      |   Optional 100 W    | Optional 100 W  | Optional 240 W  | Optional 100 W | Standard 100 W, optional 140 W | Standard 140 W, optional 240 W |
|   Reverse charging   |       4.5 W+        |     7.5 W+      |     7.5 W+      |     15 W+      |             15 W+              |             15 W+              |
|    Video protocol    |   Optional DP 1.4   | Optional DP 2.1 | Optional DP 2.1 |     DP 1.4     |             DP 1.4             |             DP 2.1             |
|     Video output     |       4K@120        |  4K@240, 8K@60  |     Dual 4K     |    Dual 4K     |            Dual 4K             |            Dual 8K             |
|      USB 4 spec      |     Compatible      |    Compliant    |    Compliant    |   Compatible   |           Compliant            |           Compliant            |
| Intel DMA protection |          -          |        -        |        -        |    Optional    |           Mandatory            |           Mandatory            |
| Cable certification  |          -          |        -        |        -        |   Mandatory    |           Mandatory            |           Mandatory            |

## Hardware Interconnection

Physically connecting all these devices took some real effort.

Even though [USB-C](https://en.wikipedia.org/wiki/USB-C) can unify the connector, it's murky which protocols each port actually supports. You have to search online for what every device's ports support, and you also need cables that can handle those protocols. What a pain.

Anyway, let me first explain how I put this setup together.

### Sharing a Keyboard and Mouse

First, I connected the laptop to the monitor with a USB-C to [DP](https://en.wikipedia.org/wiki/DisplayPort) cable, and the monitor displayed at 4K@144 as expected. Then I plugged the mouse and the keyboard's 2.4G receiver into the monitor's USB-A ports.

Here's where the problem came up. These two peripherals should've been connected to the laptop, since the DP protocol is able to carry bidirectional USB signals - anyway, I ran another USB-C to USB-B cable from the laptop and set the monitor to use USB-B as the upstream.

Next, I connected the monitor and the Mac with a USB-C male-to-male cable, and the monitor could display at a **dismal** 4K@60 - after asking customer service, I learned that the monitor's USB-C port supports 4K@60 at most.

For some reason, when the monitor switches from the DP source to the USB-C source, USB-C snatches the upstream role away from USB-B. In other words, that USB-C cable carries both the video signal and the USB signal.

In any case, the keyboard and mouse can now switch freely between the laptop and the Mac. What's more, the keyboard has four modes: Android, Windows, macOS, and iOS. You switch between them with the <KbdGroup><kbd>Fn</kbd><span>+</span><kbd>Q/W/E/R</kbd></KbdGroup> shortcuts, which is very convenient.

### Mac mini M4

After I upgraded to the Mac mini M4, the old HDMI 2.0 port became HDMI 2.1, which solves our earlier problem. Here I used a HiSilicon HDMI male-to-male cable that supports 8K@60 (backward compatible with 4K@240) to connect the Mac mini to the monitor, and the monitor displays at 4K@144.

Yes, if you use this cable with the laptop, the monitor can't display at 4K@144, only up to 4K@120. It seems [DSC (Display Stream Compression)](https://en.wikipedia.org/wiki/Display_Stream_Compression) isn't kicking in... That's still quite a high refresh rate, but I just want the full 144 Hz, so the laptop and the monitor can only be connected with the USB-C to DP cable.

Also, the monitor doesn't do that "snatching the upstream role" thing when switching sources; instead, it remembers the upstream port for each source separately. The laptop still uses USB-B as its upstream, while the Mac mini uses USB-C - one thing to note here is that the USB-C to USB-C cable connected to the Mac mini must be a charging cable, not a data cable. Otherwise the Mac mini outputs video from both the HDMI 2.1 port and the USB-C port, which is pretty comical.

### Sharing Audio

Let me call out the Mac's shitty design here: once a monitor is connected, you can't adjust the volume from the menu bar anymore. If you want to change it, you have to go press the monitor's buttons. Pure idiocy - apparently some people buy a Mac over a Windows device because of this, since Windows audio is supposedly lossy and that's why you can adjust the volume freely - colossal idiocy. So who's going to make up for this volume control I'm missing?

Anyway, I tried several pieces of software and none were satisfying, so I simply stopped the Mac from playing sound at all.

Right, the solution is to connect AirPods Pro to the Mac wirelessly, so adjusting the volume is just a swipe on the stem. Better still, AirPods Pro support audio streaming across Apple devices, meaning the Mac and the iPad can both be connected to the earbuds at once, and whichever one has sound gets played - wait a second? Why not both at the same time? Apple, you idiots 😅.

As for the laptop, since its volume can be adjusted freely, its speakers are OK. Connecting the earbuds works too, of course.

One more thing about Bluetooth earbuds: it was only after I started using AirPods Pro that I learned other devices can interrupt an existing connection between a device and the earbuds and take it over. All Bluetooth earbuds probably have this feature, though.

On an unrelated note, a Mac can mirror its screen to an iPad, and its mouse can move over to control the iPad (the two mean different things). I think that's genuinely impressive. ~~Don't you think it's really cool?~~

## Software Interconnection

### File Transfer

I highly recommend [LocalSend](https://github.com/localsend/localsend), meow! It's a file transfer app for all platforms, built with Flutter. Any devices on the same local network can send files to each other.

So why don't I use [SMB](https://en.wikipedia.org/wiki/Server_Message_Block) or [FTP](https://en.wikipedia.org/wiki/File_Transfer_Protocol)? Because they're too tedious. IP addresses change with the network environment, I still don't know which is which among hostname, username, domain, and password, and there's no unified interface across devices, so the learning cost is high.

Of course, if you insist on FTP, I recommend [MaterialFiles](https://github.com/zhanghai/MaterialFiles), which I introduced earlier in [Cloud Drive Sync and Obsidian](./Cloud-Drive-Sync-And-Obsidian-Related). It can start an FTP server on Android devices.

> [!TIP] 2025-01-05T19:11:42+08:00 Addendum
>
> You can actually configure your router to assign static IPs

### Mirroring Android to a Computer

I highly recommend [scrcpy](https://github.com/Genymobile/scrcpy), meow! It's a seriously impressive screen mirroring tool that supports wired connections - wireless too, it seems? When I first used it, it felt quite similar to [ADB](https://developer.android.com/tools/adb) - as well as mouse control, high refresh rates...

I won't go into detail. The one slight hurdle is that it has no GUI, though you can always look for a GUI that someone else has wrapped around it.

## Miscellaneous

Windows is far more fun to play around with than macOS. If [Wallpaper Engine](https://store.steampowered.com/app/431960/Wallpaper_Engine) had a macOS version, I'd wake up laughing. So most of what follows is about Windows.

### Dock

macOS has the Dock and Windows has the taskbar, but I don't want to "pin to taskbar" every single program. Luckily there's an app called [LightFrame](https://lightframe.vertillusion.xyz), one of whose widgets is a dock styled as the Minecraft hotbar. What a brilliant idea, so I use the hell out of it - but it has its shortcomings: the author doesn't open-source it and is also on the young side (?), so the code is probably a mess; the keep-at-bottom setting often stops working; it doesn't adapt to multiple monitors (drag it to an external monitor, and you won't see it anymore when you're only using the laptop); and it doesn't respond to [DPI](https://en.wikipedia.org/wiki/Dots_per_inch) changes - its size doesn't change when dragged between monitors.

The biggest problem is that I'd like to use it on macOS too, but it isn't supported at all.

Personally, I want to implement one myself once Flutter supports headless apps - apps that can run in the background without a GUI - and multi-view - support for zero windows, or more than one.

### Mouse Macros

Logitech mice support programmable button macros, that is, button mapping, on both Windows and macOS.

|      App       | Configuration                                                                                                                                                                                  |
| :------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Microsoft Edge | Tilting the wheel left and right does `Go Back` and `Go Forward`, that is, moving through browser history; the thumb's up and down buttons do `Reopen Tab` and `Close Tab`                     |
|   Minecraft    | The G Shift button attacks at intervals, which is very helpful for going AFK at mob farms                                                                                                      |
|    VS Code     | The G Shift button is mapped to F5 for easy debugging; the thumb's up and down buttons do `Go to Previous Position` and `Go to Next Position`, that is, moving through cursor position history |

There are lots and lots of ways to use it, and it's a big help.

### Global Tools

On Windows, I recommend [PowerToys Run](https://learn.microsoft.com/en-us/windows/powertoys/run) from [PowerToys](https://github.com/microsoft/PowerToys); on macOS, I recommend [Raycast](https://www.raycast.com).

What shortcut do I use to bring up the launcher? On Windows it's <KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Win</kbd><span>+</span><kbd>Alt</kbd><span>+</span><kbd>␣</kbd></KbdGroup>, and on macOS...

How should I know? The macOS key layout is so weird. After switching my keyboard to macOS mode, I swapped <kbd>Win</kbd> and <kbd>Alt</kbd>, and then in macOS settings I swapped <kbd>Command</kbd> and <kbd>Ctrl</kbd>, and only then did the macOS layout match Windows.

![macOS_shortcut](./image/macOS_shortcut.png)

Here, the macOS one is better done. It has lots of extensions - translation, dictionaries, ChatGPT chats, and so on, though some features require a paid subscription - lets you set a custom global shortcut for each feature, and has quite a pleasant interface - by comparison, the original look of the Windows one was so ugly that I didn't want to use it at all. It fills in many features macOS should've had in the first place.

Such as the clipboard on Windows with <KbdGroup><kbd>Win</kbd><span>+</span><kbd>V</kbd></KbdGroup>, the screenshot feature QQ provides with <KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Alt</kbd><span>+</span><kbd>A</kbd></KbdGroup>, and global search like Everything on Windows.

Oh right, let me talk about [Everything](https://www.voidtools.com/support/everything). It's a very powerful global search tool for Windows that finds results in an instant, and even supports regular expressions.

Its latest version, `1.5a (1.5.0.1366a)`, also supports dark mode. An absolute masterpiece!

### A Better Windows 11

A better Windows 11 is Windows 10. Windows 11 really is worse than Windows 10 in some places, and [ExplorerPatcher](https://github.com/valinet/ExplorerPatcher) is a tool that makes Windows 11 more like Windows 10. Some of its features:

- Switch freely between the Win 10 and Win 11 taskbars, with settings for combining labels, showing features, etc.
- Restore the Win 10 context menu and File Explorer command bar.
- Switch Start menu versions, disable recommendations, and open the All apps page automatically.
- Customize the app switcher, with Win 11, Win 10, Win NT, and other styles to choose from.

😤 Microsoft, take a good look at how developers are teaching you to do your job 😤

### Others

For more, see [this GitHub repository](https://github.com/Cierra-Runis/desktop_modified), where I share more customization tools.

## Topology

```mermaid
flowchart TD
    P("Redmi K70")
    T("iPad Pro 11-inch (M5)")
    L("Legion R7000P 2021")
    M4("Mac mini M4")

    A("AirPods Pro II")
    D("Titan Army P2SA2V 4K@144")
    K("AULA customized flagship F99")
    M("Logitech G502 HERO")

    L -- "USB-C to DP" --> D
    L -- "USB-C to USB-B" --> D

    M4 -- "HDMI 2.1" --> D
    M4 -- "USB-C" --> D

    D -. "USB-A 2.4G receiver" .-> K
    D -- "USB-A" --> M

    P & T & L & M4 -. "Bluetooth" .-> A
```
