---
date: '2025-03-25T23:34:26+08:00'
id: PFVARR
---

# Networking

Computer networking is fascinating, yet the way I was once taught made me loathe it, which is a sad thing. I like to start from reality, not from books.

Let's start with a table to see which network connections my devices support.

## Device List

|      Device      |            Model             |           Wired           |   Wi-Fi Generation    |                               Brief Notes                                |
| :--------------: | :--------------------------: | :-----------------------: | :-------------------: | :----------------------------------------------------------------------: |
|      Phone       |         [Redmi K70]          |             -             | Wi-Fi 7[^1], Wi-Fi 6E |                 MLO; MIMO 2×2; [Simultaneous dual-band]                  |
|      Phone       |     [iPhone 16 Pro Max]      |             -             |        Wi-Fi 7        |                                 MIMO 2×2                                 |
|    ~~Tablet~~    | ~~[iPad Pro 11-inch (3rd)]~~ |           ~~-~~           |     ~~Wi-Fi 6E~~      |            ~~2.4G, 5G [Simultaneous dual-band]; MIMO 80 MHz~~            |
|      Tablet      |   [iPad Pro 11-inch (M5)]    |             -             |        Wi-Fi 7        |                                 MIMO 2×2                                 |
|       Mac        |        [Mac mini M4]         |     RJ45 gigabit port     |       Wi-Fi 6E        |                                    -                                     |
|    ~~Laptop~~    |   ~~[Legion R7000P 2021]~~   |   ~~RJ45 gigabit port~~   |      ~~Wi-Fi 6~~      |                                    -                                     |
|     Desktop      |             DIY              |    1× RJ45 2.5 G port     |        Wi-Fi 7        |                                    -                                     |
|  Optical modem   |          H3-2sLite           | 4× RJ45 gigabit LAN ports |      Don't care       |                                    -                                     |
| ~~Main router~~  |    ~~[Ruijie RG-MA3063]~~    | ~~4× RJ45 gigabit ports~~ |      ~~Wi-Fi 6~~      |     ~~Up to 3000 Mb/s; MIMO 2×2; any of the four ports can be WAN~~      |
|   Main router    |       [Xiaomi AX3000T]       |   4× RJ45 gigabit ports   |        Wi-Fi 6        | Up to 574 + 2402 ≈ 3000 Mb/s; MIMO 2×2; any of the four ports can be WAN |
| Secondary router |         [Phicomm K2]         |  5× RJ45 100 Mb/s ports   |        Wi-Fi 5        |          Up to 1200 Mb/s; one of the five ports is fixed as WAN          |

[^1]: Wi-Fi 7 features will be enabled after an OTA update, to be pushed once approved by the relevant regulators

[Redmi K70]: https://www.mi.com/redmi-k70/specs
[iPhone 16 Pro Max]: https://support.apple.com/en-us/121032
[iPad Pro 11-inch (3rd)]: https://support.apple.com/en-us/111897
[iPad Pro 11-inch (M5)]: https://support.apple.com/en-us/125406
[Mac mini M4]: https://support.apple.com/en-us/121555
[Legion R7000P 2021]: https://item.lenovo.com.cn/product/1013207.html
[Ruijie RG-MA3063]: https://www.acwifi.net/21472.html
[Xiaomi AX3000T]: https://www.mi.com/xiaomi-ax3000t
[Phicomm K2]: https://product.yesky.com/product/977/977854/param.shtml
[Simultaneous dual-band]: #band-steering-and-simultaneous-dual-band

## Reference Information

A disclaimer up front: this article is for reference only. Please defer to the original sources.

### Converting Between Bits, Bytes, and Rates

- Conversions
  - 1 Byte = 8 bit
  - Telecommunications and similar fields
    - 1 KB = 1000 Byte
    - 1 MB = 1000 KB
    - 1 GB = 1000 MB
  - Computer storage
    - 1 KiB = 1024 Byte
    - 1 MiB = 1024 KiB
    - 1 GiB = 1024 MiB
- Common rates
  - 100 Mb/s = 12.5 MB/s = 11.921 MiB/s
  - 1000 Mb/s = 125 MB/s = 119.21 MiB/s
  - 10000 Mb/s = 1.25 GB/s = 1.164 GiB/s

Personally, I hate using bits instead of bytes to express rates. It's not intuitive at all. I hate the base-1000 system too.

### Wi-Fi Generations

The table below is from [Wikipedia](https://zh.wikipedia.org/wiki/Wi-Fi#%E4%B8%96%E4%BB%A3) (in Chinese):

| Wi-Fi Generation | IEEE Standard |   Year   |   Max Rate    | Bands GHz |
| :--------------: | :-----------: | :------: | :-----------: | :-------: |
|     Wi-Fi 4      |   [802.11n]   |   2009   |    75 MB/s    |  2.4, 5   |
|     Wi-Fi 5      |  [802.11ac]   |   2013   |   867 MB/s    |   5[^2]   |
|     Wi-Fi 6      |  [802.11ax]   |   2021   |   1.2 GB/s    |  2.4, 5   |
|     Wi-Fi 6E     |  [802.11ax]   |   2021   |   1.2 GB/s    |   6[^3]   |
|     Wi-Fi 7      |  [802.11be]   | 2024[^4] | 2.88 GB/s[^5] | 2.4, 5, 6 |
|     Wi-Fi 8      |  [802.11bn]   | ~~2028~~ |   12.5 GB/s   | 2.4, 5, 6 |

[^2]: Wi-Fi 5 only specifies operation in the 5 GHz band; operation in the 2.4 GHz band is specified by Wi-Fi 4

[^3]: Wi-Fi 6E is the industry name for Wi-Fi devices that operate in the 6 GHz band. It offers the features and capabilities of Wi-Fi 6, extended to the 6 GHz band

[^4]: The Wi-Fi Alliance began certifying Wi-Fi 7 devices in 2024, but as of January 2025, Wi-Fi 7 had not been officially ratified

[^5]: The value given by Chinese Wikipedia is out of date; English Wikipedia's is used instead

[802.11n]: https://en.wikipedia.org/wiki/IEEE_802.11n-2009
[802.11ac]: https://en.wikipedia.org/wiki/IEEE_802.11ac-2013
[802.11ax]: https://en.wikipedia.org/wiki/Wi-Fi_6
[802.11be]: https://en.wikipedia.org/wiki/Wi-Fi_7
[802.11bn]: https://en.wikipedia.org/wiki/IEEE_802.11bn

- All you need to note here is Wi-Fi 6, the generation we most commonly use today; Wi-Fi 7 belongs to fighting the wars of the future
- Besides, the 6 GHz band isn't open yet in mainland China - and possibly never will be 🤗

### Wi-Fi Rates

See [this video](https://www.bilibili.com/video/av787776505):

Max Wi-Fi rate = coding bits × code rate × number of effective subcarriers in the widest channel × symbols transmitted per unit time × number of spatial streams

Taking Wi-Fi 6 and Wi-Fi 7 as examples, their max rates are calculated as follows:

| Wi-Fi Generation | Modulation | Coding Bits | Code Rate | Bandwidth | Symbols per Unit Time | Spatial Streams | Max Rate  |
| :--------------: | :--------: | :---------: | :-------: | :-------: | :-------------------: | :-------------: | :-------: |
|     Wi-Fi 6      |  1024-QAM  |     10      |    5/6    |  160 MHz  |         73529         |    MIMO 8×8     | 1.2 GB/s  |
|     Wi-Fi 7      |  4096-QAM  |     12      |    5/6    |  320 MHz  |         73529         |    MIMO 8×8     | 2.88 GB/s |

- Most devices are MIMO 2×2, which corresponds to 300 MB/s and 720 MB/s
- For modulation, see [this video](https://www.bilibili.com/video/av113683137041105)

Actually, [the English Wikipedia article on Wi-Fi 6](https://en.wikipedia.org/wiki/Wi-Fi_6#Rate_set) has a table of max rates for a single spatial stream, which is more concise than the one on Chinese Wikipedia.

### Band Steering and Simultaneous Dual-Band

Band steering, also known as Smart Connect, requires devices that support ~~real-time~~ real simultaneous dual-band (RSDB) or simultaneous dual-band (SDB). It means the router turns on both the 2.4 GHz and 5 GHz bands at the same time and lets devices choose which band to connect to.

Anyway, it's dogshit, don't use it. And the terms are always getting mixed up with each other too. See this [Zhihu answer](https://www.zhihu.com/question/355416265/answer/891769324) for details; it's fine if you don't get it.

### Ethernet

|  Speed   | Informal Name | IEEE Standard |  Cable Type   | Max Distance |
| :------: | :-----------: | :-----------: | :-----------: | :----------: |
| 10 Mb/s  |  [10BASE-T]   |     802.3     | Twisted pair  |    100 m     |
| 100 Mb/s |   100BASE-T   |    802.3u     | Twisted pair  |    100 m     |
|  1 Gb/s  | [1000BASE-LX] |    802.3z     | Optical fiber |    5000 m    |
|  1 Gb/s  | [1000BASE-T]  |    802.3ab    | Twisted pair  |    100 m     |
| 2.5 Gb/s | [2.5GBASE-T]  |    802.3bz    | Twisted pair  |    100 m     |
|  5 Gb/s  |  [5GBASE-T]   |    802.3bz    | Twisted pair  |    100 m     |
| 10 Gb/s  |  [10GBASE-T]  |    802.3an    | Twisted pair  |    100 m     |

[10BASE-T]: https://en.wikipedia.org/wiki/10BASE-T
[1000BASE-LX]: https://en.wikipedia.org/wiki/Gigabit_Ethernet#1000BASE-LX
[1000BASE-T]: https://en.wikipedia.org/wiki/Gigabit_Ethernet#1000BASE-T
[2.5GBASE-T]: https://en.wikipedia.org/wiki/2.5GBASE-T_and_5GBASE-T
[5GBASE-T]: https://en.wikipedia.org/wiki/2.5GBASE-T_and_5GBASE-T
[10GBASE-T]: https://en.wikipedia.org/wiki/10_Gigabit_Ethernet#10GBASE-T

### Twisted Pair CAT

The table below is from [this video](https://www.bilibili.com/video/av459211809):

|   Spec   | Usual Shielding | Usual Gauge AWG | Bandwidth MHz | 100 Mb/s | 1 Gb/s | 2.5 Gb/s |  5 Gb/s  | 10 Gb/s |
| :------: | :-------------: | :-------------: | :-----------: | :------: | :----: | :------: | :------: | :-----: |
| [CAT-5]  |       UTP       |       24        |      100      |    🉑    |        |          |          |         |
| [CAT-5e] |       UTP       |       24        |      125      |    🉑    |   🉑   | Unstable | Unstable |         |
| [CAT-6]  |   UTP or STP    |       23        |      250      |    🉑    |   🉑   |    🉑    | Unstable |  55 m   |
| [CAT-6A] |       STP       |       23        |      500      |    🉑    |   🉑   |    🉑    |    🉑    |   🉑    |
| [CAT-7]  |      S/FTP      |       23        |      600      |    🉑    |   🉑   |    🉑    |    🉑    |   🉑    |
| [CAT-7A] |      S/FTP      |       22        |     1000      |    🉑    |   🉑   |    🉑    |    🉑    |   🉑    |

[CAT-5]: https://en.wikipedia.org/wiki/Category_5_cable
[CAT-5e]: https://en.wikipedia.org/wiki/Category_5_cable#Variants_and_comparisons
[CAT-6]: https://en.wikipedia.org/wiki/Category_6_cable
[CAT-6A]: https://en.wikipedia.org/wiki/Category_6_cable#Category_6A
[CAT-7]: https://en.wikipedia.org/wiki/Category_7_cable
[CAT-7A]: https://en.wikipedia.org/wiki/Category_7_cable#Category_7A

- Beyond CAT-6A, consider optical fiber

I found a twisted pair cable of my own with `AMPHENGKE CAT5E UTP 24AWG 4PAIR AWM 2835 60°C FT4 VERIFIED MADE IN CHINA 063 M` written on it. AMPHENGKE is the ~~obscure~~ brand, the spec is CAT-5e, the gauge is 24 AWG, the maximum temperature is 60 °C, FT4 is the CSA fire rating, VERIFIED means it has been verified, MADE IN CHINA is the place of origin, and 063 M is a length mark to make cutting easier.

## Interconnecting the Network

Let me say up front that network configuration is genuinely hard. The reference information above alone takes up a lot of space, and some related networking knowledge isn't even listed here. Besides, ideas are often just ideas, and when you actually try them out you'll still run into plenty of problems. My current home network isn't the result of careful deliberation, and some hard-to-solve problems - such as the spec of the cables embedded in the walls - can only be shelved for now, until I have the ability and the money to deal with them.

At home I currently have 1000 Mb/s fiber broadband. The fiber from outside is spliced to a pigtail and goes into the optical modem. The modem connects via a CAT-5e cable to the main router's LAN1 port, which automatically serves as the WAN port. The main router's LAN2 port connects to the secondary router's WAN port, and its LAN3 port connects to the RJ45 port of the [Mac mini M4](#device-list).

## Local Domain Names

The first thing to note is that when using a domain name to connect to your own machine, use `localhost`. Almost every device automatically binds it to `127.0.0.1` in IPv4 or `::1` in IPv6.

As mentioned in [Multi-Device Collaboration and Customization](./Multi-Device-Collaboration-And-Customize#file-transfer), changing IPs are a pain. A static IP solves this, but first, it requires you to have admin rights over the router; second, the router has to support static IPs; and then, once you move to another local network, you have to set it all up again. Local domain names don't have these problems.

How do you get the local domain name? On both macOS and Windows, just use the `hostname` command. The results are `Mac-mini.local` and `Cierra_Runis` respectively.

Of course, here are links on [reserved IP addresses](https://en.wikipedia.org/wiki/Reserved_IP_addresses) and [how IPv6 addresses are allocated](http://comeround.cn/article/ipv6-address.html); please look them up yourself. For [safety's sake](http://hello.fe80.cn/pages/ipv6/i6.html), don't publish any address other than reserved ones - since IPv6 allocation is strictly managed, your device's location can be looked up. When I checked my own, it was accurate down to the county level.

The table below comes from the `ifconfig` and `ipconfig /all` commands:

|       Device       |                IP                 |          Type           |
| :----------------: | :-------------------------------: | :---------------------: |
|      Mac mini      |         ☀️192.168.2.69/24          |   IPv4 LAN private IP   |
|      Mac mini      | 🌞fe80::8bc:15d5:9bc3:9771%en1/64 | IPv6 link-local address |
| Legion R7000P 2021 |         🌕192.168.2.75/24         |   IPv4 LAN private IP   |
| Legion R7000P 2021 | 🌝fe80::98b4:7a27:b5c0:d12f%18/64 | IPv6 link-local address |

- I don't know why it's %en1 here but %9 below. According to [Wikipedia](https://en.wikipedia.org/wiki/IPv6_address#Scoped_literal_IPv6_addresses_%28with_zone_index%29) and [RFC 4007](https://datatracker.ietf.org/doc/html/rfc4007#section-11.2), different operating systems use different naming.

For my own part, using the `ping` command on the Mac mini and the Legion R7000P 2021, with Clash Verge's virtual network adapter turned on and off, I got the following results:

|     OS      |     Domain Tested      | Domain Shown by ping |  Both Off   |     Both On     | Result |
| :---------: | :--------------------: | :------------------: | :---------: | :-------------: | :----: |
|    macOS    |         _Mac_          |       mac.lan        | 198.18.1.87 |   198.18.1.87   |   💢   |
|    macOS    |       _Mac.lan_        |       mac.lan        | 198.18.1.87 |   198.18.1.87   |   💢   |
|    macOS    |      _Mac.local_       |          -           |      -      |        -        |   💩   |
|   Windows   |         _Mac_          |       Mac.lan        |      ☀️      |        ☀️        |   💔   |
|   Windows   |       _Mac.lan_        |       Mac.lan        |      ☀️      | 198.18.0.69[^6] |  💢💢  |
|   Windows   |      _Mac.local_       |      Mac.local       |      -      | 198.18.0.70[^6] |  💢💢  |
|    macOS    |      ~~Mac-mini~~      |     mac-mini.lan     | 198.18.1.83 |   198.18.1.83   |   💢   |
|    macOS    |    ~~Mac-mini.lan~~    |     mac-mini.lan     | 198.18.1.83 |   198.18.1.83   |   💢   |
|    macOS    |   ~~Mac-mini.local~~   |    mac-mini.local    |  127.0.0.1  |    127.0.0.1    |   😄   |
|   Windows   |      **Mac-mini**      |    Mac-mini.local    |    🌞%9     |      🌞%9       |   🚀   |
|   Windows   |    **Mac-mini.lan**    |     Mac-mini.lan     |      -      | 198.18.0.71[^6] |  💢💢  |
| **Windows** |   **Mac-mini.local**   |    Mac-mini.local    |    🌞%9     | 198.18.0.72[^6] |  💢💢  |
|  **macOS**  |    **Cierra_Runis**    |   cierra_runis.lan   | 198.18.1.82 |   198.18.1.82   |   💢   |
|    macOS    |  **Cierra_Runis.lan**  |   cierra_runis.lan   | 198.18.1.82 |   198.18.1.82   |   💢   |
|    macOS    | **Cierra_Runis.local** |  cierra_runis.local  |     🌕      |       🌕        |   🚀   |
|   Windows   |    ~~Cierra_Runis~~    |     Cierra_Runis     |    🌝%18    |      🌝%18      |   😄   |
|   Windows   |  ~~Cierra_Runis.lan~~  |   Cierra_Runis.lan   |     🌕      | 198.18.0.73[^6] |  💢💢  |
|   Windows   | ~~Cierra_Runis.local~~ |     Cierra_Runis     |    🌝%18    |      🌝%18      |   😄   |

[^6]: Clash Verge causes the IP address to keep changing consecutively

- Strikethrough marks unnecessary tests; use `localhost` instead
- Bold marks important tests
- Italics mark tests that may not be reproducible on other local networks
- 💢: unusable 198.18.x.x range
- 💩: no connection whatsoever
- 💔: this domain name is the name shown in the router admin page's device list
- 💢💢: unusable 198.18.x.x range, and the two results differ
- 😄: "Why do you keep fussing over that local domain name of yours? So who's going to make up for this `localhost` I'm missing?"

To sum up, of the four results from the two most important tests, only one is usable. A bit awkward.

And the final result is clear: the domain name given by the Mac mini has to drop `.local` for Windows to use it, and for Windows it's the other way around - what is this, an extreme base trade?

### Differences in Local Domain Names Between Windows and macOS

On Windows, the `hostname` command gives the device name, which you can view and change under `Settings > System` - here I changed it to `Laptop`.

After a macOS update, `hostname` gives `Mac.lan`. From what I looked up, here's a table:

|           Command            |       Output        |                                      Notes                                       |
| :--------------------------: | :-----------------: | :------------------------------------------------------------------------------: |
|          `hostname`          |       Mac.lan       |                             `fastfetch` shows `Mac`                              |
|   `scutil --get HostName`    |  HostName: not set  |                                        -                                         |
| `scutil --get LocalHostName` |      Mac-mini       | Shown in `System Settings > Sharing`; the `.local` that follows can't be changed |
| `scutil --get ComputerName`  | 某不科学の Mac mini |                        Shown in `System Settings > About`                        |

Our final test results are:

|   OS    | Domain Tested  | Domain Shown by ping |     Both On      |
| :-----: | :------------: | :------------------: | :--------------: |
|  macOS  |     Laptop     |      laptop.lan      |        🌕        |
|  macOS  |   Laptop.lan   |      laptop.lan      |        🌕        |
|  macOS  |  Laptop.local  |     laptop.local     |        🌕        |
| Windows |    Mac-mini    |    Mac-mini.local    |       🌞%9       |
| Windows |  Mac-mini.lan  |     Mac-mini.lan     | 198.18.0.127[^6] |
| Windows | Mac-mini.local |    Mac-mini.local    | 198.18.0.129[^6] |

So the conclusion in the [Local Domain Names](#local-domain-names) section still holds.

One more note: in the device list on the router's admin page, the Windows device's name has become `Laptop`, while the Mac mini's is `Mac`.

Let's try `sudo scutil --set HostName 'Mac-mini.local'`, reboot the machine, and see what happens - the answer is that the test results don't change at all, while the first two outputs in the previous table both become `Mac-mini.local` - remember to clear it again with `sudo scutil --set HostName ''`.

## DDNS

So why limit ourselves to local domain names? Hello everyone, I'm DDNS, and today here's something you all want to see.

IPv6 solves the problems of IPv4, I'll skip that sort of bullshit. First, make sure your optical modem, router, and devices all support IPv6 and have it enabled, and that you can get an IPv6 address.

The DNS provider for this site, `note-of-me.top`, is [Alibaba Cloud](https://www.aliyun.com), which throws in a free DNS service that we can use to implement DDNS.

First we need to get an AccessKey ID and AccessKey Secret from Alibaba Cloud. I'll skip the specifics; in short, you need to finish setting up the [Alibaba Cloud CLI](https://www.alibabacloud.com/help/en/cli/installation-guide/).

::: code-group

```Bash [$HOME/.local/bin/ddns ~vscode-icons:file-type-agents~]
#!/bin/bash
set -euo pipefail

if ! command -v jq >/dev/null; then
echo "Error: 'jq' is not installed. You can install it with 'brew install jq' on macOS."
exit 1
fi

if ! command -v aliyun >/dev/null; then
echo "Error: 'aliyun' CLI is not installed. See https://github.com/aliyun/aliyun-cli for installation instructions."
exit 1
fi

# https://api.aliyun.com/document/Alidns/2015-01-09/AddDomainRecord

DOMAIN_NAME="note-of-me.top"
RR=$(scutil --get LocalHostName) # Use LocalHostName as prefix
RECORD_TYPE="AAAA"

IPV6_ADDR=$(ifconfig "$(route -n get -inet6 default | awk '/interface:/ {print $2}')" |
awk '/inet6/ && !/fe80/ {print $2}' |
grep -vE 'temporary|dynamic' |
head -n1)

if [ -z "$IPV6_ADDR" ]; then
echo "[$(date '+%F %T')] No IPv6 address available"
exit 1
fi

RECORD_INFO=$(aliyun alidns DescribeSubDomainRecords \
  --SubDomain "$RR.$DOMAIN_NAME" \
  --Type "$RECORD_TYPE")

RECORD_ID=$(echo "$RECORD_INFO" | jq -r '.DomainRecords.Record[0].RecordId // empty')
RECORD_IP=$(echo "$RECORD_INFO" | jq -r '.DomainRecords.Record[0].Value // empty')

echo "[$(date '+%F %T')] Current DNS: $RECORD_IP"

if [ -n "$RECORD_ID" ]; then
if [ "$RECORD_IP" = "$IPV6_ADDR" ]; then
echo "[$(date '+%F %T')] IPv6 ($IPV6_ADDR) no changed"
    exit 0
  fi
  echo "[$(date '+%F %T')] Updating $RR.$DOMAIN_NAME: $RECORD_IP => $IPV6_ADDR"
  aliyun alidns UpdateDomainRecord \
    --RecordId "$RECORD_ID" \
    --RR "$RR" \
    --Type "$RECORD_TYPE" \
    --Value "$IPV6_ADDR" >/dev/null
else
  echo "[$(date '+%F %T')] Creating $RR.$DOMAIN_NAME => $IPV6_ADDR"
  aliyun alidns AddDomainRecord \
    --DomainName "$DOMAIN_NAME" \
    --RR "$RR" \
    --Type "$RECORD_TYPE" \
    --Value "$IPV6_ADDR" >/dev/null
fi

```

<!-- </AccordionContent>
</AccordionItem>
<AccordionItem value='windows-ddns'>
<AccordionTrigger>Windows `~\.local\bin\ddns.ps1`</AccordionTrigger>
<AccordionContent> -->

```PowerShell [$HOME/.local/bin/ddns.ps1]
# Requires: aliyun CLI with an account already configured
# Modify the following parameters
$DomainName = "note-of-me.top"
$RR = $env:COMPUTERNAME  # or [System.Net.Dns]::GetHostName()
$RecordType = "AAAA"

# Get the IPv6 address
function Get-PreferredIPv6Address {
    # Get all candidate IPv6 addresses
    $candidates = Get-NetIPAddress -AddressFamily IPv6 |
        Where-Object {
            $_.AddressState -eq "Preferred" -and
            $_.IPAddress -notmatch "^fe80" -and
            ([System.Net.IPAddress]::Parse($_.IPAddress).GetAddressBytes()[0] -band 0b11100000) -eq 0b00100000
        }

    # Prefer addresses assigned by DHCP
    $target = $candidates |
        Where-Object { $_.PrefixOrigin -eq "Dhcp" -and $_.SuffixOrigin -eq "Dhcp" } |
        Select-Object -First 1

    if (-not $target) {
        # Otherwise pick an address assigned by RouterAdvertisement without a random suffix
        $target = $candidates |
            Where-Object { $_.PrefixOrigin -eq "RouterAdvertisement" -and $_.SuffixOrigin -ne "Random" } |
            Select-Object -First 1
    }

    if (-not $target) {
        Write-Host "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] ❌ No suitable IPv6 address found"
        return $null
    }

    Write-Host "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] ✅ Using IPv6 address: $($target.IPAddress)"
    return $target.IPAddress
}


# Get the current record
$ipv6Addr = Get-PreferredIPv6Address

$recordInfoRaw = & aliyun alidns DescribeSubDomainRecords `
    --SubDomain "$RR.$DomainName" `
    --Type "$RecordType"

if (-not $recordInfoRaw) {
    Write-Host "[$(Get-Date -f 'yyyy-MM-dd HH:mm:ss')] Failed to get record info"
    exit 1
}

$recordInfo = $recordInfoRaw | ConvertFrom-Json
$record = $recordInfo.DomainRecords.Record | Select-Object -First 1
$recordId = $record.RecordId
$currentIP = $record.Value

Write-Host "[$(Get-Date -f 'yyyy-MM-dd HH:mm:ss')] Current DNS: $currentIP"

if ($recordId) {
    if ($currentIP -eq $ipv6Addr) {
        Write-Host "[$(Get-Date -f 'yyyy-MM-dd HH:mm:ss')] IPv6 ($ipv6Addr) no changed"
        exit 0
    }

    Write-Host "[$(Get-Date -f 'yyyy-MM-dd HH:mm:ss')] Updating $RR.$DomainName\: $currentIP => $ipv6Addr"

    & aliyun alidns UpdateDomainRecord `
        --RecordId $recordId `
        --RR $RR `
        --Type $RecordType `
        --Value $ipv6Addr | Out-Null
} else {
    Write-Host "[$(Get-Date -f 'yyyy-MM-dd HH:mm:ss')] Creating $RR.$DomainName => $ipv6Addr"

    & aliyun alidns AddDomainRecord `
        --DomainName $DomainName `
        --RR $RR `
        --Type $RecordType `
        --Value $ipv6Addr | Out-Null
}

```

:::

## Back to the Past

Connect two devices directly with a network cable, and you have the simplest local network - for a tutorial, see [this video](https://www.bilibili.com/video/av424790900):

To keep Wi-Fi from affecting this experiment, first turn off Wi-Fi on the laptop and the Mac mini, then connect them with a CAT-5e cable. Then do some simple configuration:

|              Laptop               |             Mac mini              |
| :-------------------------------: | :-------------------------------: |
|         Windows Settings          |          System Settings          |
|        Network & internet         |              Network              |
|             Ethernet              |             Ethernet              |
|               Edit                |              Details              |
|           Select Manual           |          Configure IPv4           |
|           Turn on IPv4            |          Select Manually          |
| Set IP address to 192.168.1.**1** | Set IP address to 192.168.1.**2** |
| Set subnet mask to 255.255.255.0  | Set subnet mask to 255.255.255.0  |

This gives us the following local network topology:

```mermaid
graph LR
    L(Legion R7000P 2021<br/>IPv4 192.168.1.1)
    M4(Mac mini M4<br/>IPv4 192.168.1.2)

    L <-- "CAT-5e" --> M4
```

Since both devices' RJ45 ports and the CAT-5e cable support 1000 Mb/s, we can use [iperf3](https://github.com/esnet/iperf) to test the maximum transfer rate between them:

Start the server on the Mac mini with `iperf3 -s`, and connect to it from the laptop with `iperf3 -c 192.168.1.2`. The results are as follows:

<Accordion type='single' collapsible>
<AccordionItem value='iperf3-test'>
<AccordionTrigger>Forward test</AccordionTrigger>
<AccordionContent>

```PowerShell
PS > iperf3 -c 192.168.1.2
Connecting to host 192.168.1.2, port 5201
[  5] local 192.168.1.1 port 55591 connected to 192.168.1.2 port 5201
[ ID] Interval           Transfer     Bitrate
[  5]   0.00-1.01   sec   117 MBytes   976 Mbits/sec
[  5]   1.01-2.01   sec   113 MBytes   944 Mbits/sec
[  5]   2.01-3.01   sec   113 MBytes   945 Mbits/sec
[  5]   3.01-4.01   sec   112 MBytes   940 Mbits/sec
[  5]   4.01-5.01   sec   113 MBytes   949 Mbits/sec
[  5]   5.01-6.01   sec   113 MBytes   946 Mbits/sec
[  5]   6.01-7.01   sec   112 MBytes   948 Mbits/sec
[  5]   7.01-8.01   sec   113 MBytes   950 Mbits/sec
[  5]   8.01-9.01   sec   113 MBytes   944 Mbits/sec
[  5]   9.01-10.01  sec   113 MBytes   944 Mbits/sec
- - - - - - - - - - - - - - - - - - - - - - - - -
[ ID] Interval           Transfer     Bitrate
[  5]   0.00-10.01  sec  1.11 GBytes   949 Mbits/sec                  sender
[  5]   0.00-10.03  sec  1.10 GBytes   945 Mbits/sec                  receiver

iperf Done.
```

</AccordionContent>
</AccordionItem>
<AccordionItem value='iperf3-reverse-test'>
<AccordionTrigger>Reverse test</AccordionTrigger>
<AccordionContent>

```PowerShell
PS > iperf3 -c 192.168.1.2 -R
Connecting to host 192.168.1.2, port 5201
Reverse mode, remote host 192.168.1.2 is sending
[ 5] local 192.168.1.1 port 57949 connected to 192.168.1.2 port 5201
[ ID] Interval Transfer Bitrate
[ 5] 0.00-1.00 sec 113 MBytes 943 Mbits/sec
[ 5] 1.00-2.00 sec 113 MBytes 945 Mbits/sec
[ 5] 2.00-3.00 sec 113 MBytes 947 Mbits/sec
[ 5] 3.00-4.00 sec 112 MBytes 943 Mbits/sec
[ 5] 4.00-5.00 sec 113 MBytes 948 Mbits/sec
[ 5] 5.00-6.00 sec 113 MBytes 948 Mbits/sec
[ 5] 6.00-7.00 sec 113 MBytes 948 Mbits/sec
[ 5] 7.00-8.01 sec 113 MBytes 948 Mbits/sec
[ 5] 8.01-9.01 sec 113 MBytes 948 Mbits/sec
[ 5] 9.01-10.01 sec 102 MBytes 851 Mbits/sec

---

[ ID] Interval Transfer Bitrate
[ 5] 0.00-10.01 sec 1.09 GBytes 937 Mbits/sec sender
[ 5] 0.00-10.01 sec 1.09 GBytes 937 Mbits/sec receiver

iperf Done.
```

</AccordionContent>
</AccordionItem>
</Accordion>

Speeds in both directions are above 936 Mb/s = 117 MB/s, absolutely perfect 🥵. And I have to say, Wi-Fi is so much more complicated than twisted pair. Plug in a twisted pair cable and you get nearly full speed, whereas Wi-Fi...

## Recommended Software

- [WiFiman Desktop](https://ui.com/download/app/wifiman-desktop)

## Notes

- Don't turn on [band steering](#band-steering-and-simultaneous-dual-band) on your router, as mentioned earlier
- A proxy affects the maximum speed. For example, my proxy plan tops out at 25 MB/s, so as soon as traffic goes through the proxy, it's capped below that

## Topology

```mermaid
graph TD
    P(Redmi K70)
    T("iPad Pro 11-inch (M5)")
    L(Legion R7000P 2021)
    M4(Mac mini M4)

    C(H3-2sLite)
    X(Xiaomi AX3000T)
    F(Phicomm K2)
    CCTV(Security camera)
    G((Gigabit network))

    G -- "Optical fiber" --> C
    C -- "CAT-5e" --> X
    X -. "Wi-Fi" .-> P & T & L
    X -- "CAT-5e" --> F & M4
    X -- "CAT-5e + POE power" --> CCTV
```
