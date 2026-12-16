---
date: '2023-01-04T23:22:41+08:00'
id: GHDYWL
---

# A Small Issue with Symbolic Links

## Symbolic Links and Cloud Drive Sync

In my earlier article, [Cloud Drive Sync and Obsidian](./Cloud-Drive-Sync-And-Obsidian-Related), I mentioned:

> After going around in circles, it had to be Microsoft's OneDrive after all. In cmd, run:
>
> ```Bash
> mklink /d "D:\OneDrive\Songs" "D:\osu\Songs"
> ```
>
> This creates a link so that a `Songs` folder shows up in `D:\OneDrive`, the OneDrive folder I set myself (I don't remember where the default one is). Step inside and, whoa, it's the stuff from `D:\osu\Songs`. That's the Windows side sorted.

The command used there creates a symbolic link. The actual files live in the latter, `D:\osu\Songs`, while the former, `D:\OneDrive\Songs`, is a symbolic link pointing to the latter. Note that a `Songs` folder must not already exist at the former, otherwise the symbolic link can't be created.

This approach causes OneDrive to fail to correctly show whether files have been synced. The fix is to first move the files somewhere else, then right-click and delete the symbolic link:

> I looked up many methods online and none of them worked. There's a bug where, after deletion, you can't create a folder with the same name: the folder automatically gets a `2` suffix. It's like the thing never died and keeps haunting you.
>
> The fix is to rename the symbolic link to a string that's extremely unlikely to ever repeat (just mash the keyboard), and then right-click and delete it. After that, you can create a folder with the same name

Then move the files to the cloud drive and run `mklink /d "D:\osu\Songs" "D:\OneDrive\Songs"`, and you're done.

## Symbolic Links, VS Code, and Git

Following the steps above - the cloud drive stores the real data, and a symbolic link is used wherever it's needed - I changed the `_post` folder in my project to point to the `帖子` ("Posts") folder in iCloud. When I open the project folder in VS Code, there's a hint after the `_post` folder saying it's a symbolic link, and everything works as usual without any problems.

The problem shows up in Git syncing: after `git push`, what gets uploaded to GitHub is not the folder the symbolic link points to, but the symbolic link itself.

For me this doesn't matter, because I use `.release_tool/main.py` to build and publish to two repositories - one for the source files, and one for the built GitHub Pages site.
