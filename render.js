/* Rendering and CSV export. Reads the shared `state` object. */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const state = { rows: [], truncated: false, filter: 'all', shown: PAGE };

// What a first-time visitor sees before pasting anything
const EMPTY = `<div class="card empty">
<h2>Paste a list to get started</h2>
<p>Or tap “Load sample data” above. Here is how a CIN is built, so you can read one at a glance.</p>
<div class="anat-id seg" aria-label="L17110MH1973PLC019786"><i class="s0">L</i><i class="s1">17110</i><i class="s2">MH</i><i class="s3">1973</i><i class="s4">PLC</i><i class="s5">019786</i></div>
<div class="anat">
<div class="s0"><b>L or U</b>Listed or unlisted</div>
<div class="s1"><b>5 digits</b>Industry code</div>
<div class="s2"><b>2 letters</b>State (MH = Maharashtra)</div>
<div class="s3"><b>4 digits</b>Year incorporated</div>
<div class="s4"><b>3 letters</b>Type (PLC = public, PTC = private, OPC = one person)</div>
<div class="s5"><b>6 digits</b>Registration number</div></div>
<div class="llp">An LLP has a shorter number, such as <span class="seg">AAA-1234</span>: three letters, a hyphen, four digits. It carries no state or year.</div></div>`;

function rowHTML(r) {
  const bad = !r.valid;
  const idHTML = r.seg
    ? `<span class="id seg">${r.seg.map((s, k) => `<i class="s${k}">${esc(s)}</i>`).join('')}</span>`
    : `<span class="id">${esc(r.raw)}</span>`;

  const notes = [
    ...r.errors.map(m => `<li>${esc(m)}</li>`),
    ...r.warns.map(m => `<li class="w">${esc(m)}</li>`),
    ...(r.infos || []).map(m => `<li class="i">${esc(m)}</li>`)
  ];

  // A data cell: value if present, otherwise "n/a" (LLP) or a dash
  const cell = (label, v) => v !== undefined
    ? `<td data-l="${label}"><span>${esc(v)}</span></td>`
    : `<td data-l="${label}" class="na"><span>${r.kind === 'LLP' ? 'n/a' : '—'}</span></td>`;
  const dash = '<td class="hide-m na">—</td>';

  return `<tr><td class="n">${r.line}</td>
<td class="idc">${idHTML}<div style="margin-top:6px"><span class="badge ${bad ? 'bad' : 'ok'}">${bad ? 'Invalid' : 'Valid'}</span></div>${notes.length ? `<ul class="why">${notes.join('')}</ul>` : ''}</td>
${bad ? dash : cell('Entity', r.kind)}
${bad ? dash : cell('Listing', r.listing)}
${bad ? dash : cell('State', r.state)}
${bad ? dash : cell('Year', r.year)}
${bad ? dash : cell('Type', r.type)}</tr>`;
}

function render() {
  const { rows, truncated, filter } = state;
  const el = $('#results');
  const nOk = rows.filter(r => r.valid).length;
  const nBad = rows.length - nOk;

  $('#count').textContent = `${rows.length} ${rows.length === 1 ? 'entry' : 'entries'}`;
  $('#clear').disabled = !$('#in').value;

  if (!rows.length) { el.innerHTML = EMPTY; return; }

  const list = rows.filter(r => filter === 'all' || (filter === 'valid') === r.valid);
  const visible = list.slice(0, state.shown);
  const chip = (k, t, n) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${filter === k}">${t}<small>${n}</small></button>`;

  el.innerHTML = `<div class="card"><div class="bar">
<div class="chips" role="group" aria-label="Filter results">${chip('all', 'All', rows.length)}${chip('valid', 'Valid', nOk)}${chip('invalid', 'Invalid', nBad)}</div>
<div class="out"><button type="button" id="copy">Copy as CSV</button><button type="button" id="dl">Download CSV</button></div></div>
${truncated ? `<div class="limit">Only the first ${MAX.toLocaleString()} entries are checked. Split larger lists into batches.</div>` : ''}
${visible.length
    ? `<table><thead><tr><th>#</th><th>Number</th><th>Entity</th><th>Listing</th><th>State</th><th>Year</th><th>Type</th></tr></thead><tbody>${visible.map(rowHTML).join('')}</tbody></table>`
    : `<div class="none">No ${filter} entries in this list.</div>`}
${list.length > visible.length ? `<div class="more"><button type="button" id="more">Show ${Math.min(200, list.length - visible.length)} more <span class="na">(${visible.length} of ${list.length})</span></button></div>` : ''}</div>`;
}

function toCSV() {
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['Line', 'Input', 'Status', 'Problems', 'Entity', 'Listing', 'State', 'Year', 'Type'];
  const body = state.rows.map(r => [r.line, r.raw, r.valid ? 'Valid' : 'Invalid', r.errors.join(' '), r.kind || '', r.listing || '', r.state || '', r.year || '', r.type || '']);
  return [head, ...body].map(a => a.map(q).join(',')).join('\r\n');
}
