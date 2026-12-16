---
date: '2024-03-28T13:41:56+08:00'
id: YRJEQM
---

# React Native Usage Report (2)

It disgusted me, and I'm going to rant my heart out.

Lately I've been cramming React, Next.js, and React Native. Let me start with React Native.

## The Language Won't Do?

Over the past few months, I've come to know [TypeScript](https://www.typescriptlang.org) better and can basically use it now. Its destructuring, for one, is pretty fun. I also built a [VS Code extension](https://github.com/Cierra-Runis/based_vscode_extension) with TypeScript, and you could say it was only after this project that I warmed up to TypeScript.

As for its types, I still can't quite read them, especially when I want to know what a type really looks like, that is, when I'm digging through the source and have to jump around between lots of union types, which is quite a hassle. And as I've said before, [Dart](https://dart.dev) is very intuitive and not this convoluted - though I do actually want Dart to add union types.

Oh, one correction: I said earlier that Java has no null safety checks. That's not quite right, because newer versions of Java do have null safety, and I've also seen some Java code using the `@Nullable` annotation.

I'm not sure which Java version companies are using these days. Surely it's not still Java 8? My advice is to always keep up with the latest, whether it's a language or a framework. Why do they release updates? Because they've added new things, and those things were surely only added after proper discussion. And the things that get deprecated will be removed in the end, so not upgrading isn't an option. New versions also generally fix some bugs and improve performance, and the range of backward-compatible versions may shrink too. In short, updating is a good thing.

But the process also needs to be gradual, or it'll be painful when bugs appear. Take Windows upgrades: I don't even want it to update automatically.

## The Framework Won't Do?

### Component Design

I still have to criticize this: there are too few basic components, and writing layouts is a pain.

So I went looking for a component library and found [React Native Paper](https://reactnativepaper.com), which uses the [Material Design 3](https://m3.material.io) design. It doesn't have anything like Flutter's `Scaffold` either, but it's passable if you make do.

### Modifying Components

Styles indeed don't have to live in a separate folder; you can write them inline, and in React Native you often modify them through the `style` property. I'll bring up Tailwind CSS when I talk about Next.js.

Lint hints are indeed still not great, and some property names differ from the original CSS ones. I don't want to be worked to death.

### How Components Behave Across Platforms

I won't say much about this one. React Native does pretty badly here, but I'm only working on the Android side for now, so whatever.

### Navigation

Fuck your dead mother 😅, this is unusable as hell - I'm currently using the [@react-navigation](https://reactnavigation.org/docs/getting-started) package.

First, I still don't like named routes, and the same goes for Flutter. For one, it means route names are hardcoded strings, which makes refactoring a pain. For another, passing parameters loses any semblance of typing. How am I supposed to tell whether it has the parameter I want? Do I have to write `as` in every page (route, dialog) that takes parameters? And if I change a parameter's type, there won't be any hint at all on the `navigation.navigate` side.

Oh, and the type of this `navigate` function itself seems to be off. For some reason it asks for `never`, while I need to pass in a string and the parameters for the page. But it's only a lint error sitting there; it still works.

Then there's the thing that Flutter calls an `AppBar` - who asked you to automatically slap one onto the screen of every route? But then I got confused again: oh right, so I have to write the `AppBar` myself, yeah? Well, React Native Paper has something called `Appbar`, nice... wait, the back button isn't implemented automatically, because the two packages have nothing to do with each other. In other words, I'd also have to write my own `AppBar` component that checks whether there's a route above it and, if so, implements the button automatically the way Flutter does.

The only upside is that the transition animation between pages looks quite nice, because the animation is Android's own, since navigation uses the native one.

## Debugging Tools Are Inconvenient

Yes, today I'm opening a third section to keep ranting about React Native.

I develop with VS Code and React Native Cli, along with an extension developed by Microsoft.

The first disgusting part is launching. You can't launch with <kbd>F5</kbd> (or rather, I don't know how to configure it); you have to press <KbdGroup><kbd>Ctrl</kbd><span>+</span><kbd>Shift</kbd><span>+</span><kbd>P</kbd></KbdGroup> and pick it from the palette. That's tolerable, but what came next left me dizzy: VS Code doesn't enter debug mode - the status bar at the bottom doesn't turn yellow, which means it has no VS Code Debugger. Seriously? (I just found an [article](https://blog.logrocket.com/debugging-react-native-vs-code) that says there's an extension for it. I'll add to this after I've tried it)

When something goes wrong, I don't know where exactly the error is, and the cursor doesn't automatically jump to the offending code,

And I can't hot restart this thing; I can only reload VS Code and launch again - the same goes for hot reload: a lot of the time I don't even know whether it has updated, especially after a bug, when the screen just stays black and I have to restart it myself.

## Closing

In short, it's exhausting to write. Compared with Flutter, React Native has no great advantage in layout, navigation, programming language, or debugging tools - its biggest advantage may be riding on React's coattails: "developers familiar with web frontend development can enter mobile app development with very little learning". But React, well, let it stick to web development. It really isn't suited to mobile apps.

PS: There may be a third installment of this report.
