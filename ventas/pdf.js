import { calcularLinea, calcularTotales, importe, fechaVisible } from './importes.js';

const brand = 'LillyTech Creative';
let libraryPromise;

function pdfLibrary() {
  if (!libraryPromise) {
    libraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
      script.integrity = 'sha384-weMABwrltA6jWR8DDe9Jp5blk+tZQh7ugpCsF3JwSA53WZM9/14PjS5LAJNHNjAI';
      script.crossOrigin = 'anonymous';
      script.onload = () => resolve(globalThis.PDFLib);
      script.onerror = () => {
        script.remove();
        reject(Error('No se pudo cargar el generador de PDF.'));
      };
      document.head.append(script);
    }).catch(error => {
      libraryPromise = null;
      throw error;
    });
  }
  return libraryPromise;
}

function wrap(text, font, size, width) {
  const lines = [];
  for (const paragraph of String(text ?? '').normalize('NFC').split(/\r?\n/)) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? line + ' ' + word : word;
      if (font.widthOfTextAtSize(candidate, size) <= width) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const character of word) {
        if (font.widthOfTextAtSize(line + character, size) > width) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }
    lines.push(line);
  }
  return lines;
}

export function createQuotePdf({ fields, items, issuer }) {
  return createCommercialPdf({ fields, items, issuer });
}

export function createPaymentPdf(data) {
  if (!data.pago?.date || !data.pago.method || calcularTotales(data.items).total <= 0) {
    throw Error('La venta requiere un pago registrado para generar la constancia.');
  }
  return createCommercialPdf(data);
}

async function createCommercialPdf({ fields, items, issuer, pago }) {
  const { PDFDocument, StandardFonts, rgb, PageSizes } = await pdfLibrary();
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const supported = new Set(regular.getCharacterSet());
  const clean = value => Array.from(String(value ?? '').normalize('NFC'), character =>
    supported.has(character.codePointAt(0)) || character === '\n' ? character : /\s/.test(character) ? ' ' : '?'
  ).join('');
  const [width, height] = PageSizes.Letter;
  const left = 45;
  const right = width - left;
  const bodyWidth = right - left;
  const bottom = 60;
  const petrol = rgb(0.071, 0.235, 0.275);
  const turquoise = rgb(0.06, 0.51, 0.47);
  const cream = rgb(0.974, 0.953, 0.91);
  const gray = rgb(0.28, 0.37, 0.38);
  const lineColor = rgb(0.82, 0.87, 0.85);
  const white = rgb(1, 1, 1);
  let page;
  let y;

  const type = pago ? 'Constancia de pago' : 'Cotización';
  const subject = pago ? fields.client : fields.subject || fields.client;
  document.setTitle(type + (subject ? ' - ' + clean(subject) : ''));
  document.setAuthor(brand);
  document.setLanguage('es-CR');

  function draw(text, x, baseline, { size = 10, font = regular, color = petrol, align } = {}) {
    const value = clean(text);
    const position = align === 'right' ? x - font.widthOfTextAtSize(value, size) : x;
    page.drawText(value, { x: position, y: baseline, size, font, color });
  }

  function rectangle(x, top, w, h, color) {
    page.drawRectangle({ x, y: top - h, width: w, height: h, color });
  }

  function rule(baseline) {
    page.drawLine({ start: { x: left, y: baseline }, end: { x: right, y: baseline },
      color: lineColor, thickness: 0.65 });
  }

  function newPage(first = false) {
    page = document.addPage(PageSizes.Letter);
    rectangle(left, height - 39, 32, 4, turquoise);
    draw(brand, left, height - 62, { size: first ? 18 : 14, font: bold });
    draw(pago ? 'DOCUMENTO NO FISCAL' : 'COTIZACIÓN COMERCIAL', right, height - 60, { size: 9, font: bold, color: turquoise, align: 'right' });
    rule(height - 74);
    y = height - 94;
  }

  function ensure(space) {
    if (y - space < bottom) newPage();
  }

  function block(label, value) {
    if (!value) return;
    ensure(36);
    draw(label, left, y, { size: 10, font: bold, color: turquoise });
    y -= 16;
    for (const line of wrap(clean(value), regular, 10, bodyWidth)) {
      ensure(14);
      draw(line, left, y);
      y -= 14;
    }
    y -= 10;
  }

  newPage(true);
  for (const line of wrap(clean(pago ? type : fields.subject || 'Propuesta comercial'), bold, 25, bodyWidth)) {
    draw(line, left, y, { size: 25, font: bold });
    y -= 29;
  }
  y -= 3;
  draw((pago ? 'Fecha de pago ' : 'Emitida ') + fechaVisible(pago?.date || fields.date), left, y, { size: 10, color: gray });
  draw(pago ? 'Fecha de venta ' + fechaVisible(fields.date) : 'Válida hasta ' + fechaVisible(fields.expires),
    right, y, { size: 10, color: gray, align: 'right' });
  y -= 26;
  const clientDetails = (pago ? [fields.client] : [fields.client, fields.contact, fields.email, fields.phone, fields.address]).filter(Boolean);
  block(pago ? 'CLIENTE' : 'PREPARADA PARA', clientDetails.join('\n'));

  const columns = [left + 8, left + 238, left + 322, left + 371, left + 420, right - 9];
  function tableHeader() {
    rectangle(left, y, bodyWidth, 24, petrol);
    const names = ['Descripción', 'Cantidad', 'Precio unit.', 'Desc. %', 'Imp. %', 'Importe'];
    names.forEach((name, index) => draw(name, columns[index], y - 15,
      { size: 9, font: bold, color: white, align: index ? 'right' : 'left' }));
    y -= 24;
  }

  y -= 5;
  ensure(49);
  tableHeader();
  items.forEach((item, index) => {
    const values = [String(Number(item.qty)).replace('.', ','), importe(Math.round(Number(item.unit) * 100)),
      item.discount ? String(Number(item.discount)).replace('.', ',') : '0',
      item.tax ? String(Number(item.tax)).replace('.', ',') : '0', importe(calcularLinea(item).total)];
    const description = wrap(clean(item.desc), regular, 9, 174);
    let position = 0;
    while (position < description.length) {
      if (y - 25 < bottom) {
        newPage();
        tableHeader();
      }
      const count = Math.min(Math.floor((y - bottom - 12) / 12), description.length - position);
      const rowHeight = count * 12 + 12;
      if (index % 2 === 0) rectangle(left, y, bodyWidth, rowHeight, cream);
      for (let i = 0; i < count; i++) draw(description[position + i], columns[0], y - 15 - i * 12, { size: 9 });
      if (position === 0) values.forEach((value, i) => draw(value, columns[i + 1], y - 15,
        { size: 9, align: 'right' }));
      y -= rowHeight;
      rule(y);
      position += count;
    }
  });

  const totals = calcularTotales(items);
  y -= 19;
  ensure(112);
  const totalLeft = right - 222;
  draw('Montos en colones costarricenses (CRC)', left, y - 13, { size: 9, color: gray });
  const details = [['Subtotal', totals.bruto], ['Descuentos', totals.descuento], ['Impuestos', totals.impuesto]];
  for (const [label, amount] of details) {
    draw(label, totalLeft + 12, y - 13);
    draw('CRC ' + importe(amount), right - 12, y - 13, { align: 'right' });
    y -= 19;
  }
  rectangle(totalLeft, y - 2, right - totalLeft, 34, petrol);
  draw(pago ? 'Pago recibido' : 'Total', totalLeft + 12, y - 23, { size: 12, font: bold, color: white });
  draw('CRC ' + importe(totals.total), right - 12, y - 23,
    { size: 12, font: bold, color: white, align: 'right' });
  y -= 60;
  if (pago) {
    block('MEDIO DE PAGO', pago.method);
  } else {
    block('CONDICIONES DE PAGO', fields.payment);
    block('CONDICIONES DE ENTREGA', fields.delivery);
    block('OBSERVACIONES', fields.notes);
  }

  if (issuer) {
    const contact = [issuer.legalName, issuer.taxId && 'Identificación fiscal ' + issuer.taxId,
      issuer.phone, issuer.email, issuer.web, issuer.address].filter(Boolean);
    block('CONTACTO COMERCIAL', contact.join(' · '));
  }

  const pages = document.getPages();
  pages.forEach((currentPage, index) => {
    page = currentPage;
    rule(44);
    draw(pago ? brand + ' · Documento no fiscal' : brand, left, 28, { size: 9, font: bold, color: gray });
    draw((index + 1) + ' / ' + pages.length, right, 28, { size: 9, color: gray, align: 'right' });
  });

  const slug = (fields.subject || fields.client || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 55).replace(/-+$/, '');
  const name = [pago ? 'Constancia-de-pago-LillyTech-Creative' : 'Cotizacion-LillyTech-Creative', slug, pago?.date || fields.date].filter(Boolean).join('-') + '.pdf';
  return new File([await document.save()], name, { type: 'application/pdf' });
}
