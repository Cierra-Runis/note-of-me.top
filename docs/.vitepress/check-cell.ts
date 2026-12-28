import type { MarkdownRenderer } from 'vitepress';

/// Checkboxes in tables, in the syntax of task lists: a cell that holds only
/// `[x]` or `[ ]` becomes a read-only checkbox. The cell and the header of its
/// column get the class `vp-check` (styles in theme/style/var.css). If the
/// column holds nothing else, the header also gets a ring with the number
/// of checked boxes, as long as its two digits fit in.

const CHECK_RE = /^\[([ xX])\]$/;

export function checkCellPlugin(md: MarkdownRenderer) {
  md.core.ruler.after('inline', 'check_cell', (state) => {
    type Token = (typeof state.tokens)[number];
    const html = (content: string) => {
      const token = new state.Token('html_inline', '', 0);
      token.content = content;
      return token;
    };

    let headers: { cell: Token; inline: Token; boxes: boolean[] }[] = [];
    let column = 0;
    let rows = 0;
    state.tokens.forEach((token, index) => {
      const inline = state.tokens[index + 1];
      if (token.type === 'table_open') {
        headers = [];
        rows = -1; // The header row does not count.
      } else if (token.type === 'tr_open') {
        column = 0;
        rows++;
      }
      if (token.type === 'th_open') {
        headers.push({ cell: token, inline, boxes: [] });
      } else if (token.type === 'td_open') {
        const header = headers[column++];
        const match = CHECK_RE.exec(inline.content.trim());
        // Anything but plain text, like a link to a definition of `[x]`, stays.
        if (!match || inline.children?.some((child) => child.type !== 'text'))
          return;
        const checked = match[1] !== ' ';
        inline.children = [
          html(`<input type="checkbox" disabled${checked ? ' checked' : ''}>`),
        ];
        token.attrJoin('class', 'vp-check');
        header?.boxes.push(checked);
      } else if (token.type === 'table_close') {
        for (const { cell, inline, boxes } of headers) {
          if (boxes.length === 0) continue;
          cell.attrJoin('class', 'vp-check');
          if (boxes.length < rows) continue;
          const done = boxes.filter(Boolean).length;
          const label = `${done} / ${rows}`;
          inline.children?.push(
            html(
              `<span class="vp-check-ring" role="img" aria-label="${label}" title="${label}" style="--done: ${done / rows}">${done > 99 ? '' : done}</span>`,
            ),
          );
        }
      }
    });
  });
}
