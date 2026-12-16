---
date: '2022-11-19T13:13:13+08:00'
id: QWZRNF
---

# Flutter Usage Report

## Introduction to Flutter

[Flutter](https://flutter.dev) is a mobile app development framework launched and open-sourced by Google, with a focus on being cross-platform, high-fidelity, and high-performance. Developers can build apps in Dart, with one codebase running on both iOS and Android. Flutter provides a rich set of components and interfaces, and developers can quickly add native extensions to Flutter.

Here are some commonly used resources:

|                    Documentation                    |                                                        Articles                                                         |
| :-------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: |
|       [Official website](https://flutter.dev)       | [Flutter best practices and coding guidelines](https://ducafecat.com/blog/flutter-best-practices-and-coding-guidelines) |
|  [Official English docs](https://docs.flutter.dev)  |        [Adapting to the iPad's large screen & multiple Flutter engines](https://zhuanlan.zhihu.com/p/589939547)         |
|  [Official Chinese docs](https://flutter.cn/docs)   |                     [Using android:elevation in detail](https://www.python100.com/html/91048.html)                      |
|      [Official package site](https://pub.dev)       |          [What Flutter's elevation property name means](https://blog.csdn.net/gaoyp/article/details/123126394)          |
| [Flutter in Action](https://book.flutterchina.club) |                        [How to set elevation in Android](https://www.jianshu.com/p/09959db18a4b)                        |
|                                                     |                             [Pattern matching](https://juejin.cn/post/7304930607133655059)                              |

|                   Tools                   |                            Packages                            |
| :---------------------------------------: | :------------------------------------------------------------: |
| [Json to Dart](https://jsond.bytex.space) | [Image caching](https://pub.dev/packages/cached_network_image) |
|                                           |  [BasedWidget](https://github.com/Cierra-Runis/based_widget)   |
|                                           |    [QWeatherIcons](https://pub.dev/packages/qweather_icons)    |

## Simplifying Imports with index.dart

In `lib/index.dart`, `export` the `index.dart` file of every subfolder, each of which in turn `export`s all the `*.dart` files in that folder other than itself.

In all `*.dart` files, including `main.dart`, use `import 'package:<project name>/index.dart';{:dart}` wherever at all possible to simplify imports.

Likewise, when you want to bring in an external package, you just need to do it in `lib/index.dart`. Of course, class names from different packages sometimes conflict. In that case, `import` the package separately where it's needed, or restrict it with the `hide` or `show` syntax. Here's a concrete example:

```Dart
/// index.dart under each route
export 'main.dart';
export 'pages/index.dart';
export 'widgets/index.dart';

/// Flutter-related
/// [RefreshCallback] conflicts with `export 'package:flutter/material.dart'`; the two are similar
export 'package:flutter/cupertino.dart' hide RefreshCallback;
export 'package:flutter/services.dart'
    show DeviceOrientation, SystemChrome; // Device services
/// [Badge] conflicts with `export 'package:badges/badges.dart'; // Badge notifications`; I want to use the external package
export 'package:flutter/material.dart' hide Badge;
export 'package:flutter/gestures.dart';

/// Dart-related
export 'dart:async' show Timer, StreamSubscription;
export 'dart:convert';
export 'dart:io';
export 'dart:ui' show ImageFilter;

/// External packages
export 'package:badges/badges.dart'; // Badge notifications
/// [Interval] conflicts with `package:flutter/src/animation/curves.dart`; the two are structured completely differently, but I don't need the one in the external package
export 'package:dart_date/dart_date.dart' hide Interval; // Date utilities
/// [Text] conflicts with `export 'package:flutter/material.dart`; the two are structured completely differently, but I don't need the one in the external package
export 'package:flutter_quill/flutter_quill.dart' hide Text; // Rich text
```

## Version Code Build Issue

Flutter uses `android/app/build.gradle` to package APKs, which brings in `flutter.gradle` and points to `flutter.groovy`.

Around line `993` of `flutter.groovy`:

```Groovy
if (shouldSplitPerAbi()) {
    variant.outputs.each { output ->
        def abiVersionCode = ABI_VERSION.get(output.getFilter(OutputFile.ABI))
        if (abiVersionCode != null) {
            output.versionCodeOverride =
                abiVersionCode * 1000 + variant.versionCode
        }
    }
}
```

As we know, Flutter checks whether the `'split-per-abi'` [flag](https://oclif.io/blog/2019/02/20/cli-flags-explained) is used. If so, it picks a version from `ABI_VERSION`, multiplies it by `1000`, and adds the build number. For the official explanation, see [this link](https://developer.android.com/studio/build/configure-apk-splits).

We just need to change the `ABI_VERSION map` as follows:

```Groovy
private static final Map ABI_VERSION = [
    (ARCH_ARM32)        : 0,
    (ARCH_ARM64)        : 0,
    (ARCH_X86)          : 0,
    (ARCH_X86_64)       : 0,
]
```

**_Note that if you update Flutter, you'll need to modify this `flutter.groovy` file again_**

## Flutter Apps Can't Be Debugged on Vivo Phones

After upgrading a Vivo phone to Origin3, I found that debugging a Flutter app gets stuck on the launch screen without any error. See this [GitHub issue](https://github.com/flutter/flutter/issues/117019) for details; what follows is condensed from [this link](https://blog.csdn.net/qq910689331/article/details/128790897).

The answer is that Vivo has gone off its rocker and hides even the logs. We need to give the `IMEI 1` number to Vivo for authorization

1. Enter `*#06#` on the dial pad and copy the `IMEI 1` value
2. Add the corporate QQ account 3002261823, or get in touch through the [official website](https://dev.vivo.com.cn/connectus/customerService)
3. Submit the issue and the relevant information, and ask for one-click authorization of your phone
4. Once authorization succeeds, enter `*#*#112#*#*` on the dial pad, then go to `top-right button > More > One-click authorization`

## Passing a `ListView` as an `AlertDialog`'s `content` Throws an Error in Debug Mode

This is a strange one, since the release build runs fine. The fix is as follows:

```Dart
AlertDialog(
  title: (...),
  content: SizedBox(
    width: double.minPositive, // double.maxFinite also works, but double.minPositive is recommended
    child: ListView(
      shrinkWrap: true,
      children: (...),
    ),
  ),
  contentPadding: (...),
  actions: (...),
);
```

## Ard Syntax

See [this page](https://my.oschina.net/lemos/blog/5559979) for details.

## Thoughts

- Flutter is very simple to use and quick to pick up. It's a lot of fun.
- I've written many projects in Flutter. Here's the [repository link](https://github.com/Cierra-Runis/mercurius) for Mercurius, a diary app.
