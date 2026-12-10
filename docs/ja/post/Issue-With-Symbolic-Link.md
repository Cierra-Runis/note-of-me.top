---
date: '2023-01-04T23:22:41+08:00'
id: GHDYWL
---

# シンボリックリンクに関する小さな問題

## Symbolic link と cloud 同期

以前の [クラウド同期及び Obsidian 関連](./Cloud-Drive-Sync-And-Obsidian-Related) の記事で触れたことだが：

> あれこれ試して、やっぱり Microsoft の OneDrive に落ち着いた。cmd で次の command を実行：
>
> ```Bash
> mklink /d "D:\OneDrive\Songs" "D:\osu\Songs"
> ```
>
> Link を作成して、`D:\OneDrive` という僕が個人的に設定した OneDrive folder（既定の場所がどこだったか忘れた）に `Songs` folder を出現させる。中を見たら、なんと `D:\osu\Songs` の中身じゃないか。これで Windows 側は成功。

ここで使用した command は symbolic link を作成するもので、実際の文書は後者の `D:\osu\Songs` に存在し、前者の `D:\OneDrive\Songs` は後者を指す symbolic link となる。注意点として、前者に元々 `Songs` folder が存在してはならず、存在する場合は symbolic link を作成できない。

この方法には OneDrive が file の同期状態を正しく表示できないという問題が発生する。解決方法は、先ず file を別の場所に移動し、symbolic link を右 click で削除する：

> Internet で多くの方法を調べたがどれも効果がなく、削除後に同名の folder を作成できない、folder 名に自動的に `2` という接尾辞が付く不具合が発生した。まるで死んでも消えない亡霊のようだった。
>
> 解決方法は、symbolic link を絶対に重複しない名前（適当に打てばいい）に変更してから右 click で削除すること。これで同名の folder を新規作成できる。

そして file を cloud に移動し、`mklink /d "D:\osu\Songs" "D:\OneDrive\Songs"` を使えばいい。

## Symbolic link と VS Code と Git

上記の手順で cloud に実 data を保存し、使用場所では symbolic link を使って僕の project の `_post` folder を iCloud の `帖子` folder を指すようにした後、VS Code で project folder を開くと `_post` folder の後ろに symbolic link であることが表示されるが、通常と変わりなく問題はない。

しかし問題は Git の同期で発生する。`git push` した後、symbolic link が指す folder は GitHub に upload されず、symbolic link 自体が upload される。

僕にとってこれは影響がない。何故なら、僕は `.release_tool/main.py` を使って build し、二つの repository に公開しているからだ —— 一つは source file の repository で、もう一つは build 後の GitHub Pages repository である。
