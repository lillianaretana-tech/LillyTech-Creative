import { el, button, params } from './controles.js';

const size = 20;

export function browseCatalog({ content, request, tell, close, backLabel = 'Volver a la cotización' }) {
  const catalog = el('div');
  catalog.dataset.vista = 'catalogo';
  const search = el('form');
  search.innerHTML = '<label>Buscar por nombre<input name="query" type="search" maxlength="120"></label>';
  const buttons = el('div');
  buttons.className = 'ventas-acciones';
  const results = el('ul');
  results.className = 'ventas-lista';
  const pager = el('div');
  pager.className = 'ventas-acciones';
  buttons.append(el('button', 'Buscar'), button(backLabel, () => dismiss()));
  search.append(buttons);
  catalog.append(search, results, pager);
  content.append(catalog);
  search.elements.query.focus();
  let catalogSerial = 0;
  function dismiss(product) {
    catalog.remove();
    tell();
    close(product);
  }
  async function load(offset = 0) {
    const current = ++catalogSerial;
    const query = search.elements.query.value.trim();
    const filter = { select: 'id,nombre,unidad', order: 'nombre.asc,id.asc',
      limit: String(size + 1), offset: String(offset) };
    // PostgREST accepts * as the ILIKE wildcard. Escape user-supplied wildcard characters.
    if (query) filter.nombre = 'ilike.*' + query.replace(/[\\%_*]/g, '\\$&') + '*';
    tell('Buscando artículos…');
    results.replaceChildren();
    pager.replaceChildren();
    try {
      const entries = await request('/rest/v1/inventario' + params(filter));
      if (!catalog.isConnected || current !== catalogSerial) return;
      tell(entries.length ? '' : 'No se encontraron artículos. Podés agregar una línea manual.');
      for (const product of entries.slice(0, size)) {
        const li = el('li');
        li.append(button(product.unidad ? product.nombre + ' · ' + product.unidad : product.nombre,
          () => dismiss(product)));
        results.append(li);
      }
      if (offset) pager.append(button('Anterior', () => load(offset - size)));
      if (entries.length > size) pager.append(button('Siguiente', () => load(offset + size)));
    } catch (error) {
      if (catalog.isConnected && current === catalogSerial) tell('No se pudo cargar el catálogo. ' + error.message, true);
    }
  }
  search.onsubmit = event => {
    event.preventDefault();
    load();
  };
  load();
}
