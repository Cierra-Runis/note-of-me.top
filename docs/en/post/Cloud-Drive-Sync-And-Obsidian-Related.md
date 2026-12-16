---
date: '2023-01-02T23:58:49+08:00'
id: TPUGYY
---

# Cloud Drive Sync and Obsidian

A while ago, in some livestream, I saw someone writing Markdown in what looked like yet another shiny new thing, so out of curiosity I downloaded [Obsidian](https://obsidian.md). After seeing that the official sync was expensive as hell, I complained about it in the chat and got the tip that you can set up syncing yourself. And so, time to put iCloud to use~

## iCloud and Obsidian

Specifically, Apple has released an official [cloud drive sync tool](https://www.microsoft.com/store/productId/9PKTQ5699M62) for Windows. Once it's installed and you've logged in, an iCloud Drive entry appears on your computer, synced with the Files app on the iPad. If you choose to create a vault in iCloud in Obsidian on the iPad, the Obsidian folder then shows up in iCloud Drive, and app settings as well as file creation, modification, and deletion all sync quickly. Of course, it's not impossible for iCloud to act up now and then and leave your files hanging there 😡.

Personally, I think the CNY 6 I pay for iCloud every month is totally worth it. Cheap and good is what worth it means - so this storage can't go to waste. I uploaded the pictures, music, and files I'd been hoarding on my computer, which took some pressure off a machine already bloated with all the development tools I'd installed.

> [!TIP] 2025-01-05 21:51:25 Addendum
>
> I've since switched to Google Drive and given up on Obsidian

Oh, and I'd originally thought it'd be convenient to upload some of my "private files" too, but since **the gods are watching three feet above your head**, the iron fist could still come down on Guizhou-on-the-Cloud (the company that runs iCloud in mainland China, 云上贵州), so I turned to another cloud drive.

## Google Drive

Google Drive can't be accessed directly, for reasons that those who know, know, which makes it a fine place to keep "private files". After all, when I'm appreciating these things, I'm also using technical means to look things up on Wikipedia, and taking notes in GoodNotes, which is especially good on the iPad. So I set GoodNotes' backup drive to Google Drive too~

## OneDrive with MaterialFiles and FolderSync

So far I've mainly focused on syncing files between iPad and Windows, but clearly the Android camp has something to say as well.

I play [osu!](https://osu.ppy.sh). It has the official [stable](https://osu.ppy.sh/home/download) version, the [lazer](https://osu.ppy.sh/wiki/en/Help_centre/Upgrading_to_lazer) version, the [mfosu](https://github.com/MATRIX-feather/osu) version that [MATRIX-夜翎](https://space.bilibili.com/305637715) forked from lazer and maintains, and the [osu!droid](https://github.com/osudroid/osu-droid) version, which has been slacking off without an update for ages and if this goes on one of these days I'm going to fork it and update it myself. Of these, I play stable on Windows and osu!droid on Android. One nice thing about them is that their file structures are compatible, so simply syncing the two `Songs` folders is enough.

> [!TIP] 2024-06-10 20:45:00 Addendum
>
> I've now switched to lazer on Windows, and lazer's beatmap file system is different, so simple syncing no longer works

But even such a simple plan turned out to be exhausting to carry out.

First I had to choose a cloud drive to sync with. iCloud doesn't support Android, and Google Drive requires those technical means, so I considered other options.

There's actually another approach here. I didn't go on with it because it made my head spin a bit, and it was also a little slow, but I'll make a note of it anyway. On bilibili you can also find videos introducing a piece of software called [Syncthing](https://syncthing.net). Its selling point is [P2P](https://en.wikipedia.org/wiki/Peer-to-peer), secure and fast (doubtful). Once two devices have added each other as friends and both have set a target folder, syncing starts as soon as they connect. Sadly, the connection was unstable on my end - and come to think of it, this doesn't really fit my use case, since it requires both to be online and successfully connected. So I gave up on it.

After going around in circles, it had to be Microsoft's OneDrive after all. In cmd, run:

```PowerShell
cmd /c mklink /d "D:\OneDrive\Songs" "D:\osu\Songs"
```

This creates a link so that a `Songs` folder shows up in `D:\OneDrive`, the OneDrive folder I set myself (I don't remember where the default one is). Step inside and, whoa, it's the stuff from `D:\osu\Songs`. That's the Windows side sorted.

The trouble is on the Android side. This is even crappier than iCloud not letting you choose arbitrary folders to sync: it doesn't even show up in the file manager -

> I should point out that file managers differ between Android phones, but starting with Android 13 they all need the low-level file manager to open the `data` folder. You can see the OneDrive drive in that low-level file manager, but it's not much use, since it can't manage arbitrary folders.

After a good deal of searching, I recommend [MaterialFiles](https://github.com/zhanghai/MaterialFiles) as the file manager and [FolderSync](https://play.google.com/store/apps/details?id=dk.tacit.android.foldersync.lite) as the file sync manager.

The former is an especially clean file manager in the [Material Design](https://m3.material.io) style. Its main features are:

- Direct access to the `data` folder
- Remote access over FTP
- A package as small as 8 MB, taking up no more than 20 MB

In short, it's really great~

The latter is a file sync manager that lets you choose any folder and supports a huge number of cloud services. I won't go into detail; just create a "folder pair" to sync files - although with my nearly twenty thousand files, it does struggle a bit.

## Conclusion

Apple's stuff is very convenient within its own family, and the good thing about Android is how customizable it is~ Windows, you say? Couldn't be better!
