/** Groups smaller than this stay expanded: folding them saves too little. */
const MIN_GROUP = 3;

/** Unique suffix for anchor names and ids across tables and page visits. */
let anchorId = 0;

const CHEVRON =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
const DOUBLE_CHEVRON =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5 8 8l-4.5 4.5M8.5 3.5 13 8l-4.5 4.5"/></svg>';

/** A trailing volume number, as in `<title> <n>` or `<title> #<n>`. */
const VOLUME = /#?\d+$/;

export interface SeriesOptions {
  /** Guess series from titles, not only from `{data-series=key}`. */
  auto: boolean;
  /** Accessible names of the table-wide toggle, in the page's language. */
  labels: { expandAll: string; collapseAll: string };
}

interface Group {
  id: string;
  expanded: () => boolean;
  set: (expanded: boolean) => void;
}

/**
 * Collapsible series in tables. Adjacent rows with the same key form a group:
 * - a row's key is `{data-series=key}` on any of its cells, if present;
 * - with `auto`, other rows get one from the first cell: the title without its
 *   trailing volume number (`<title> <n>` or `<title> #<n>`). Volume numbers
 *   must rise within a group, so a drop starts a new one.
 * Only the first row of a group stays visible. A toggle button hangs left of
 * it, and while folded the title shows the volume range (`<first> ~ <last>`),
 * broken at missing volumes (`<first> ~ <n>, <m> ~ <last>`).
 * If volumes are numbered by a link after the title instead, the range goes
 * there, and the head's title shrinks to the part all titles share.
 * The head's title cell toggles the group; while open, any title in it folds
 * the group, and a guide line runs down to the last row. The header row gets
 * a toggle for every group of the table, and its title cell acts as one too.
 * Open groups are remembered for the session.
 * Folded rows are not hidden; their content height transitions to 0 (styles
 * in style/var.css).
 */
export function collapseSeries({ auto, labels }: SeriesOptions) {
  const storageKey = `series:${location.pathname}`;
  const open = new Set<string>(
    JSON.parse(sessionStorage.getItem(storageKey) ?? '[]'),
  );
  const save = () =>
    sessionStorage.setItem(storageKey, JSON.stringify([...open]));

  document
    .querySelectorAll<HTMLTableElement>('.vp-doc table')
    .forEach((table, tableIndex) => {
      if (table.dataset.seriesReady) return;
      table.dataset.seriesReady = 'true';

      const rows: HTMLTableRowElement[][] = [];
      let last: SeriesKey | undefined;
      table.querySelectorAll<HTMLTableRowElement>('tbody > tr').forEach((tr) => {
        const key = seriesKey(tr, auto);
        if (continues(last, key)) rows[rows.length - 1].push(tr);
        else rows.push([tr]);
        last = key;
      });

      const tableAnchor = `--series-${anchorId++}`;
      const groups = rows
        .filter((group) => group.length >= MIN_GROUP)
        .map((group, index) =>
          foldGroup(group, `${tableIndex}:${index}`, tableAnchor),
        );
      if (groups.length === 0) return;
      table.style.setProperty('anchor-name', tableAnchor);

      const all = addTableToggle(table, tableAnchor, groups, labels);
      for (const group of groups) {
        group.set(open.has(group.id));
        // Keep the table toggle and the session in step with every change.
        group.onChange = () => {
          if (group.expanded()) open.add(group.id);
          else open.delete(group.id);
          save();
          all.update();
        };
      }
      all.update();

      // Skip the transition on first render: enable it once folded styles apply.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => table.classList.add('vp-series-animate')),
      );
    });
}

function foldGroup(
  [head, ...rest]: HTMLTableRowElement[],
  id: string,
  tableAnchor: string,
): Group & { onChange?: () => void } {
  head.classList.add('vp-series-head');
  rest.forEach((tr) => {
    tr.classList.add('vp-series-row');
    wrapCells(tr);
  });
  const tail = rest[rest.length - 1];

  const cell = head.cells[0];
  cell.id ||= `series-title-${anchorId++}`;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'vp-series-toggle';
  button.setAttribute('aria-labelledby', cell.id);
  button.innerHTML = CHEVRON;
  addRange(cell, rest.map((tr) => tr.cells[0]));
  shortenTitle(cell, rest.map((tr) => tr.cells[0]));
  showProgress([head, ...rest]);

  // While open, a line from the head down to the last row.
  const guide = document.createElement('span');
  guide.className = 'vp-series-guide';
  guide.ariaHidden = 'true';

  // While folded, the head shows the last volume's corner mark
  // through ::before, so CSS can fade it in step with the rows.
  const lastCorner = tail.cells[0].dataset.corner;
  if (lastCorner) cell.dataset.seriesCorner = lastCorner;

  const group: Group & { onChange?: () => void } = {
    id,
    expanded: () => button.getAttribute('aria-expanded') === 'true',
    set: (expanded) => {
      rest.forEach((tr) => {
        tr.classList.toggle('vp-series-folded', !expanded);
        tr.inert = !expanded;
      });
      head.classList.toggle('vp-series-closed', !expanded);
      button.setAttribute('aria-expanded', String(expanded));
      group.onChange?.();
    },
  };
  button.addEventListener('click', () => group.set(!group.expanded()));

  // The head's title toggles the group, the others fold it.
  actAsButton(cell, () => group.set(!group.expanded()), [button, guide]);
  for (const tr of rest)
    actAsButton(tr.cells[0], () => group.set(false), [button, guide]);

  // Anchors place the button and the guide left of the table (see
  // style/var.css). They sit in the head's first cell without positioning, so
  // their containing block lies outside the table and its scrolling does not
  // clip them; that cell also keeps the button near the title in tab order.
  const headAnchor = `--series-${anchorId++}`;
  const tailAnchor = `--series-${anchorId++}`;
  head.style.setProperty('anchor-name', headAnchor);
  tail.style.setProperty('anchor-name', tailAnchor);
  for (const element of [button, guide]) {
    element.style.setProperty('--series-table', tableAnchor);
    element.style.setProperty('--series-head', headAnchor);
  }
  button.style.setProperty('position-anchor', headAnchor);
  guide.style.setProperty('position-anchor', tailAnchor);
  const host =
    [...head.cells].find((td) => getComputedStyle(td).position === 'static') ??
    cell;
  host.prepend(button, guide);
  return group;
}

/** A toggle in the header row that opens every group, or folds them all. */
function addTableToggle(
  table: HTMLTableElement,
  tableAnchor: string,
  groups: Group[],
  labels: SeriesOptions['labels'],
) {
  const header = table.tHead?.rows[0];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'vp-series-toggle vp-series-all';
  button.innerHTML = DOUBLE_CHEVRON;
  const update = () => {
    const expanded = groups.every((group) => group.expanded());
    const label = expanded ? labels.collapseAll : labels.expandAll;
    button.setAttribute('aria-expanded', String(expanded));
    button.ariaLabel = label;
    button.title = label;
  };
  button.addEventListener('click', () => {
    const expand = button.getAttribute('aria-expanded') !== 'true';
    groups.forEach((group) => group.set(expand));
  });
  if (header) {
    const headerAnchor = `--series-${anchorId++}`;
    header.style.setProperty('anchor-name', headerAnchor);
    button.style.setProperty('position-anchor', headerAnchor);
    button.style.setProperty('--series-table', tableAnchor);
    header.cells[0].prepend(button);
    actAsButton(header.cells[0], () => button.click(), [button]);
  }
  return { update };
}

/**
 * Let a title cell act as a toggle: a click runs `toggle`, except on links or
 * buttons inside it or while selecting text, and a hovering mouse lights up
 * `lit`.
 */
function actAsButton(
  cell: HTMLTableCellElement,
  toggle: () => void,
  lit: Element[],
) {
  cell.classList.add('vp-series-title');
  cell.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a, button')) return;
    if (getSelection()?.toString()) return;
    toggle();
  });
  // Quick clicks toggle repeatedly instead of selecting a word or the title.
  // Dragging starts with a single press, so it still selects text.
  cell.addEventListener('mousedown', (event) => {
    if (event.detail > 1 && !(event.target as Element).closest('a, button'))
      event.preventDefault();
  });
  // Only a mouse hovers: a tap fires these too and would make the lights blink.
  cell.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    lit.forEach((element) => element.classList.add('vp-series-hover'));
  });
  cell.addEventListener('pointerleave', () =>
    lit.forEach((element) => element.classList.remove('vp-series-hover')),
  );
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
  const match = titleOf(tr.cells[0]).match(/^(.+?)\s*#?(\d+)$/);
  return match ? { name: `auto:${match[1]}`, volume: +match[2] } : undefined;
}

/** Title text of a cell, without footnote references (rendered as <sup>). */
function titleOf(cell: HTMLTableCellElement) {
  const title = cell.cloneNode(true) as HTMLElement;
  title.querySelectorAll('sup').forEach((sup) => sup.remove());
  return title.textContent?.trim() ?? '';
}

/** Append the volumes that follow the head's number; shown only while folded. */
function addRange(head: HTMLTableCellElement, others: HTMLTableCellElement[]) {
  const following = volumeRuns([head, ...others]);
  const number = [...head.childNodes].find(
    (node) =>
      (node.nodeType === Node.TEXT_NODE || node === numberLink(head)) &&
      VOLUME.test(node.textContent!.trim()),
  );
  if (!following || !number) return;
  const range = document.createElement('span');
  range.className = 'vp-series-range';
  range.textContent = following;
  range.style.setProperty('--length', `${following.length}ch`);
  number.after(range);
  if (number.nodeType === Node.TEXT_NODE) return;
  // Keep the link and its range together when the number is aligned right.
  const wrapper = document.createElement('span');
  wrapper.className = 'vp-series-number';
  number.before(wrapper);
  wrapper.append(number, range);
}

/**
 * The volumes of a group as text, without the first one: ` ~ <last>` for an
 * unbroken run, ` ~ <n>, <m> ~ <last>` when volumes are missing in between.
 */
function volumeRuns(cells: HTMLTableCellElement[]) {
  const runs: { first: string; last: string }[] = [];
  let previous = NaN;
  for (const cell of cells) {
    const label = titleOf(cell).match(VOLUME)?.[0];
    if (!label) continue;
    const volume = Number(label.replace('#', ''));
    // Parts of one volume share its number.
    if (volume === previous) continue;
    if (volume === previous + 1) runs[runs.length - 1].last = label;
    else runs.push({ first: label, last: label });
    previous = volume;
  }
  return runs
    .map(({ first, last }) => (first === last ? first : `${first} ~ ${last}`))
    .join(', ')
    .slice(runs[0]?.first.length);
}

/** The link that ends a title and carries its volume number, if any. */
function numberLink(cell: HTMLTableCellElement) {
  const link = cell.querySelector('a:last-child');
  return link && VOLUME.test(link.textContent!.trim()) ? link : undefined;
}

/**
 * Wrap what follows the title part shared by the whole group, so it can hide
 * while folded. Parts are separated by full-width spaces. Titles that hold
 * their own volume number are left alone.
 */
function shortenTitle(
  head: HTMLTableCellElement,
  others: HTMLTableCellElement[],
) {
  const text = head.firstChild;
  if (
    text?.nodeType !== Node.TEXT_NODE ||
    !head.querySelector('.vp-series-number')
  )
    return;
  const title = text.textContent!;
  const titles = others.map(titleOf);
  let end = title.lastIndexOf('\u3000');
  while (end > 0 && !titles.every((t) => t.startsWith(title.slice(0, end + 1))))
    end = title.lastIndexOf('\u3000', end - 1);
  if (end <= 0) return;
  const subtitle = document.createElement('span');
  subtitle.className = 'vp-series-subtitle';
  subtitle.textContent = title.slice(end).trimEnd();
  subtitle.style.setProperty('--length', `${subtitle.textContent.length}em`);
  text.textContent = title.slice(0, end);
  text.after(subtitle);
}

/**
 * Where a column holds checkboxes (see check-cell.ts) and only some of the
 * group are checked, add a ring with their number to its head; shown instead of
 * the head's own box while folded. Otherwise that box speaks for all of them.
 */
function showProgress(rows: HTMLTableRowElement[]) {
  const box = 'input[type="checkbox"]';
  [...rows[0].cells].forEach((cell, column) => {
    const own = cell.querySelector(box);
    if (!own) return;
    const done = rows.filter((tr) =>
      tr.cells[column]?.querySelector(`${box}:checked`),
    ).length;
    if (done === 0 || done === rows.length) return;
    const ring = document.createElement('span');
    ring.className = 'vp-check-ring vp-series-ring';
    ring.style.setProperty('--done', String(done / rows.length));
    ring.textContent = String(done);
    ring.role = 'img';
    ring.title = ring.ariaLabel = `${done} / ${rows.length}`;
    // Both share one spot, so CSS can cross-fade them.
    const swap = document.createElement('span');
    swap.className = 'vp-series-swap';
    own.before(swap);
    swap.append(own, ring);
  });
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
