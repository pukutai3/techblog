(() => {
  const list = document.getElementById('listing');
  if (!list) return;
  const get = key => (new URLSearchParams(location.search).get(key) || '').trim().slice(0,100);
  const norm = s => s.normalize('NFKC').toLowerCase();
  const q = get('q'), category = get('category'), month = get('month');
  if (!q && !category && !month) return;
  const tokens = norm(q).split(/\s+/).filter(Boolean);
  document.querySelector('[name=q]').value=q;
  const by = document.getElementById('list-title');
  by.textContent = q ? '「'+q+'」の検索結果' : (category || month);
  document.getElementById('clear').hidden = false;
  const noPosts = document.getElementById('empty');
  if (noPosts) noPosts.hidden = true;
  let hits = 0;
  for (const el of [...list.children, document.getElementById('about-hit')]) {
    if (!el) continue;
    const text = norm(el.textContent+' '+(el.dataset.text || ''));
    el.hidden = !!((category && category!==el.dataset.cat) || (month && month!==el.dataset.month) || tokens.some(t=>!text.includes(t)));
    if(!el.hidden) hits++;
  }
  const result = document.getElementById('result');
  result.textContent = hits ? hits+'件' : '見つかりませんでした。別の言葉でお試しください。';
  result.hidden=false;
})();
