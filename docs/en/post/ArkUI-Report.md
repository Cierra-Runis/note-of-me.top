---
date: '2024-07-01T19:31:29+08:00'
id: LVYMSF
---

# ArkUI Usage Report

Hello everyone, today here's something you all _don't_ want to see.

## ArkTS Language

> [ArkTS](https://developer.huawei.com/consumer/cn/arkts) is the application development language for the Harmony ecosystem.
>
> Building on the basic syntax of [TypeScript](https://www.typescriptlang.org), ArkTS further strengthens static checks and analysis. This allows for the detection of more errors during the development phase prior to program execution, thereby enhancing code robustness and achieving better runtime performance.
>
> It also provides capabilities such as a declarative UI paradigm and state management support, letting developers build high-performance applications in a more concise and natural way.

This is what the official website says, but all I can say is, ugh. Maybe HUAWEI just doesn't have the capability to create a language of its own, so they ended up turning TypeScript into a Frankenstein's monster stitched together with Swift, or rather Kotlin. Some of the syntax annoys me, such as anonymous functions needing `.bind(this)`, or having to bring in `this` even in template strings with backticks `` const str = `Show: ${another} value` ``. That must be due to limitations in the language implementation.

Similarly, I don't like ArkTS:

1. You must use DevEco Studio to use the ArkTS language.
2. The output of DevEco Studio's built-in code formatter is a pile of crap:

   ```TypeScript
   .toolBar({ items: [
     { value: "Plunger", icon: "house", action: () => {
     } },
     { value: "Intelligent", icon: "house", action: () => {
     } },
     { value: "Shop", icon: "house", action: () => {
     } },
     { value: "Me", icon: "house", action: () => {
     } },
   ]
   })
   ```

   Unbearable to look at, right? Did they learn all of this from Xcode?

3. Inconsistent formatting style, just like Swift. Add a few line breaks and spaces and the formatting result changes. I don't dare imagine what it'd be like with multiple people collaborating.
4. No hot reload, but it does provide a `Preview` feature like SwiftUI - because without even a `Preview` feature, given that DevEco Studio doesn't even support emulators, you could forget about HarmonyOS development unless you had a HarmonyOS device.

## DevEco Studio

Holy crap, isn't this our good old Android Studio? Wait, no, isn't this our good old IntelliJ IDEA? Remember to credit the source next time you release.

The truth is they just don't have the capability to develop their own IDE, so they chose to "build upon the open-source IntelliJ IDEA Community edition". It was the right choice, but the result, let's just say, leaves a lot to be desired.

First is the code formatting issue, which I've already covered above, so let me talk about something else.

There are way too few plugins. Since my most commonly used code editor is VS Code - actually in my mind this thing is pretty much equivalent to an IDE - I naturally want to use VS Code keybindings. Both IntelliJ IDEA and Android Studio have VS Code KeyMap plugins that can import keybindings from VS Code, but DevEco Studio just doesn't have it.

Does HUAWEI not have anyone using VS Code at all... Wait, Xcode doesn't have it either. Case solved.

Code completion is a pile of crap, done extremely badly. It feels like the code completion doesn't consider the context at all - that is, what type of thing should be filled at the cursor's current position, what can be filled by default - to suggest completion content. In contrast, original TypeScript's code completion in VS Code is the opposite extreme, overly dependent on context to the point where sometimes the result I want isn't in the completion suggestions.

Localization is inadequate. You'd think software from a Chinese company would do better at localization, but many places aren't translated - some might say an all-English interface is better, developers should get more exposure to English, but, ~~I don't understand English~~ I'd just rather stay in a more familiar environment.

## ArkUI

Did you also copy your documentation from Apple? Why do ArkUI, SwiftUI, Jetpack Compose, and XML-based Android documentation all look the same?

So that tutorial books have room to survive, is that it?

The UI in the official getting started tutorial is way too ugly, or is this just what Harmony Design is? Actually, I don't even know if this counts as Harmony Design, because it's really ugly.

How am I supposed to use icons? Do I really have to download a bunch of SVGs and then use them as resource files? HarmonyOS has its own icon library, so couldn't it be better integrated with ArkTS, the way Flutter and SwiftUI do it?

OK, I see there's `Symbol`, but same thing again: where's the sample code? I did find the sample code later, but if you ask me to find it again now, I really don't know where I dug up that sample code from.

```TypeScript
SymbolGlyph($r('sys.symbol.ohos_trash'))
  .fontWeight(FontWeight.Lighter)
  .fontSize(96);
```

```TypeScript
Text() {
  SymbolSpan($r('sys.symbol.ohos_trash'))
    .fontWeight(FontWeight.Normal)
    .fontSize(96)
}
```

What the hell, why don't I have `SymbolGlyph` and `SymbolSpan`? Is there a version requirement? Remember to say so next time.

There's also no component Gallery to showcase the default component styles of Harmony Design. Don't copy Apple here, you can do better than that!

## Conclusion

Exhausting.
