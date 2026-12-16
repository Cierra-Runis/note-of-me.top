---
date: '2024-11-03T12:57:45+08:00'
id: NIBYKQ
---

# SSH

## Onward to the Command Line

When was the first time you used the command line or saw a terminal? For most people, it was probably when writing their first C program.

For me it was in elementary school, when I used a `bat` file to start a Minecraft server. At the time I just thought, this interface is so ugly, all pitch-black - things are different now, so prettify it to your heart's content, meow.

A terminal is a window that displays a shell. As for shells, Windows has [cmd](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd), [PowerShell](https://github.com/PowerShell/PowerShell), and [Windows PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/what-is-windows-powershell); macOS and Linux have [Bash](https://www.gnu.org/software/bash); and Android can use [Termux](https://github.com/termux/termux-app), which is pretty much Linux too - for configuring Termux, see [this tutorial on installing, using, and configuring Termux](https://www.sqlsec.com/2018/05/termux.html) (in Chinese).

macOS and Linux are more closely related, and in any case both can use [Zsh](https://ohmyz.sh) instead of Bash as the shell. For configuring Zsh, see [this article](https://www.mintimate.cn/2021/02/05/configZsh).

Compared with Bash, Zsh can offer completion from command history. On Windows, this requires downloading [PowerToys](https://github.com/microsoft/PowerToys) and enabling its `Command Not Found` feature - it looks like command completion is actually a PowerShell feature, but anyway, it works fine once configured this way.

On macOS, the built-in terminal isn't all that "good-looking", so I switched to [iTerm2](https://iterm2.com). I'll skip the configuration.

## Onward to SSH

After buying a Mac mini, I wanted to do something else with it besides writing [SwiftUI](https://developer.apple.com/xcode/swiftui) - I can't get the hang of macOS; compared with Windows, there are always too many awkward spots in how it operates, so I'll probably keep Windows as my main development environment.

So I watched some videos and learned that a Mac mini can serve as a [software router](https://bulianglin.com/archives/openwrt.html), a [NAS](https://en.wikipedia.org/wiki/Network-attached_storage), a server... hey, a server.

As it happens, I've been playing Minecraft lately, and a Mac mini is a perfect fit for running a Minecraft server - really I just wanted to give it a try. Either way, it can take some of the load off this Windows laptop of mine: the Mac mini focuses on the logic, and the Windows laptop focuses on rendering.

This brings us to remote operation - it's not really "remote", since it's all within the local network, but - I once had a fit of madness and inexplicably bought an Alibaba Cloud server, without any idea why I needed one or how to use it. Anyway, I do remember the [SSH](https://en.wikipedia.org/wiki/Secure_Shell) connection step.

I won't go into the process of enabling SSH here. Let me talk about something else instead.

SSH supports passwordless login, which in short uses asymmetric encryption from [GPG](https://gnupg.org) - I'm actually especially interested in the mathematical properties of elliptic curves, but all the material I've found so far uses abstract algebra, with none of the traditional analytic-geometry kind of explanation.

> Encryption: encrypt with the public key, decrypt with the private key
>
> The public key is public. Anyone who has it can encrypt the information they want to send to the private key holder before sending it, and only the private key holder can decrypt it.
>
> Signing: encrypt with the private key, decrypt with the public key
>
> The public key is public. Anyone who has it can decrypt ciphertext encrypted with the private key. This process can't guarantee the confidentiality of a message, but it can guarantee the accuracy and non-repudiation of its source. In other words, if a ciphertext can be decrypted properly with the public key, that proves it must have been published by the private key holder and not by some third party, and the private key holder can't deny having published it.

## Onward to PowerShell

After setting up the SSH service on both Windows and macOS, I successfully connected remotely from Windows to macOS, and macOS can likewise connect remotely to Windows. But the default shell you land in after connecting is, of all things, cmd, which is honestly a bit of a joke.

- [Use PowerShell by default when connecting to Windows over SSH](https://learn.microsoft.com/en-us/windows-server/administration/OpenSSH/openssh-server-configuration#configuring-the-default-shell-for-openssh-in-windows)

- [WSL default directory](https://whlit.github.io/linux/wsl-default-dir.html)

With that configured, enjoy all the convenience SSH brings.

## BUG

Yes, when accessing macOS from Windows and using `ls/ll` to list a folder containing files with Chinese names, you get garbled text like this:

```Bash
➜  mods git:(main) ✗ ll
total 80440
-rw-r--r--  1 cierra_runis  staff   2.0M Oct 28 04:33 ???Fabric API???fabric-api-0.92.2+1.20.1.jar
-rw-r--r--  1 cierra_runis  staff   6.3M Oct 28 04:50 ???Kotlin ?????????fabric-language-kotlin-1.9.5+kotlin.1.8.22.jar
-rw-r--r--  1 cierra_runis  staff   533K Oct 28 05:15 ???Masa ????????????malilib-fabric-1.20.1-0.16.3.jar
...
```

The answer is to uncomment the following in `.zshrc`, so that `LANG` is fixed to `en_US.UTF-8`:

```Bash
# You may need to manually set your language environment
export LANG=en_US.UTF-8
```
