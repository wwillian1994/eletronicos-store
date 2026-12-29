(() => {
  const cards = [...document.querySelectorAll('.products .card')];
  const search = document.getElementById('product-search');
  const model = document.getElementById('model-filter');
  const price = document.getElementById('price-filter');
  const sortOrder = document.getElementById('sort-order');
  const clearFilters = document.getElementById('clear-filters');
  const productList = document.querySelector('.products');
  const count = document.getElementById('catalog-count');
  const empty = document.getElementById('empty-results');
  if (!cards.length || !search || !model || !price || !sortOrder || !clearFilters || !productList || !count || !empty) return;

  const names = [...new Set(cards.map(card => card.querySelector('h2')?.textContent.trim()).filter(Boolean))].sort();
  const originalPosition = new Map(cards.map((card, index) => [card, index]));
  names.forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    model.appendChild(option);
  });

  function filterProducts() {
    const term = search.value.trim().toLocaleLowerCase('pt-BR');
    const selectedModel = model.value;
    const [minPrice, maxPrice] = price.value ? price.value.split('-').map(Number) : [0, Infinity];
    const orderedCards = [...cards];

    if (sortOrder.value === 'price-asc') {
      orderedCards.sort((a, b) => getPrice(a) - getPrice(b) || originalPosition.get(a) - originalPosition.get(b));
    } else if (sortOrder.value === 'price-desc') {
      orderedCards.sort((a, b) => getPrice(b) - getPrice(a) || originalPosition.get(a) - originalPosition.get(b));
    }

    productList.append(...orderedCards);
    let visible = 0;

    orderedCards.forEach(card => {
      const name = card.querySelector('h2')?.textContent.trim() || '';
      const text = card.textContent.toLocaleLowerCase('pt-BR');
      const numericPrice = getPrice(card);
      const matches = (!term || text.includes(term))
        && (!selectedModel || name === selectedModel)
        && numericPrice >= minPrice
        && numericPrice <= maxPrice;
      card.hidden = !matches;
      if (matches) visible++;
    });

    count.textContent = visible === 1 ? '1 produto encontrado' : visible + ' produtos encontrados';
    empty.style.display = visible ? 'none' : 'block';
  }

  function getPrice(card) {
    const rawPrice = card.querySelector('.price')?.textContent || '';
    return Number(rawPrice.replace(/[^0-9]/g, ''));
  }

  search.addEventListener('input', filterProducts);
  model.addEventListener('change', filterProducts);
  price.addEventListener('change', filterProducts);
  sortOrder.addEventListener('change', filterProducts);
  clearFilters.addEventListener('click', () => {
    search.value = '';
    model.value = '';
    price.value = '';
    sortOrder.value = 'original';
    filterProducts();
    search.focus();
  });
  filterProducts();
})();
