(() => {
  const section = document.querySelector('#explore');
  const collection = document.querySelector('#collection');
  if (!section || !collection || document.querySelector('#archiveSearch')) return;
  const search = document.createElement('label');
  search.id = 'archiveSearch';
  search.className = 'archive-search';
  search.innerHTML = '<span>SEARCH THE COLLECTION</span><input type="search" placeholder="Search books, films, titles or creators…" autocomplete="off">';
  const head = section.querySelector('.section-head');
  if (head) head.insertAdjacentElement('afterend', search);
  const input = search.querySelector('input');
  let query = '';
  const filter = () => {
    const cards = Array.from(collection.children);
    let shown = 0;
    cards.forEach(card => {
      const match = !query || card.textContent.toLowerCase().includes(query);
      card.hidden = !match;
      if (match) shown++;
    });
    const count = document.querySelector('#count');
    if (count) count.textContent = query ? String(shown).padStart(2, '0') + ' RESULTS' : (collection.children.length + ' ITEMS');
  };
  input.addEventListener('input', () => { query = input.value.trim().toLowerCase(); filter(); });
  const observer = new MutationObserver(filter);
  observer.observe(collection, { childList: true, subtree: false });
  const style = document.createElement('style');
  style.textContent = `
    .archive-search{display:flex;align-items:center;gap:16px;margin:20px 0 10px;padding:12px 0;border-bottom:1px solid #51463d}
    .archive-search span{flex:0 0 auto;font:9px var(--mono);letter-spacing:.13em;color:#8d8176}
    .archive-search input{width:100%;background:transparent;border:0;outline:0;color:#eee;font:12px var(--mono);letter-spacing:.03em}
    .archive-search input::placeholder{color:#6f665e}
    #collection [hidden]{display:none!important}
    @media(max-width:600px){.archive-search{gap:10px}.archive-search span{font-size:8px}.archive-search input{font-size:11px}}
  `;
  document.head.append(style);
})();
