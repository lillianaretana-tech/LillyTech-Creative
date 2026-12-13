import { calcularTotales, fechaLocal, fechaVisible, importe } from './importes.js';
import { el, button, params } from './controles.js';
import { browseCatalog } from './catalogo.js';

const endpoint = '/rest/v1/ventas_clientes';
const officialPortal = 'https://www.hacienda.go.cr/TRIBU-CR.html';
const documentTypes = { tiquete: 'Tiquete electrónico', factura: 'Factura electrónica' };
const listSize = 20;
const maxItems = 100;
const money = amount => '₡' + importe(amount);
const getId = record => 'eq.' + record.id;

const formMarkup = `
  <fieldset><legend>Venta</legend><div class="ventas-grid">
    <label>Fecha de venta<input type="date" name="date" required max="9999-12-31"></label>
    <div><label for="venta-documento">Comprobante que vas a emitir</label><select id="venta-documento" name="document">
      <option value="tiquete">Tiquete electrónico</option><option value="factura">Factura electrónica</option>
    </select></div>
    <div><label for="venta-condicion">Condición de venta</label><select id="venta-condicion" name="condition">
      <option>Contado</option><option>Crédito</option><option>Otra</option>
    </select></div>
    <div><label for="venta-pago">Medio de pago</label><select id="venta-pago" name="payment">
      <option value="">Seleccionar</option><option>SINPE Móvil</option><option>Efectivo</option>
      <option>Tarjeta</option><option>Transferencia o depósito</option><option>Cheque</option><option>Otro</option>
    </select></div>
  </div></fieldset>
  <fieldset><legend>Datos del cliente</legend><details data-client>
    <summary>Identificación y contacto</summary>
    <div class="ventas-grid">
      <label>Nombre o razón social<input name="client" maxlength="120"></label>
      <label>Identificación<input name="taxId" maxlength="25"></label>
      <label>Correo<input name="email" type="email" maxlength="150"></label>
      <label>Teléfono<input name="phone" type="tel" maxlength="40"></label>
      <label class="ventas-ancho">Dirección<input name="address" maxlength="240"></label>
    </div>
  </details></fieldset>
  <fieldset><legend>Productos y servicios</legend>
    <div class="ventas-acciones">
      <button type="button" data-catalog>Buscar en catálogo</button>
      <button type="button" data-manual>Agregar línea manual</button>
    </div>
    <div data-items></div>
    <dl class="ventas-totales">
      <div><dt>Subtotal</dt><dd data-total="bruto"></dd></div>
      <div><dt>Descuentos</dt><dd data-total="descuento"></dd></div>
      <div><dt>Impuestos</dt><dd data-total="impuesto"></dd></div>
      <div class="ventas-total"><dt>Total estimado (CRC)</dt><dd data-total="total"></dd></div>
    </dl>
  </fieldset>
  <label>Observaciones<textarea name="notes" maxlength="1500"></textarea></label>
  <div class="ventas-acciones"><button class="ventas-principal">Guardar y ver resumen</button></div>`;

const lineMarkup = `
  <label class="ventas-ancho">Descripción<textarea data-field="desc" maxlength="700" required></textarea></label>
  <label>Cantidad<input data-field="qty" type="number" min="0.001" max="9999.999" step="0.001" required></label>
  <label>Precio de venta (CRC)<input data-field="unit" type="number" min="0" max="9999999.99" step="0.01" required></label>
  <label>Descuento %<input data-field="discount" type="number" min="0" max="100" step="0.01" placeholder="0"></label>
  <label>Impuesto %<input data-field="tax" type="number" min="0" max="100" step="0.01" placeholder="0"></label>
  <label class="ventas-ancho">Código CABYS (opcional)<input data-field="cabys" inputmode="numeric" maxlength="13" pattern="[0-9]{13}"></label>
  <div class="ventas-linea-pie ventas-ancho"><span data-source></span><button type="button">Quitar línea</button></div>`;

function actionBar(...controls) {
  const bar = el('div');
  bar.className = 'ventas-acciones';
  bar.append(...controls);
  return bar;
}

function summaryText({ fields, items }) {
  const totals = calcularTotales(items);
  return [
    documentTypes[fields.document],
    'Fecha de venta ' + fechaVisible(fields.date),
    fields.client && 'Cliente · ' + fields.client,
    fields.taxId && 'Identificación · ' + fields.taxId,
    fields.email && 'Correo · ' + fields.email,
    fields.phone && 'Teléfono · ' + fields.phone,
    fields.address && 'Dirección · ' + fields.address,
    'Condición · ' + fields.condition,
    fields.payment && 'Medio de pago · ' + fields.payment,
    '',
    ...items.map(item => [
      item.desc, 'Cantidad ' + item.qty, 'Precio unitario ' + money(Math.round(Number(item.unit) * 100)),
      'Descuento ' + (item.discount || '0') + ' %', 'Impuesto ' + (item.tax || '0') + ' %',
      item.cabys && 'CABYS ' + item.cabys
    ].filter(Boolean).join(' · ')),
    '',
    'Subtotal ' + money(totals.bruto), 'Descuentos ' + money(totals.descuento),
    'Impuestos ' + money(totals.impuesto), 'Total estimado ' + money(totals.total),
    fields.notes && 'Observaciones · ' + fields.notes
  ].filter(Boolean).join('\n');
}

export function mountVentas(panel, view, request, quote) {
  const title = el('h2');
  title.tabIndex = -1;
  const status = el('p');
  status.className = 'ventas-status';
  status.setAttribute('role', 'status');
  const content = el('div');
  panel.replaceChildren(title, status, content);
  let serial = 0;
  let dirty = false;
  let busy = false;

  function tell(message = '', error = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', error);
  }

  function open(label) {
    const current = ++serial;
    title.textContent = label;
    content.replaceChildren();
    tell();
    title.focus();
    return current;
  }

  const isCurrent = screen => screen === serial && panel.isConnected;
  panel.requestClose = () => {
    if (busy) {
      tell('Esperá a que termine el guardado.');
      return false;
    }
    return !dirty || confirm('Hay cambios sin guardar. ¿Querés salir?');
  };

  async function persist(record, payload) {
    const revision = crypto.randomUUID();
    const changes = { ...payload, revision };
    try {
      const [saved] = record.revision
        ? await request(endpoint + params({ id: getId(record), revision: 'eq.' + record.revision }),
          'PATCH', { ...changes, actualizado: new Date().toISOString() })
        : await request(endpoint, 'POST', {
          id: record.id, cotizacion_id: record.cotizacion_id || null, ...changes
        });
      if (!saved) throw Error('La venta cambió en otra sesión. Abrila de nuevo desde el historial.');
      return saved;
    } catch (error) {
      const filter = record.revision || !record.cotizacion_id
        ? { id: getId(record) } : { cotizacion_id: 'eq.' + record.cotizacion_id };
      const [recovered] = await request(endpoint + params(filter)).catch(() => []);
      if (recovered?.revision === revision) return recovered;
      if (!record.revision && recovered) {
        throw Error('Esta venta ya se guardó. Abrila desde Historial de ventas.');
      }
      throw error;
    }
  }

  function openEditor(saved) {
    const record = saved || { id: crypto.randomUUID() };
    const heading = record.cotizacion_id ? 'Preparar venta desde cotización' :
      record.revision ? 'Editar venta' : 'Venta rápida';
    const fields = record.datos?.fields || { date: fechaLocal(), document: 'tiquete', condition: 'Contado' };
    open(heading);
    dirty = false;
    const form = el('form');
    form.innerHTML = formMarkup;
    content.append(form);
    for (const input of form.querySelectorAll('[name]')) {
      if (fields[input.name] !== undefined) input.value = fields[input.name];
    }
    const client = form.querySelector('[data-client]');
    const updateReceiver = () => { client.open = form.elements.document.value === 'factura'; };
    form.elements.document.onchange = updateReceiver;
    form.addEventListener('invalid', event => {
      if (client.contains(event.target)) client.open = true;
    }, true);
    updateReceiver();
    const rows = form.querySelector('[data-items]');

    function getItems() {
      return [...rows.children].map(row => ({
        ...Object.fromEntries([...row.querySelectorAll('[data-field]')].map(input => [
          input.dataset.field, input.value.trim()
        ])),
        ...(row.dataset.product ? { producto_id: row.dataset.product } : {})
      }));
    }

    function recalc() {
      const amounts = calcularTotales(getItems());
      for (const value of form.querySelectorAll('[data-total]')) {
        value.textContent = money(amounts[value.dataset.total]);
      }
    }

    function addLine(item, focus = false) {
      const row = el('div');
      row.className = 'cItem';
      row.innerHTML = lineMarkup;
      if (item.producto_id) row.dataset.product = item.producto_id;
      row.querySelector('[data-source]').textContent = item.producto_id ? 'Vinculado a Inventario' : 'Línea manual';
      for (const input of row.querySelectorAll('[data-field]')) input.value = item[input.dataset.field] ?? '';
      row.querySelector('button').onclick = () => {
        row.remove();
        dirty = true;
        recalc();
      };
      rows.append(row);
      if (focus) {
        dirty = true;
        row.querySelector(item.producto_id ? '[data-field=unit]' : 'textarea').focus();
      }
    }

    function canAdd() {
      if (rows.children.length < maxItems) return true;
      tell('La venta admite hasta ' + maxItems + ' líneas.', true);
      return false;
    }

    for (const item of record.datos?.items || []) addLine(item);
    recalc();
    form.oninput = () => {
      dirty = true;
      recalc();
    };
    form.querySelector('[data-manual]').onclick = () => {
      if (canAdd()) addLine({ qty: '1' }, true);
    };
    form.querySelector('[data-catalog]').onclick = () => {
      if (!canAdd()) return;
      form.hidden = true;
      title.textContent = 'Catálogo de Creative';
      browseCatalog({ content, request, tell, backLabel: 'Volver a la venta', close: product => {
        form.hidden = false;
        title.textContent = heading;
        if (product) addLine({ desc: product.nombre, qty: '1', producto_id: product.id }, true);
        else title.focus();
      } });
    };

    form.onsubmit = async event => {
      event.preventDefault();
      if (busy) return;
      const values = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
      const items = getItems();
      if (!items.length || items.some(item => !item.desc)) {
        tell('Agregá al menos una línea y completá su descripción.', true);
        return;
      }
      if (values.document === 'factura' && (!values.client || !values.taxId)) {
        client.open = true;
        tell('Ingresá el nombre y la identificación del cliente para preparar la factura.', true);
        form.elements[values.client ? 'taxId' : 'client'].focus();
        return;
      }
      const inputs = [...form.elements];
      busy = true;
      for (const input of inputs) input.disabled = true;
      tell('Guardando…');
      try {
        const result = await persist(record, { datos: { fields: values, items } });
        dirty = false;
        if (panel.isConnected) openSummary(result);
      } catch (error) {
        tell('No se pudo guardar. ' + error.message, true);
      } finally {
        busy = false;
        for (const input of inputs) input.disabled = false;
      }
    };
  }

  function openSummary(record) {
    open('Resumen para Tico Factura');
    dirty = false;
    const instructions = el('p', 'Usá este resumen para emitir el comprobante en Tico Factura y verificá ahí los importes y códigos CABYS. Después podés anotar aquí la clave numérica.');
    const summary = el('pre', summaryText(record.datos));
    summary.className = 'ventas-resumen';
    const official = el('a', 'Ir al portal de Hacienda');
    official.href = officialPortal;
    official.target = '_blank';
    official.rel = 'noopener noreferrer';
    const copy = button('Copiar resumen', async () => {
      try {
        await navigator.clipboard.writeText(summary.textContent);
        tell('Resumen copiado.');
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(summary);
        selection.removeAllRanges();
        selection.addRange(range);
        tell('Resumen seleccionado. Podés copiarlo con el menú del dispositivo.');
      }
    });
    const actions = actionBar(copy, official, button('Historial de ventas', () => {
      if (panel.requestClose()) openHistory();
    }));
    if (!record.clave_comprobante) actions.append(button('Editar venta', () => {
      if (panel.requestClose()) openEditor(record);
    }));
    content.append(instructions, summary, actions);

    const reference = el('form');
    reference.innerHTML = `
      <fieldset><legend>Comprobante emitido en Tico Factura</legend>
        <label>Clave numérica<input name="key" inputmode="numeric" maxlength="50" pattern="[0-9]{50}" required></label>
        <div class="ventas-acciones"><button type="submit">Guardar clave</button></div>
      </fieldset>`;
    const input = reference.elements.key;
    input.value = record.clave_comprobante || '';
    input.oninput = () => { dirty = input.value !== (record.clave_comprobante || ''); };
    reference.onsubmit = async event => {
      event.preventDefault();
      if (busy) return;
      busy = true;
      const fieldset = reference.querySelector('fieldset');
      fieldset.disabled = true;
      try {
        const result = await persist(record, { clave_comprobante: input.value });
        if (!panel.isConnected) return;
        openSummary(result);
        tell('Clave guardada en Creative.');
      } catch (error) {
        tell('No se pudo registrar la clave. ' + (/duplicate key/i.test(error.message)
          ? 'Esa clave ya está asociada a otra venta.' : error.message), true);
      } finally {
        busy = false;
        fieldset.disabled = false;
      }
    };
    content.append(reference);
    if (record.clave_comprobante) tell('Clave registrada manualmente.');
  }

  async function openHistory(offset = 0) {
    const screen = open('Historial de ventas');
    dirty = false;
    tell('Cargando ventas…');
    try {
      const records = await request(endpoint + params({ order: 'actualizado.desc,id.desc', offset, limit: listSize + 1 }));
      if (!isCurrent(screen)) return;
      tell(records.length ? '' : 'Todavía no hay ventas registradas.');
      const list = el('ul');
      list.className = 'ventas-lista';
      for (const record of records.slice(0, listSize)) {
        const item = el('li');
        const { fields, items } = record.datos;
        item.append(el('strong', fields.client || 'Consumidor final'));
        const info = [fechaVisible(fields.date), documentTypes[fields.document],
          record.clave_comprobante ? 'Clave registrada' : 'Sin clave registrada', money(calcularTotales(items).total)];
        item.append(el('p', info.filter(Boolean).join(' · ')), button('Ver venta', () => openSummary(record)));
        list.append(item);
      }
      content.append(list);
      const pager = actionBar();
      if (offset) pager.append(button('Página anterior', () => openHistory(offset - listSize)));
      if (records.length > listSize) pager.append(button('Página siguiente', () => openHistory(offset + listSize)));
      content.append(pager);
    } catch (error) {
      if (!isCurrent(screen)) return;
      tell('No se pudo cargar el historial. ' + error.message, true);
      content.append(button('Reintentar', () => openHistory(offset)));
    }
  }

  async function openQuoteSale() {
    const screen = open('Preparar venta desde cotización');
    tell('Buscando la venta vinculada…');
    try {
      const [existing] = await request(endpoint + params({ cotizacion_id: 'eq.' + quote.id }));
      if (!isCurrent(screen)) return;
      if (existing) {
        openSummary(existing);
        return;
      }
      const { client, email, phone, address, notes } = quote.datos.fields;
      openEditor({
        id: crypto.randomUUID(),
        cotizacion_id: quote.id,
        datos: {
          fields: { client, email, phone, address, notes, date: fechaLocal(), document: 'factura', condition: 'Contado' },
          items: quote.datos.items
        }
      });
    } catch (error) {
      if (!isCurrent(screen)) return;
      tell('No se pudo consultar la venta. ' + error.message, true);
      content.append(button('Reintentar', openQuoteSale));
    }
  }

  if (view === 'ventas-venta-historial') openHistory();
  else if (quote) openQuoteSale();
  else openEditor();
}
