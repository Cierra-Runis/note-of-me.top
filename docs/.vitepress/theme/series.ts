/** Groups smaller than this stay expanded: folding them saves too little. */
const MIN_GROUP = 3;

/** Unique suffix for anchor names across tables and page visits. */
let anchorId = 0;

/**
 * Collapsible series in tables. Adjacent rows with the same key form a group:
 * - a row's key is `{data-series=key}` on any of its cells, if present;
 * - with `auto`, other rows get one from the first cell: the title without its
 *   trailing volume number (`<title> <n>` or `<title> #<n>`). Volume numbers
 *   must rise within a group, so a drop starts a new one.
 * Only the first row of a group stays visible, with a toggle button appended
 * to its first cell. Folded rows are not hidden; their content height
 * transitions to 0 (styles in style/var.css).
 */
export function collapseSeries(auto: boolean, root: ParentNode = document) {
  root.querySelectorAll<HTMLTableElement>('.vp-doc table').forEach((table) => {
    if (table.dataset.seriesReady) return;
    table.dataset.seriesReady = 'true';

    const groups: HTMLTableRowElement[][] = [];
    let last: SeriesKey | undefined;
    table.querySelectorAll<HTMLTableRowElement>('tbody > tr').forEach((tr) => {
      const key = seriesKey(tr, auto);
      if (continues(last, key)) groups[groups.length - 1].push(tr);
      else groups.push([tr]);
      last = key;
    });

    const anchored = CSS.supports('anchor-name: --a');
    const tableAnchor = `--series-${anchorId++}`;

    for (const [head, ...rest] of groups) {
      if (rest.length + 1 < MIN_GROUP) continue;
      head.classList.add('vp-series-head');
      rest.forEach((tr) => {
        tr.classList.add('vp-series-row');
        wrapCells(tr);
      });

      const cell = head.cells[0];
      const more = document.createElement('span');
      more.className = 'vp-series-more';
      more.textContent = `+${rest.length}`;
      const less = document.createElement('span');
      less.className = 'vp-series-less';
      less.textContent = '−';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'vp-series-toggle';
      button.append(more, less);

      // While folded, the head shows the last volume's corner mark
      // through ::before, so CSS can fade it in step with the rows.
      const lastCorner = rest[rest.length - 1].cells[0].dataset.corner;
      if (lastCorner) cell.dataset.seriesCorner = lastCorner;

      const set = (expanded: boolean) => {
        rest.forEach((tr) => {
          tr.classList.toggle('vp-series-folded', !expanded);
          tr.inert = !expanded;
        });
        head.classList.toggle('vp-series-closed', !expanded);
        button.setAttribute('aria-expanded', String(expanded));
        more.ariaHidden = String(expanded);
        less.ariaHidden = String(!expanded);
      };
      button.addEventListener('click', () =>
        set(button.getAttribute('aria-expanded') !== 'true'),
      );
      if (anchored) {
        // See `.vp-doc table > .vp-series-toggle` in style/var.css.
        const name = `--series-${anchorId++}`;
        table.style.setProperty('anchor-name', tableAnchor);
        head.style.setProperty('anchor-name', name);
        button.style.setProperty('position-anchor', name);
        button.style.setProperty('--series-table', tableAnchor);
        table.append(button);
      } else {
        cell.append(button);
      }
      set(false);
    }

    // Skip the transition on first render: enable it once folded styles apply.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => table.classList.add('vp-series-animate')),
    );
  });
}

interface SeriesKey {
  name: string;
  /** Volume number; only set for keys guessed from the title. */
  volume?: number;
}

function seriesKey(
  tr: HTMLTableRowElement,
  auto: boolean,
): SeriesKey | undefined {
  const manual = tr.querySelector<HTMLElement>('[data-series]')?.dataset.series;
  if (manual) return { name: `manual:${manual}` };
  if (!auto || !tr.cells[0]) return undefined;
  // Footnote references render as <sup> and must not count as part of the title.
  const title = tr.cells[0].cloneNode(true) as HTMLElement;
  title.querySelectorAll('sup').forEach((sup) => sup.remove());
  const match = title.textContent?.trim().match(/^(.+?)\s*#?(\d+)$/);
  return match ? { name: `auto:${match[1]}`, volume: +match[2] } : undefined;
}

function continues(last: SeriesKey | undefined, key: SeriesKey | undefined) {
  if (!last || !key || last.name !== key.name) return false;
  return last.volume === undefined || key.volume! > last.volume;
}

/** Wrap each cell's content in `.vp-series-fold > div` so a grid can animate its height. */
function wrapCells(tr: HTMLTableRowElement) {
  for (const td of tr.cells) {
    const fold = document.createElement('div');
    fold.className = 'vp-series-fold';
    const inner = document.createElement('div');
    inner.append(...td.childNodes);
    fold.append(inner);
    td.append(fold);
  }
}
