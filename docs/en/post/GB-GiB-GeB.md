---
date: '2025-05-09T08:04:32+08:00'
id: CWOATN
---

# GB? GiB~ GeB!

## Introducing "GeB": A Clear Decimal Counterpart to GiB

We always recommend GeB over GB in decimal contexts.

## Background

When measuring digital storage, we often encounter **GB** and **GiB**, but their meanings differ significantly:

| Abbreviation | Fullname |         Bytes          |                                            |
| :----------: | :------: | :--------------------: | :----------------------------------------: |
|     GiB      | Gibibyte | $2^30 = 1,073,741,824$ |          IEC standard binary unit          |
|      GB      | Gigabyte | $10^9 = 1,000,000,000$ | SI decimal unit, but used very confusingly |

This leads to confusion: hard drive vendors label in **GB**, but operating systems show **GiB**, so users always feel "shortchanged".

## Proposal: Introduce **GeB**

To clear up the confusion between GB and GiB, we propose a new abbreviation: **GeB**, standing for **G**id**e**byte (decimal gigabyte). Together with **GiB**, which stands for **G**ib**i**byte (binary gigabyte), it forms a symmetrical and clear pair of units.

| Abbreviation | Fullname | Base |           Bytes            |
| :----------: | :------: | :--: | :------------------------: |
|     GeB      | Gidebyte |  10  | $(10^3)^3 = 1,000,000,000$ |
|     GiB      | Gibibyte |  2   | $(2^10)^3 = 1,073,741,824$ |

## Pronunciation Across Languages

Abbreviations like GB, GiB, and GeB can be confusing not only in meaning but also in pronunciation. Here's how some major language environments commonly handle them:

|      [BCP 47]       |   ~~GB~~   | <ins>GiB</ins> |   _GeB_    |           Method           |
| :-----------------: | :--------: | :------------: | :--------: | :------------------------: |
|    en (English)     | /dʒiːbiː/  |     /gɪb/      |   /gæb/    |       As a word[^1]        |
|     ge (Germân)     | Giga-Byte  |   Gibi-Byte    | Gide-Byte  |     Read the full name     |
|    ja（日本語）     |  ジービー  |      ギブ      |    ゲブ    |    Copied from English     |
| zh-Hans（简体中文） |    G-B     |     G-I-B      |    G-B     |        Spelled out         |
| zh-Hant（繁体中文） | 吉比（特） |   吉比（特）   | 格比（特） | Simplified/Traditional mix |

[BCP 47]: https://www.rfc-editor.org/info/bcp47

[^1]: GB is an [initialism](https://simple.wikipedia.org/wiki/Initialism); the others are [acronyms](https://simple.wikipedia.org/wiki/Acronym).

### Our Recommendation

We recommend that developers, technical writers, and system designers:

- Always use **GeB** for decimal values, to avoid the ambiguity of GB
- Explain through UI tooltips or documentation that 1 GeB = $10^9$ Bytes
- Present GiB/GeB as a pair in APIs and user interfaces for better consistency

## Beyond GeB: A Whole Family of Decimal Units

The same pattern can apply to other SI-prefixed units. Here's a proposed family of decimal units:

|   Decimal   |            |        |              |   Binary    |           |                 |
| :---------: | :--------: | :----: | :----------: | :---------: | :-------: | :-------------: |
|    Value    |  Fullname  |   SI   | **Proposal** |    Value    | Fullname  | **IEC 60027-2** |
| $(10^3)^1$  |  Kilobyte  | **k**B |   K**e**B    | $(2^10)^1$  | Kibibyte  |     K**i**B     |
| $(10^3)^2$  |  Megabyte  |   MB   |   M**e**B    | $(2^10)^2$  | Mebibyte  |     M**i**B     |
| $(10^3)^3$  |  Gigabyte  |   GB   |   G**e**B    | $(2^10)^3$  | Gibibyte  |     G**i**B     |
| $(10^3)^4$  |  Terabyte  |   TB   |   T**e**B    | $(2^10)^4$  | Tebibyte  |     T**i**B     |
| $(10^3)^5$  |  Petabyte  |   PB   |   P**e**B    | $(2^10)^5$  | Pebibyte  |     P**i**B     |
| $(10^3)^6$  |  Exabyte   |   EB   |   E**e**B    | $(2^10)^6$  | Exbibyte  |     E**i**B     |
| $(10^3)^7$  | Zettabyte  |   ZB   |   Z**e**B    | $(2^10)^7$  | Zebibyte  |     Z**i**B     |
| $(10^3)^8$  | Yottabyte  |   YB   |   Y**e**B    | $(2^10)^8$  | Yobibyte  |     Y**i**B     |
| $(10^3)^9$  | Ronnabyte  |   RB   |   R**e**B    | $(2^10)^9$  | Robibyte  |     R**i**B     |
| $(10^3)^10$ | Quettabyte |   QB   |   Q**e**B    | $(2^10)^10$ | Quebibyte |     Q**i**B     |

This way, the units are symmetrical and consistent and the rules are clear, making them easy to understand and remember.

> Note: In line with SI conventions, we use **k**B for $10^3$ bytes. Though **K**B is commonly seen, it's technically incorrect.

## Implementation & Adoption

To encourage adoption:

- Use **GeB** in developer tools, system interfaces, and file managers
- Educate users and contributors in project documentation about the difference between GiB and GeB
- Encourage open-source libraries to support config options like: `formatSize(value, { unit: 'GeB' })`

## Conclusion

It's time to give computing units a naming scheme that's clean, consistent, and easy to explain.

Let's make GeB the official decimal "twin" of GiB, and stop guessing how many bytes you really got.

**Clear units, starting now.**
