---
date: '2023-09-30T12:43:42+08:00'
id: HTOYGW
---

# React Native Usage Report

I was recently invited to take part in a campus programming contest run by Qiniu Cloud. I figured I could learn something from it, so I half agreed.

Last night, after the three of us had a brief chat, we said we should decide which framework to go with. There were just two directions - [React Native](https://reactnative.dev) and [Flutter](https://flutter.dev). The former is something I'd only heard of but never really looked into; the latter is something I've been learning since last November.

So after setting up a basic React Native environment yesterday, I went through tutorials today. But, well, the more I read, the more I felt React Native isn't good to use. Let me break it down.

## The Language Won't Do

First, React Native programs are written in JavaScript or TypeScript. The former, JavaScript, is what I consider the most unpleasant language - though PHP seems pretty trashy too. Its variable types are a complete shambles. Python has dynamic typing as well, but I only use Python for small stuff, and if you want me to develop an application with it... well, it's not like I haven't: WordCloud was written in Python, and the experience was awful too. On top of that, I really hate that it distinguishes between `==` and `===`. Implicit conversion is bad civilization.

As for the latter, TypeScript, I'll be blunt: I can't understand it!

In Python, you add type checking by putting a colon and a type after a variable. And importantly, even if you haven't added types to every variable, the program still runs; it's basically just a lint hint. But with TypeScript, if you write types, you have to write all of them, and the types aren't intuitive either. Back when I was learning React I wanted to switch to TypeScript and couldn't, and after that I lost most of my interest in React.

Now let's talk about Dart, the language Flutter uses. It's my favorite language of all the ones I've used.

![Most Used Languages](https://github-stats-extended-cierra-runis.vercel.app/api/top-langs/?username=Cierra-Runis&show_icons=true&title_color=ad80ff&icon_color=ff8000&text_color=9f9f9f&bg_color=22272E00&layout=compact&langs_count=10&border_radius=16&size_weight=1&count_weight=0&hide=cmake,c%2B%2B&exclude_repo=github-readme-stats,LiteLoaderQQNT,qweather_icons)

First, it's very much like Java, and I'd written Java programs for a while, so I picked it up quickly. And compared to Java, it has null safety checks: a variable can only be assigned `null` if its type is followed by a question mark.

Java, by contrast, has no such requirement, so it's prone to throwing null pointer errors. Dart's syntax is more concise than Java's, and the `new` keyword is no longer necessary. It also has dynamic types, so Dart has the benefits of dynamic typing too.

Second, I love its `extension` methods, which let you "inject" whatever convenience methods you need into an existing class such as `DateTime`. This is really great, and there's even a package on [pub.dev](https://pub.dev) that collects lots of `extension`s, which makes development much more convenient.

## The Framework Won't Do

### Package Management

React and React Native both churn out a gigantic `node_modules` folder. It's a really shitty design, but I won't rant too much about it. yarn and pnpm both exist to deal with this lousy thing; see [this blog post](https://gadzan.com/npm-yarn-pnpm).

One thing that bugs me about React Native is that there are too few components in its `core`. Even something like Navigation requires pulling in a package. I heard it used to be in `core` and was later split out... hmm...

Now for Flutter's package management. It has no external package manager to speak of. Either you settle it with a single `flutter pub add <package name>`, or you add a line `<package name>: <version>` to `pubspec.yaml` yourself. You can even leave out the version and just keep the colon there, and Flutter will fetch the latest compatible package on its own. Having it all taken care of for you feels so good.

So where do Flutter's packages go? On Windows, they're under `%LOCALAPPDATA%\Pub\Cache\hosted`, split into several folders by source, generally `pub.dev` and `pub.flutter-io.cn`. Inside the `pub.dev` folder you can see folders for different versions of many packages, and all added up, it doesn't even come to 2 GB.

```PowerShell
PS > "{0} MB" -f [math]::round((Get-ChildItem -Path "$env:LOCALAPPDATA\Pub\" -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB, 2)
1301.09 MB
```

The winner is obvious at a glance.

### Component Design

Class components in React and React Native are very similar to Flutter's components, but there's no clear distinction between components that manage their own state and stateless ones. In other words, they all inherit from `Component` and they all have a `state`; it's just a question of whether you use it.

The similarity is that the former's `constructor` corresponds to the latter's `initState`, and the former's `render` to the latter's `build`. The life cycles are very similar.

Flutter does split them into `StatelessWidget` and `StatefulWidget`. The former only requires you to override a `build` method, while the latter lets you override the entire life cycle.

### Modifying Components

This is something I really dislike: every modification to a component has to be configured in a set of key-value pairs far away from the component. It feels very disjointed.

I actually had the same feeling when I was learning HTML and CSS. Why do styles have to go in another file? Wouldn't it be more convenient to keep them right next to each other? There's no helping it: the web does it this way for historical reasons, and React is for the web too, so I can understand that. But React Native... once I learned that it doesn't run React inside a WebView on each platform, I couldn't understand it anymore.

On top of that, there are no lint hints for the `key`s in the configuration you write. When I hover over it, it won't tell me which properties of this component can be modified, which adds to the memory burden. And the `value`s are even more absurd: the vast majority are strings, all the same type. What if I make a typo? What if there's no code completion?

By comparison, configuring Flutter's components is much more comfortable. You just fill in the properties in the constructor, and lint shows the constructor's parameters and their types, along with examples via [Dart Doc](https://dart.dev/tools/dart-doc). Global theme configuration is possible too: `MaterialApp`, for example, has a `theme` property that gets applied to its subtree.

### How Components Behave Across Platforms

React Native claims one codebase runs on multiple platforms, but I find it falls short, with far too much of a gap between platforms. Take the circular loading indicator, for example: how can its size value only work on Android?

This is caused by the limitations of native components: on iOS there's no size value...

As for Flutter, it actually does have platform adaptation too. Some components that have been adapted for multiple platforms, such as `AlertDialog`, have an `adaptive` method, and there's no such thing as being "limited by native components".

### Navigation

I'm completely numb. I don't know if I've misunderstood, but does every component that goes into a route have to be reworked, and do you also have to register named routes in the root `Navigation` component?

Flutter has none of that fuss. You fill in the initial route - that is, the named route `"/"` - in the `home` property of `MaterialApp`, and then push unnamed routes with `Navigator.push`. Or, similar to React Native, you fill in named routes in `MaterialApp` and push them with `Navigator.pushNamed`.

It's so much more flexible than React Native.

## I Don't Know Enough

These are my own issues. Everything above is what I experienced after just one day with it, and some of these problems may well have had solutions for a long time.
