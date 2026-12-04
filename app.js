/* Event wiring. Loaded last. */

const input = $('#in');
let debounce;

function run() {
  state.shown = PAGE;
  Object.assign(state, processInput(input.value));
  render();
}

// Re-check shortly after typing or pasting stops, so 500+ lines never lag
input.addEventListener('input', () => {
  clearTimeout(debounce);
  debounce = setTimeout(run, 120);
  $('#clear').disabled = !input.value;
});

$('#clear').addEventListener('click', () => {
  input.value = '';
  state.filter = 'all';
  run();
  input.focus();
});

$('#sample').addEventListener('click', () => {
  input.value = SAMPLE.join('\n');
  state.filter = 'all';
  run();
});

// One delegated listener handles every button inside the results area
$('#results').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;

  if (b.dataset.f) {
    state.filter = b.dataset.f;
    state.shown = PAGE;
    render();
  } else if (b.id === 'more') {
    state.shown += 200;
    render();
  } else if (b.id === 'dl') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + toCSV()], { type: 'text/csv' }));
    a.download = 'cin-llpin-results.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  } else if (b.id === 'copy') {
    navigator.clipboard.writeText(toCSV()).then(() => {
      b.textContent = 'Copied';
      setTimeout(() => (b.textContent = 'Copy as CSV'), 1500);
    });
  }
});

render();
