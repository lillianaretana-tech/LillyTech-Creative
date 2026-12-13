import { calcularLinea, calcularTotales, importe, fechaLocal, fechaVisible } from './importes.js';

const quotes = '/rest/v1/cotizaciones_clientes';
const profile = '/rest/v1/perfil_cotizaciones';
const size = 20;
const maxItems = 100;
const brand = 'LillyTech Creative';

const editorMarkup = `
  <fieldset><legend>Cliente y vigencia</legend><div class="ventas-grid">
    <label>Cliente o empresa<input name="client" maxlength="120"></label>
    <label>Persona de contacto<input name="contact" maxlength="120"></label>
    <label>Correo<input name="email" type="email" maxlength="150"></label>
    <label>Teléfono<input name="phone" type="tel" maxlength="40"></label>
    <label class="ventas-ancho">Dirección<input name="address" maxlength="240"></label>
    <label class="ventas-ancho">Nombre de la cotización<input name="subject" maxlength="120"></label>
    <label>Fecha<input name="date" type="date" max="9999-12-31"></label>
    <label>Válida hasta<input name="expires" type="date" max="9999-12-31"></label>
  </div></fieldset>
  <fieldset><legend>Productos y servicios</legend>
    <div class="ventas-acciones">
      <button type="button" data-add>Agregar línea manual</button>
      <button type="button" data-catalog>Buscar en catálogo</button>
    </div>
    <div data-items></div>
    <dl class="ventas-totales">
      <div><dt>Subtotal</dt><dd data-total="bruto"></dd></div>
      <div><dt>Descuentos</dt><dd data-total="descuento"></dd></div>
      <div><dt>Impuestos</dt><dd data-total="impuesto"></dd></div>
      <div class="ventas-total"><dt>Total (CRC)</dt><dd data-total="total"></dd></div>
    </dl>
  </fieldset>
  <fieldset><legend>Condiciones comerciales</legend><div class="ventas-grid">
    <label>Condiciones de pago<textarea name="payment" maxlength="1000"></textarea></label>
    <label>Condiciones de entrega<textarea name="delivery" maxlength="1000"></textarea></label>
    <label class="ventas-ancho">Observaciones<textarea name="notes" maxlength="1500"></textarea></label>
  </div></fieldset>
  <div class="ventas-acciones">
    <button type="submit" value="borrador" formnovalidate>Guardar borrador</button>
    <button type="submit" value="lista" class="ventas-principal" formnovalidate>Guardar y preparar PDF</button>
  </div>`;

const lineMarkup = `
  <label class="ventas-ancho">Descripción<textarea data-field="desc" maxlength="700"></textarea></label>
  <label>Cantidad<input data-field="qty" type="number" min="0.001" max="9999.999" step="0.001"></label>
  <label>Precio unitario (CRC)<input data-field="unit" type="number" min="0" max="9999999.99" step="0.01"></label>
  <label>Descuento %<input data-field="discount" type="number" min="0" max="100" step="0.01" placeholder="0"></label>
  <label>Impuesto %<input data-field="tax" type="number" min="0" max="100" step="0.01" placeholder="0"></label>
  <div class="ventas-linea-pie ventas-ancho"><output></output><button type="button">Quitar línea</button></div>`;

const profileMarkup = `
  <div class="ventas-grid">
    <label>Razón social<input name="legalName" maxlength="120"></label>
    <label>Identificación fiscal<input name="taxId" maxlength="50"></label>
    <label>Teléfono<input name="phone" type="tel" maxlength="45"></label>
    <label>Correo<input name="email" type="email" maxlength="150"></label>
    <label>Sitio web<input name="web" maxlength="100"></label>
    <label>Dirección<input name="address" maxlength="160"></label>
  </div>
  <div class="ventas-acciones"><button class="ventas-principal">Guardar datos comerciales</button></div>`;

function el(tag, text) {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  return result;
}
function button(text, action) {
  const result = el('button', text);
  result.type = 'button';
  result.onclick = action;
  return result;
}
function snapshot(form) {
  return Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
}
function restore(form, fields) {
  for (const [key, value] of Object.entries(fields)) {
    const input = form.elements.namedItem(key);
    if (input) input.value = value;
  }
}
function readLine(row) {
  return {
    ...Object.fromEntries([...row.querySelectorAll('[data-field]')].map(input => [
      input.dataset.field, input.value.trim()
    ])),
    ...(row.dataset.product ? { producto_id: row.dataset.product } : {})
  };
}
const emptyLine = item => !item.desc && !item.unit && !item.discount && !item.tax &&
  !item.producto_id && ['', '1'].includes(item.qty);
const params = values => '?' + new URLSearchParams(values);
const money = cents => '₡' + importe(cents);
const rowFilter = id => ({ id: 'eq.' + id });

export function mountCotizaciones(panel, view, request) {
  const title = el('h2');
  title.tabIndex = -1;
  const content = el('div');
  const status = el('p');
  status.className = 'ventas-status';
  status.setAttribute('role', 'status');
  panel.replaceChildren(title, status, content);
  let dirty = false;
  let busy = false;
  let serial = 0;

  function tell(message = '', error = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', error);
  }

  function open(label) {
    serial++;
    title.textContent = label;
    content.replaceChildren();
    tell();
    title.focus();
    return serial;
  }

  panel.requestClose = () => {
    if (busy) {
      tell('Esperá a que termine el guardado.');
      return false;
    }
    return !dirty || confirm('Hay cambios sin guardar. ¿Querés salir de esta pantalla?');
  };

  const getProfile = async () => (await request(profile + '?select=datos&limit=1'))[0]?.datos || {};

  async function saveQuote(record, datos, estado) {
    const changes = { datos, estado, revision: crypto.randomUUID(), actualizado: new Date().toISOString() };
    const filter = rowFilter(record.id);
    // A retry can identify a write whose response was lost without duplicating the quote.
    if (record.pending) {
      const [saved] = await request(quotes + params(filter));
      if (saved?.revision === record.pending) record.revision = saved.revision;
    }
    record.pending = changes.revision;
    const [saved] = record.revision
      ? await request(quotes + params({ ...filter, revision: 'eq.' + record.revision }), 'PATCH', changes)
      : await request(quotes, 'POST', { ...changes, id: record.id });
    if (!saved) throw Error('Esta cotización cambió en otra sesión. Abrila desde el historial antes de editarla.');
    return saved;
  }

  function openEditor(saved, duplicate = false) {
    const record = saved && !duplicate ? { ...saved } : { id: crypto.randomUUID() };
    const data = saved?.datos || { fields: { date: fechaLocal() }, items: [] };
    const label = duplicate ? 'Duplicar cotización' : saved ? 'Editar cotización' : 'Nueva cotización';
    open(label);
    dirty = duplicate;
    const form = el('form');
    form.innerHTML = editorMarkup;
    content.append(form);
    restore(form, duplicate ? { ...data.fields, date: fechaLocal(), expires: '' } : data.fields);
    const rows = form.querySelector('[data-items]');
    const items = () => [...rows.children].map(readLine);

    function recalc() {
      for (const row of rows.children) {
        row.querySelector('output').textContent = 'Importe de línea ' + money(calcularLinea(readLine(row)).total);
      }
      const totals = calcularTotales(items().filter(item => item.desc && Number(item.qty) > 0));
      for (const cell of form.querySelectorAll('[data-total]')) cell.textContent = money(totals[cell.dataset.total]);
    }

    // Adapted from the original editor's cAddItem, cRows and snapshot/restore flow.
    function addItem(item = { qty: '1' }, focus = false) {
      if (rows.children.length >= maxItems) {
        tell('La cotización admite hasta ' + maxItems + ' líneas.', true);
        return;
      }
      const row = el('div');
      row.className = 'cItem';
      row.innerHTML = lineMarkup;
      if (item.producto_id) row.dataset.product = item.producto_id;
      for (const input of row.querySelectorAll('[data-field]')) input.value = item[input.dataset.field] ?? '';
      row.querySelector('button').onclick = () => {
        row.remove();
        dirty = true;
        recalc();
      };
      rows.append(row);
      if (focus) {
        row.querySelector('textarea').focus();
        dirty = true;
      }
      recalc();
    }

    for (const item of data.items || []) addItem(item);
    if (!rows.children.length) addItem();
    form.oninput = () => {
      dirty = true;
      recalc();
    };
    form.querySelector('[data-add]').onclick = () => addItem(undefined, true);
    form.querySelector('[data-catalog]').onclick = () => {
      if (rows.children.length >= maxItems && ![...rows.children].some(row => emptyLine(readLine(row)))) {
        tell('La cotización admite hasta ' + maxItems + ' líneas.', true);
        return;
      }
      form.hidden = true;
      tell();
      title.textContent = 'Catálogo de Creative';
      browseCatalog(product => {
        form.hidden = false;
        title.textContent = label;
        title.focus();
        if (product) {
          const blank = [...rows.children].find(row => emptyLine(readLine(row)));
          blank?.remove();
          addItem({ desc: product.nombre, qty: '1', producto_id: product.id }, true);
        }
      });
    };

    form.onsubmit = async event => {
      event.preventDefault();
      if (busy) return;
      const estado = event.submitter?.value || 'borrador';
      const fields = snapshot(form);
      const lines = items().filter(item => !emptyLine(item));
      if (estado === 'lista') {
        if (!fields.client || !fields.date || !fields.expires || !lines.length) {
          tell('Completá el cliente, la fecha, la vigencia y al menos una línea para preparar el PDF.', true);
          return;
        }
        if (fields.expires < fields.date) {
          tell('La vigencia debe ser igual o posterior a la fecha de la cotización.', true);
          form.elements.expires.focus();
          return;
        }
        if (lines.some(item => !item.desc || !item.qty || !item.unit)) {
          tell('Completá la descripción, cantidad y precio de cada línea que agregaste.', true);
          return;
        }
      }
      if (!form.reportValidity()) return;
      const fieldsets = [...form.querySelectorAll('fieldset')];
      const controls = [...form.querySelectorAll('button[type="submit"]')];
      for (const fieldset of fieldsets) fieldset.disabled = true;
      for (const control of controls) control.disabled = true;
      busy = true;
      tell('Guardando…');
      try {
        const issuer = record.datos?.issuer ?? (estado === 'lista' ? await getProfile() : null);
        const result = await saveQuote(record, { fields, items: lines, issuer }, estado);
        if (!panel.isConnected) return;
        Object.assign(record, result, { pending: null });
        dirty = false;
        if (estado === 'lista') await openPdf(result, () => openEditor(result));
        else tell('Borrador guardado.');
      } catch (error) {
        tell('No se pudo guardar. ' + error.message, true);
      } finally {
        busy = false;
        for (const fieldset of fieldsets) fieldset.disabled = false;
        for (const control of controls) control.disabled = false;
      }
    };
  }

  function browseCatalog(close) {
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
    buttons.append(el('button', 'Buscar'), button('Volver a la cotización', () => dismiss()));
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

  async function openHistory(offset = 0) {
    const current = open('Historial de cotizaciones');
    dirty = false;
    tell('Cargando cotizaciones…');
    try {
      const entries = await request(quotes + params({
        select: 'id,revision,estado,datos,actualizado',
        order: 'actualizado.desc,id.desc', offset, limit: size + 1
      }));
      if (!panel.isConnected || current !== serial) return;
      tell(entries.length ? '' : 'Todavía no hay cotizaciones guardadas.');
      const list = el('ul');
      list.className = 'ventas-lista';
      for (const entry of entries.slice(0, size)) {
        const li = el('li');
        const { fields, items } = entry.datos;
        const name = fields.subject || fields.client || 'Cotización sin nombre';
        li.append(el('strong', name));
        const meta = [fields.subject && fields.client, fechaVisible(fields.date),
          entry.estado === 'lista' ? 'Lista' : 'Borrador', money(calcularTotales(items).total)];
        li.append(el('p', meta.filter(Boolean).join(' · ')));
        const actions = el('div');
        actions.className = 'ventas-acciones';
        actions.append(button('Editar', () => openEditor(entry)), button('Duplicar', () => openEditor(entry, true)));
        if (entry.estado === 'lista') actions.append(button('Ver opciones de PDF',
          () => openPdf(entry, () => openHistory(offset))));
        li.append(actions);
        list.append(li);
      }
      content.append(list);
      const pager = el('div');
      pager.className = 'ventas-acciones';
      if (offset) pager.append(button('Página anterior', () => openHistory(offset - size)));
      if (entries.length > size) pager.append(button('Página siguiente', () => openHistory(offset + size)));
      content.append(pager);
    } catch (error) {
      if (current !== serial) return;
      tell('No se pudo cargar el historial. ' + error.message, true);
      content.append(button('Reintentar', () => openHistory(offset)));
    }
  }

  async function openPdf(entry, back) {
    const current = open('PDF de la cotización');
    const summary = el('p', entry.datos.fields.subject || entry.datos.fields.client);
    const actions = el('div');
    actions.className = 'ventas-acciones';
    actions.append(button('Volver', back));
    content.append(summary, actions);
    tell('Preparando el PDF…');
    try {
      const { createQuotePdf } = await import('./pdf.js');
      const file = await createQuotePdf(entry.datos);
      if (!panel.isConnected || current !== serial) return;
      const download = button('Descargar PDF', () => {
        const url = URL.createObjectURL(file);
        const link = el('a');
        link.href = url;
        link.download = file.name;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      });
      download.className = 'ventas-principal';
      actions.prepend(download);
      const payload = { files: [file], title: 'Cotización · ' + brand };
      if (navigator.canShare?.(payload)) {
        actions.insertBefore(button('Compartir PDF', async () => {
          try {
            await navigator.share(payload);
          } catch (error) {
            if (error.name !== 'AbortError') tell('Podés descargar el PDF y adjuntarlo desde tu teléfono.', true);
          }
        }), actions.lastChild);
        tell('PDF listo.');
      } else tell('PDF listo. Descargalo para adjuntarlo desde tu dispositivo.');
    } catch (error) {
      if (current !== serial) return;
      tell('La cotización está guardada. No se pudo preparar el PDF. ' + error.message, true);
      actions.prepend(button('Reintentar PDF', () => openPdf(entry, back)));
    }
  }

  async function openProfile() {
    const current = open('Datos comerciales del PDF');
    tell('Cargando datos comerciales…');
    try {
      const details = await getProfile();
      if (!panel.isConnected || current !== serial) return;
      const form = el('form');
      form.innerHTML = profileMarkup;
      restore(form, details);
      content.append(form);
      tell('Los campos son opcionales. Se aplican al preparar por primera vez el PDF de una cotización.');
      form.oninput = () => { dirty = true; };
      form.onsubmit = async event => {
        event.preventDefault();
        if (busy) return;
        const data = snapshot(form);
        const inputs = [...form.elements];
        for (const input of inputs) input.disabled = true;
        busy = true;
        try {
          await request(profile + '?on_conflict=usuario_id', 'POST', { datos: data },
            'resolution=merge-duplicates,return=representation');
          dirty = false;
          tell('Datos comerciales guardados.');
        } catch (error) {
          tell('No se pudieron guardar los datos. ' + error.message, true);
        } finally {
          busy = false;
          for (const input of inputs) input.disabled = false;
        }
      };
    } catch (error) {
      if (current !== serial) return;
      tell('No se pudieron cargar los datos. ' + error.message, true);
      content.append(button('Reintentar', openProfile));
    }
  }

  if (view === 'ventas-nueva') openEditor();
  else if (view === 'ventas-historial') openHistory();
  else openProfile();
}
