---
date: '2024-07-10T15:48:00+08:00'
id: MVYPGA
---

# ArkUI Usage Report (2)

I'm not in the mood to say anything nice, because HarmonyOS's ArkUI is a pure, unadulterated pile of crap.

If I were to rank the frontend frameworks (in the broad sense) I've worked with so far:

| Rank |    Framework    |                                            Remarks                                            |
| :--: | :-------------: | :-------------------------------------------------------------------------------------------: |
|  1   |     Flutter     |                                        Fully deserved                                         |
|  2   |     SwiftUI     | Aside from docs without examples and unpleasant code formatting, the framework itself is fine |
|  3   |     Next.js     |                                      The god of frontend                                      |
|  4   |    Electron     |          The god of desktop, but I don't like everything being a browser in a shell           |
|  5   |  React Native   |                 Page routing is a hassle, and the dev tools are inconvenient                  |
|  6   | Jetpack Compose |                                         Half-finished                                         |
|  7   |      ArkUI      |                                           Defective                                           |

How braindead is its IDE? It can't even display variable types correctly, which is the bare minimum. The linter is a complete mystery and does nothing at all, code completion is utterly crippled, and there isn't even a Code Fix.

Anyone who can proudly go on about how awesome this pile of crap is has eaten so much shit that they've forgotten what food tastes like.

As for state management, they couldn't even copy it properly! Take the simplest case of a parent component passing parameters to a child: when the parent's state changes, the child isn't affected, and you have to add an extra `@Link` annotation to the child's parameter. So if my child component depends on lots of parameters, do I have to add `@Link` to every one of them? And doesn't that just drive the amount of [boilerplate code](https://en.wikipedia.org/wiki/Boilerplate_code) right back up?

I have zero faith in ArkUI's future. May it drop dead soon.
