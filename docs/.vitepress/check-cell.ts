import type { MarkdownRenderer } from 'vitepress';

/// Checkboxes in tables, in the syntax of task lists: a cell that holds only
/// `[x]` or `[ ]` becomes a read-only checkbox. The cell and the header of its
/// column get the class `vp-check` (styles in theme/style/var.css).

const CHECK_RE = /^\[([ xX])\]$/;

export function checkCellPlugin(md: MarkdownRenderer) {
  md.core.ruler.after('inline', 'check_cell', (state) => {
    let headers: typeof state.tokens = [];
    let column = 0;
    state.tokens.forEach((token, index) => {
      if (token.type === 'table_open') headers = [];
      else if (token.type === 'tr_open') column = 0;
      else if (token.type === 'th_open') headers.push(token);
      else if (token.type === 'td_open') {
        const header = headers[column++];
        const inline = state.tokens[index + 1];
        const match = CHECK_RE.exec(inline.content.trim());
        // Anything but plain text, like a link to a definition of `[x]`, stays.
        if (!match || inline.children?.some((child) => child.type !== 'text'))
          return;
        const box = new state.Token('html_inline', '', 0);
        const checked = match[1] === ' ' ? '' : ' checked';
        box.content = `<input type="checkbox" disabled${checked}>`;
        inline.children = [box];
        token.attrJoin('class', 'vp-check');
        if (header && header.attrGet('class') !== 'vp-check')
          header.attrJoin('class', 'vp-check');
      }
    });
  });
}
