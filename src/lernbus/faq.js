// Print the complete information, then restore the reader's chosen open state.
const disclosures = [...document.querySelectorAll('.faq-item, .content-disclosure, .tariff-guide')];
let closedBeforePrint = null;
window.addEventListener('beforeprint', () => {
  if (closedBeforePrint !== null) return;
  closedBeforePrint = disclosures.filter(disclosure => !disclosure.open);
  closedBeforePrint.forEach(disclosure => { disclosure.open = true; });
});
window.addEventListener('afterprint', () => {
  closedBeforePrint?.forEach(disclosure => { disclosure.open = false; });
  closedBeforePrint = null;
});

// Existing links to information moved into a disclosure still reveal that text.
function revealLinkedDisclosure() {
  let id;
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
  if (!id) return;
  const target = document.getElementById(id);
  const disclosure = target?.closest('details');
  if (!disclosure || !disclosures.includes(disclosure)) return;
  disclosure.open = true;
  target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', revealLinkedDisclosure);
revealLinkedDisclosure();

// Hide introductory session dates once their local end time has passed.
const eventList = document.querySelector('[data-event-list]');
if (eventList) {
  const now = Date.now();
  const items = [...eventList.querySelectorAll('li[data-end-iso]')];
  let remaining = 0;
  for (const item of items) {
    const endMs = Date.parse(item.dataset.endIso);
    if (!Number.isNaN(endMs) && endMs < now) item.hidden = true;
    else remaining++;
  }
  if (remaining === 0) {
    eventList.hidden = true;
    const empty = document.querySelector('[data-events-empty]');
    const tz = document.querySelector('[data-events-timezone]');
    const dl = document.querySelector('[data-events-download]');
    if (empty) empty.hidden = false;
    if (tz) tz.hidden = true;
    if (dl) dl.hidden = true;
  }
}
