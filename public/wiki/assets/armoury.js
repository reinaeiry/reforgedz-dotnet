(() => {
  const root = document.getElementById('armoury');
  const [search, group, tier, reset] = root.querySelector('.filters').children;
  const items = [...root.querySelector('.catalogue').children];
  const clean = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let active;
  function filter() {
    let count = 0;
    const term = clean(search.value);
    for (const item of items) {
      item.hidden = (group.value && item.dataset.group !== group.value) ||
        (tier.value && !item.dataset.tiers.split(' ').includes(tier.value)) ||
        !clean(item.querySelector('.gun').textContent).includes(term);
      if (!item.hidden) count++;
    }
    root.querySelector('[role=status]').textContent = count ? count + (count === 1 ? ' gun' : ' guns') : 'No matches. Try another name or reset the filters.';
  }
  root.addEventListener('input', filter);
  reset.onclick = () => {
    search.value = group.value = tier.value = '';
    filter();
  };
  function reveal() {
    const previous = active;
    active = items.find(item => item.querySelector('article').id === location.hash.slice(1));
    if (active) active.hidden = false;
    else filter();
    const target = active?.querySelector('article') || previous?.querySelector('.gun');
    if (target) {
      target.focus({preventScroll:true});
      target.scrollIntoView({block:active ? 'start' : 'center'});
    }
  }
  window.addEventListener('hashchange', reveal);
  filter();
  reveal();
})();
