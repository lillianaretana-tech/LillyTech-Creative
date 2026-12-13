// Cada línea se redondea a centavos antes de sumar el documento.
function escalar(valor, factor) {
  const numero = Number(valor);
  return BigInt(Number.isFinite(numero) && numero > 0 ? Math.round(numero * factor) : 0);
}

function redondear(numerador, divisor) {
  return (numerador + divisor / 2n) / divisor;
}

export function calcularLinea(item) {
  const bruto = redondear(escalar(item.qty, 1000) * escalar(item.unit, 100), 1000n);
  const descuento = redondear(bruto * escalar(item.discount, 100), 10000n);
  const neto = bruto - descuento;
  const impuesto = redondear(neto * escalar(item.tax, 100), 10000n);
  return { bruto: Number(bruto), descuento: Number(descuento), neto: Number(neto),
    impuesto: Number(impuesto), total: Number(neto + impuesto) };
}

export function calcularTotales(items) {
  return items.map(calcularLinea).reduce((sum, line) => ({
    bruto: sum.bruto + line.bruto,
    descuento: sum.descuento + line.descuento,
    neto: sum.neto + line.neto,
    impuesto: sum.impuesto + line.impuesto,
    total: sum.total + line.total
  }), { bruto: 0, descuento: 0, neto: 0, impuesto: 0, total: 0 });
}

export const importe = centavos => new Intl.NumberFormat('es-CR', {
  minimumFractionDigits: 2, maximumFractionDigits: 2
}).format(centavos / 100);
export const fechaLocal = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Costa_Rica', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
export const fechaVisible = iso => iso ? iso.split('-').reverse().join('/') : '';
