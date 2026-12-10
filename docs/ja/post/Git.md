---
date: '2024-12-20T09:46:38+08:00'
id: TYHGCR
---

# Git

[Git](https://git-scm.com) の基本的な install についてはここでは詳しく説明しない。ここでは Git に関するその他の知識を記述する。

## GPG 署名の使用

基本的な install 後、実は面白いことができる —— 僕にとっては、Git の commit 履歴に表示される `未検証` の橙色の badge が気になったことが切っ掛けだった —— それは GPG を使って commit に署名することだ —— これにより badge が緑色の `検証済み` に変わる。

実は僕は Git で GPG 署名を使い始めたのが先で、[SSH](./SSH) はもっと後に触れたものだ。本来なら、同じ GPG 公開鍵・秘密鍵の組を使えるはずで、将来的には一つの鍵に統一するつもりだ。

設定方法は省略するので、各自で検索してほしい。

## 簡潔で明確な見出しと慣習的な commit 種別の使用

- 各 commit message は、主な変更を説明する短い動詞（通常は過去形）で始めるべき
- 見出しは簡潔明瞭に、できるだけ 50 文字以内に収める
- 見出しの後に句点 `.` を付けない

例：

- `feat`: 新機能
- `fix`: 不具合修正
- `docs`: 文書更新
- `style`: code 整形
- `refactor`: code refactoring
- `test`: 試験
- `chore`: 雑務

- `fix: Fix Login Button Alignment`
- `feat: Add User Model`

```text
refactor: Extract Authentication Logic into Middleware

This makes the authentication logic reusable across multiple routes
and reduces duplication of code.
```

見出しの大文字小文字に関する主な規則は以下の通り：

- 最初の文字を大文字に：見出しの最初と最後の単語は品詞に関わらず大文字にする
- 実詞を大文字に：名詞、代名詞、動詞、形容詞、副詞などは全て大文字にする
- 虚詞を小文字に：冠詞（a, an, the）、接続詞（and, or, but）、前置詞（in, on, at, etc.）などは通常小文字だが、見出しの最初又は最後の単語の場合は大文字にする

## 小さく頻繁な commit の使用

一度に多くの機能を書くことを避け、一箇所に集中し、各 commit で一つの問題を解決するか一つの機能を完成させる。これは code review、巻き戻し、後の保守に役立つ。

## WIP commit を避ける

Commit が不完全な場合は、main branch への push を避けるべきだ。`git commit --amend` を使って最後の commit を修正できる。その使い方と注意点は以下の通り：

1. Commit message の修正

   ```Bash
   git commit --amend
   ```

2. Commit 忘れの file を追加

   ```Bash
   git add <missing_file>
   git commit --amend
   ```

3. 誤って commit した file を削除

   ```Bash
   git rm --cached <wrong_file>
   git commit --amend
   ```

> [!WARNING] Commit 履歴への影響
>
> `--amend` を使用すると commit の hash 値が変わる。Commit が既に remote repository に push されている場合、commit 修正後は強制 push が必要になる
>
> これは他の共同作業者の作業に影響を与える可能性があるため、慎重に使用する必要がある
