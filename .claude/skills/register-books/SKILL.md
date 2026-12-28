---
name: register-books
description: Register newly bought books (given as ISBNs, often with C-CODEs) into the book tables in docs/zh-CN/books/index.md (Chinese books) and docs/ja/books/index.md (Japanese books). Use when the user pastes a list of ISBNs or says something like 「登记/登录一下」 or 「新买了这些书」.
---

# Register books

Each table lives in the page of its own language:

- Chinese books (978-7), in `docs/zh-CN/books/index.md`: columns 书名 / 官方 / 编著 / 分类 / ISBN-13 / 已读.
- Japanese books (978-4), in `docs/ja/books/index.md`: columns 書名 / [公式] / [C-CODE] / 内容 / ISBN-13 / 読了, followed by `{lang=ja}`.

The zh-CN, en and ja pages pull in the tables they don't own with `<!-- @include: …#table -->`, so add a book only once, in the file above. Keep everything that belongs to a table (rows, link definitions, footnotes) between its `<!-- #region table -->` and `<!-- #endregion table -->` comments, or it won't show up in the other languages.

ISBNs use reference-style links (`[978-…]`), and the link definitions go below the table they belong to.

## 1. Look up bibliographic data

Try these sources in order and stop at the first one that answers:

1. openBD, which can take several ISBNs in one request:
   `curl -s "https://api.openbd.jp/v1/get?isbn=978...,978..."`. Read title, publisher and author from `summary`.
2. National Diet Library, when openBD returns `null`:
   `curl -s "https://ndlsearch.ndl.go.jp/api/opensearch?isbn=978..."`. Grep for `dc:title`, `dc:publisher` and `dcndl:volume`.
3. Kinokuniya: `https://www.kinokuniya.co.jp/f/dsg-01-<13-digit ISBN>`. Read the `<title>`.

Don't start with a WebSearch on the bare ISBN, because it almost never finds anything.

## 2. Find the official link

- Use the publisher's or association's own page, not a retailer like Amazon.
- Run WebSearch (mode: extended) with the title plus the publisher. This works much better than searching the ISBN.
- Open the page and confirm that the ISBN on it matches before you use it.
- Known URL patterns:
  - 技術評論社: `https://gihyo.jp/book/<year>/<ISBN>`
  - アスク: `https://ask-books.com/book-details?slug=<13-digit ISBN>`
  - 漢検: link a Wayback Machine snapshot, never the store page itself. The store has moved paper editions to new handles and dropped old ones, so its links break. Find the paper edition's page (`https://store.kanken.or.jp/products/<ISBN>` or `.../products/<name>-p`; confirm the ISBN through the `sku` in the page source), save it with `curl https://web.archive.org/save/<url>`, check that the snapshot shows the paper edition, and use `https://web.archive.org/web/<timestamp>/store.kanken.or.jp/products/<handle>`.
  - 数検: `https://www.su-gaku.net/suken/support/book/<code>` (`www` is required)
  - MdN: `https://books.mdn.co.jp/books/<id>/` (the trailing `/` is required). curl gets a Cloudflare 403 here, so ask the user to check the page in a browser.
  - 小学館, 講談社, KADOKAWA, 新潮社 and others: copy the pattern of the links already in the table.
- Only if no official page can be found, leave the ISBN unlinked and tell the user which books those are.

## 3. Shorten the links

Test each link with curl to see whether `www` and any trailing `/` can be dropped, including a `/` right before `?`. Use the shortest form that still works:

- Judge by the page body, for example by grepping for the book title, not by `<title>` alone. On some sites the body is unchanged without the `/` but the `<title>` turns generic.
- A redirect to the longer address still counts as working.
- A connection failure (curl reports `000`) means that part can't be dropped.
- If curl can't test a link (403 or 429), keep it as is and ask the user to check it in a browser.

## 4. Fill in the table

- Title: separate the main title and the subtitle with a full-width space 「　」, and put half-width spaces around numbers (`準 1 級`, `2026 年版`).
- C-CODE: copy what the user gave. Its 3rd and 4th digits are the content code, which decides the 内容 column. Look the code up, never guess: use the table below, which comes from the Wikipedia page that the `[C-CODE]` link in `docs/ja/books/index.md` points to. If existing rows already use a label for that code, reuse it. Otherwise, when the official name covers several fields, pick the one field that fits the book as the label.

  | Code | Content | Code | Content | Code | Content |
  | --- | --- | --- | --- | --- | --- |
  | 00 | 総記 | 34 | 経営 | 61 | 農林業 |
  | 01 | 百科事典 | 36 | 社会 | 62 | 水産業 |
  | 02 | 年鑑・雑誌 | 37 | 教育 | 63 | 商業 |
  | 04 | 情報科学 | 39 | 民族・風習 | 65 | 交通・通信 |
  | 10 | 哲学 | 40 | 自然科学総記 | 70 | 芸術総記 |
  | 11 | 心理（学） | 41 | 数学 | 71 | 絵画・彫刻 |
  | 12 | 倫理（学） | 42 | 物理学 | 72 | 写真・工芸 |
  | 14 | 宗教 | 43 | 化学 | 73 | 音楽・舞踊 |
  | 15 | 仏教 | 44 | 天文・地学 | 74 | 演劇・映画 |
  | 16 | キリスト教 | 45 | 生物学 | 75 | 体育・スポーツ |
  | 20 | 歴史総記 | 47 | 医学・歯学・薬学 | 76 | 諸芸・娯楽 |
  | 21 | 日本歴史 | 50 | 工学・工学総記 | 77 | 家事 |
  | 22 | 外国歴史 | 51 | 土木 | 78 | 日記・手帳 |
  | 23 | 伝記 | 52 | 建築 | 79 | コミックス・劇画 |
  | 25 | 地理 | 53 | 機械 | 80 | 語学総記 |
  | 26 | 旅行 | 54 | 電気 | 81 | 日本語 |
  | 30 | 社会科学総記 | 55 | 電子通信 | 82 | 英米語 |
  | 31 | 政治（含む国防軍事） | 56 | 海事 | 84 | ドイツ語 |
  | 32 | 法律 | 57 | 採鉱・冶金 | 85 | フランス語 |
  | 33 | 経済・財政・統計 | 58 | その他の工業 | 87 | 各国語 |
  |  |  | 60 | 産業総記 | 90–98 | 文学 (90 総記, 91 日本文学総記, 92 詩歌, 93 小説・物語, 95 評論・随筆, 97 外国文学小説, 98 外国文学その他) |
- Read or not (已读 / 読了, the last column): `[x]` for read, `[ ]` for unread. Use `[ ]` for a new book unless the user says they have read it, and never leave the cell empty.
- Position: order rows roughly by C-CODE category and put each new book next to similar ones. Keep a series in volume order.
- Long series: on the books pages, 3 or more adjacent rows whose titles match except for a trailing volume number (`… 1`, `… #01`) fold into their first row automatically (`docs/.vitepress/theme/series.ts`), so keep a series contiguous and end each title with its volume number. Only a series without volume numbers (e.g. the Minecraft novels) needs `{data-series=key}`: put it on the publisher cell (公式 / 官方), which has room for it, keep the key short enough not to widen that column (e.g. `mc`), and tag every volume. If such a series has official numbers, end each title with the number as a link (`Minecraft　はじまりの島 [No.01]`, with `[No.01]: <wiki page>` among the link definitions), not a footnote: the number is aligned right, and the folded row shows the shared title and the number range, broken at missing volumes, so keep the rows in number order. Minecraft titles start with `Minecraft`, not `マインクラフト`.
- **Don't widen any column.** Before inserting, compute the display width of each cell (full-width characters count as 2). If a cell would be wider than the widest existing cell in that column, shorten it first: drop filler words from the title, or use the publisher's short or brand name. Tell the user when you do this.
- prettier may delete an empty placeholder row the user left in the table, so don't use one to locate where to insert.
