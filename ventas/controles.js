export function el(tag, text) {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  return result;
}
export function button(text, action) {
  const result = el('button', text);
  result.type = 'button';
  result.onclick = action;
  return result;
}
export const params = values => '?' + new URLSearchParams(values);
