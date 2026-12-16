---
date: '2024-05-25T22:56:46+08:00'
id: TELMXD
---

# SwiftUI Usage Report

## The Swift Language

[Swift](https://developer.apple.com/swift) is a programming language developed by [Apple](https://www.apple.com) - unlike [a certain Hua-something's](https://www.huawei.com) so-called [ArkTS language](https://developer.huawei.com/consumer/cn/arkts), which is just [TypeScript](https://www.typescriptlang.org) in a new skin - and its range of use is also quite small: it's only used for developing for Apple's own products.

Swift is very similar to [Kotlin](https://kotlinlang.org), and has come up with some rather curious syntax, for example:

```Dart
// Dart
callFunction(parma1, (value) {
  final value2 = value * 2;
  print(value2);
});
```

When the last parameter is a function like this, it can be written as:

```Swift
// Swift
callFunction(parma1) { value in
  let value2 = value * 2
  print(value2)
}
```

Does the code look better? Sure it does, but the formatter won't automatically turn code into this nicer style, and when I want to write it this way, code completion won't complete it like this for me either. In the end it just wastes time.

I don't like Swift very much, for the following reasons:

1. You must use Xcode to use the Swift language
2. Xcode doesn't come with code formatting; you have to find a plugin yourself
3. Formatting styles are inconsistent
4. There's no hot reload (even Dart can hot reload without depending on Flutter)

While looking for Swift-related projects, I came across [InjectIII](https://github.com/johnno1962/InjectionIII), a project that enables hot reload for Swift. Why doesn't Apple add this?

> [!TIP] 2024-07-05 12:50:35 Correction
>
> Swift can be used on macOS, Linux, and Windows; see the [official documentation](https://www.swift.org/getting-started)
>
> Now I like Swift even more 🥰

## Xcode

I really want to complain: is this an IDE made for humans?

It's really hard to imagine that Xcode has no Internationalization. And why is the layout of those panels so user-hostile? Why is the file management view so suffocating?

I know that Xcode, like Android Studio, has a project view, but at least Android Studio lets you switch to a file view. Xcode, where's my option?

The `Preview` feature deserves praise, because SwiftUI doesn't support hot reload, so without even `Preview` it'd be all the more impossible to keep writing.

But this `Preview` loses state, so it still falls a bit short.

## SwiftUI

I'm going to curse your Documentation to hell. Can't you bear to part with a few examples? With nothing but text descriptions, how am I supposed to know how to use this component, function, or class?

`List` is also unfathomable. The docs don't mention that it automatically adds backgrounds and dividers to its children. I'm pondering.

There's a component as great as `LabeledContent`; how could you have the heart to let it gather dust? At first I always used `HStack { Label() Space() Text() }` to get something like Flutter's `ListTile`.

How nice it would be if there were a [component gallery](https://flutter.github.io/samples/web/material_3_demo) to show it all to you, like Flutter has. But there just isn't.

One thing to praise is its `Text` component, which lets you write Markdown directly and turns it into URL links:

```Swift
Text("[byrdsaron@gmail.com](mailto:byrdsaron@gmail.com)")
```

## Conclusion

So few resources. I'm so sad.

I'm using SwiftUI to write an app for creating handwriting fonts, and I need to learn about [Unicode](https://home.unicode.org), fonts, and glyphs, especially how to do this in SwiftUI, since it involves some fairly low-level functions and interfaces.

But resources are scarce as hell, the official docs are bare-bones as hell, and poor little me is sad as hell 😢.
