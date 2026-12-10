---
date: '2022-11-19T13:13:13+08:00'
id: QWZRNF
---

# Flutter 使用報告

## Flutter の紹介

[Flutter](https://flutter.dev) は Google が提供し open source 化した mobile application 開発 framework で、cross-platform、高忠実度、高性能を特徴としている。開発者は Dart 言語で app を開発でき、一つの code base で iOS と Android の両 platform で同時に動作させることができる。Flutter は豊富な component と interface を提供しており、開発者は素早く Flutter に native 拡張を追加できる。

ここによく使う資料を記録しておく：

|                      文書                      |                                                     記事                                                      |
| :--------------------------------------------: | :-----------------------------------------------------------------------------------------------------------: |
|        [公式 site](https://flutter.dev)        | [Flutter の最善の方法と coding 指針](https://ducafecat.com/blog/flutter-best-practices-and-coding-guidelines) |
|    [公式英語文書](https://docs.flutter.dev)    |            [iPad 大画面 & Flutter multi engine 対応への道](https://zhuanlan.zhihu.com/p/589939547)            |
|   [公式中国語文書](https://flutter.cn/docs)    |                  [android:elevation の使い方詳解](https://www.python100.com/html/91048.html)                  |
|      [公式 package site](https://pub.dev)      |            [Flutter elevation 属性名の意味](https://blog.csdn.net/gaoyp/article/details/123126394)            |
| [Flutter 実戦](https://book.flutterchina.club) |                [Android における elevation の設定方法](https://www.jianshu.com/p/09959db18a4b)                |
|                                                |                        [Pattern matching](https://juejin.cn/post/7304930607133655059)                         |

|                   Tool                    |                           Package                           |
| :---------------------------------------: | :---------------------------------------------------------: |
| [JSON to Dart](https://jsond.bytex.space) | [画像 cache](https://pub.dev/packages/cached_network_image) |
|                                           | [BasedWidget](https://github.com/Cierra-Runis/based_widget) |
|                                           |  [QWeatherIcons](https://pub.dev/packages/qweather_icons)   |

## index.dart file で import を簡素化する

`lib/index.dart` 内で全ての subfolder 配下の `index.dart` file を `export` し、それらは当該 folder 配下の自身以外の全ての `*.dart` file を `export` する。

全ての `*.dart` file（`main.dart` を含む）内で、できるだけ `import 'package:<プロジェクト名>/index.dart';{:dart}` だけで import を簡素化できる。

同時に外部 package を導入する際も、`lib/index.dart` file 内で import するだけでよい。勿論、時には異なる package 間で class 名の衝突が発生することもあるが、その場合は該当 package を使用する場所で個別に `import` するか、`hide` 又は `show` 構文で制限すればよい。具体例は以下の通り：

```Dart
/// 各ルート配下の index.dart
export 'main.dart';
export 'pages/index.dart';
export 'widgets/index.dart';

/// flutter 関連
/// [RefreshCallback] は `export 'package:flutter/material.dart'` と衝突、両者は似ている
export 'package:flutter/cupertino.dart' hide RefreshCallback;
export 'package:flutter/services.dart'
    show DeviceOrientation, SystemChrome; // デバイスサービス
/// [Badge] は `export 'package:badges/badges.dart'; // 通知バッジ` と衝突、外部パッケージを使いたい
export 'package:flutter/material.dart' hide Badge;
export 'package:flutter/gestures.dart';

/// dart 関連
export 'dart:async' show Timer, StreamSubscription;
export 'dart:convert';
export 'dart:io';
export 'dart:ui' show ImageFilter;

/// 外部パッケージ関連
export 'package:badges/badges.dart'; // 通知バッジ
/// [Interval] は `package:flutter/src/animation/curves.dart` と衝突、両者の構造は全く異なるが、外部パッケージのこれは使わない
export 'package:dart_date/dart_date.dart' hide Interval; // 日付ツール
/// [Text] は `export 'package:flutter/material.dart` と衝突、両者の構造は全く異なるが、外部パッケージのこれは使わない
export 'package:flutter_quill/flutter_quill.dart' hide Text; // リッチテキスト
```

## Version 番号 build の問題

Flutter は `android/app/build.gradle` を使用して APK を package 化しており、それは `flutter.gradle` を導入し `flutter.groovy` を参照している。

`flutter.groovy` の約 `993` 行目：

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

僕達は Flutter が `'split-per-abi'` の [flag](https://oclif.io/blog/2019/02/20/cli-flags-explained) を使用しているかを判断し、使用している場合は `ABI_VERSION` で version を選択して `* 1000` してから build 番号を足すことを知っている。公式の説明は [こちらの link](https://developer.android.com/studio/build/configure-apk-splits) を参照。

僕達は `ABI_VERSION map` を以下のように修正するだけでよい：

```Groovy
private static final Map ABI_VERSION = [
    (ARCH_ARM32)        : 0,
    (ARCH_ARM64)        : 0,
    (ARCH_X86)          : 0,
    (ARCH_X86_64)       : 0,
]
```

**_注意：Flutter の version を更新した場合は、この `flutter.groovy` file を再度修正する必要がある_**

## Vivo 系携帯で Flutter program を debug できない

Vivo 系の携帯が Origin3 に更新した後、Flutter app の debug が起動 page で止まり、error も一切表示されないことが分かった。詳細は [GitHub Issue](https://github.com/flutter/flutter/issues/117019) を参照。[こちらの link](https://blog.csdn.net/qq910689331/article/details/128790897) から簡略化した。

答えは、Vivo が頭のおかしいことに log まで隠しているからで、僕達は `IMEI 1` code を Vivo 公式に提供して許可を貰う必要がある

1. Dial pad で `*#06#` を入力し、`IMEI 1` の値を copy する
2. 企業 QQ 番号 3002261823 を追加するか、[公式 site](https://dev.vivo.com.cn/connectus/customerService) を通じて連絡する
3. 関連する問題と情報を提出し、自分の携帯の一括許可（一键授权）を要求する
4. 許可が下りるのを待ってから dial pad で `*#*#112#*#*` を入力し、`右上角按钮 > 更多 > 一键授权`（右上の button > その他 > 一括許可）で完了

## `AlertDialog` の `content` に `ListView` を渡すと debug mode で error が出る

これは変な問題で、release 版では正常に動作する。解決方法は以下の通り：

```Dart
AlertDialog(
  title: (...),
  content: SizedBox(
    width: double.minPositive, // double.maxFinite でも可だが double.minPositive を推奨,
    child: ListView(
      shrinkWrap: true,
      children: (...),
    ),
  ),
  contentPadding: (...),
  actions: (...),
);
```

## Ard 構文

詳細は [この page](https://my.oschina.net/lemos/blog/5559979) を参照。

## 感想

- Flutter の使用は非常に簡単で、習得も早く、とても面白い。
- 僕自身が Flutter で多くの project を書いてきた。ここに Mercurius 日記 software の [repository link](https://github.com/Cierra-Runis/mercurius) を載せておく。
