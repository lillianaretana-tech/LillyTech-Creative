import { el, button } from '../ventas/controles.js';

const roles = {
  admin: 'Administración',
  ventas: 'Facturación y ventas',
  inventario: 'Gestión de inventario',
  consulta: 'Consulta de inventario'
};

const roleOptions = Object.entries(roles);
const catalog = '/rest/v1/rpc/creative_catalogo';

export async function mountStock(panel, request) {
  const title = el('h2', 'Inventario');
  const status = el('p');
  status.setAttribute('role', 'status');
  const searchForm = el('form');
  searchForm.innerHTML = '<label>Buscar artículo<input type="search" name="producto" maxlength="120"></label>';
  searchForm.append(el('button','Buscar'));
  const results = el('ul');
  results.className = 'ventas-lista';
  const paging = el('div');
  paging.className = 'ventas-acciones';
  panel.replaceChildren(title, searchForm, status, results, paging);
  let sequence = 0;
  async function load(offset = 0) {
    const current = ++sequence;
    const query = searchForm.elements.producto.value.trim();
    status.textContent = 'Cargando inventario…';
    try {
      const rows = await request(catalog, 'POST', {p_buscar:query, p_desde:offset, p_limite:31});
      if (current !== sequence || !panel.isConnected) return;
      const entries = rows.slice(0,30).map(row => {
        const item = el('li');
        item.append(el('strong',row.nombre),el('p','Disponible: '+row.existencia+' '+row.unidad));
        return item;
      });
      results.replaceChildren(...entries);
      paging.replaceChildren();
      if (offset) paging.append(button('Anterior',()=>load(offset-30)));
      if (rows.length>30) paging.append(button('Siguiente',()=>load(offset+30)));
      status.textContent = rows.length ? '' : 'No se encontraron artículos.';
    } catch (error) {
      if (current === sequence && panel.isConnected) status.textContent = 'No se pudo cargar el inventario. '+error.message;
    }
  }
  searchForm.onsubmit = event => { event.preventDefault();load(); };
  await load();
}

export function mountTeam(panel, request) {
  const heading = el('h2', 'Personal y acceso');
  const status = el('p');
  status.setAttribute('role','status');
  const content = el('div');
  panel.replaceChildren(heading,status,content);
  let busy = false;
  let dirty = false;

  panel.requestClose = () => !busy && (!dirty || window.confirm('Hay cambios sin guardar. ¿Querés salir?'));

  async function openList(message = '') {
    dirty = false;
    content.replaceChildren();
    status.textContent = 'Cargando personal…';
    try {
      const members = await request('/rest/v1/rpc/creative_equipo', 'POST', {});
      if (!panel.isConnected) return;
      const list = el('ul');
      list.className = 'ventas-lista';
      for (const member of members) {
        const row = el('li');
        row.append(el('strong',member.nombre),el('p',member.correo),
          el('p',roles[member.perfil] + ' · ' + (member.titular ? 'Titular' : member.activo ? 'Activo' : 'Suspendido')));
        if (!member.titular) row.append(button('Editar perfil',()=>edit(member)));
        list.append(row);
      }
      content.append(button('Asignar acceso',()=>edit()),list);
      status.textContent = message;
    } catch (error) {
      if (!panel.isConnected) return;
      status.textContent = 'No se pudo cargar el personal. '+error.message;
      content.append(button('Reintentar',()=>openList()));
    }
  }

  function edit(member) {
    content.replaceChildren();
    status.textContent = '';
    const form = el('form');
    form.innerHTML = `
      <fieldset><legend>${member ? 'Editar perfil' : 'Asignar acceso'}</legend>
        <div class="ventas-grid">
          <label>Nombre<input name="nombre" maxlength="100" required></label>
          <label>Correo de acceso<input name="correo" type="email" maxlength="254" required></label>
          <div><label for="perfil-personal">Perfil</label><select id="perfil-personal" name="perfil"></select></div>
          <label>Estado<select name="estado"><option value="activo">Activo</option><option value="suspendido">Suspendido</option></select></label>
        </div>
        <p>La persona debe tener una cuenta de acceso confirmada con ese correo.</p>
        <button class="ventas-principal">Guardar perfil</button>
      </fieldset>`;
    const fields = form.elements;
    for (const [value,text] of roleOptions) fields.perfil.add(new Option(text,value));
    fields.perfil.value = member?.perfil || 'consulta';
    fields.correo.value = member?.correo || '';
    fields.correo.readOnly = Boolean(member);
    fields.nombre.value = member?.nombre || '';
    fields.estado.value = member?.activo === false ? 'suspendido' : 'activo';
    form.oninput = () => { dirty = true; };
    form.onsubmit = async event => {
      event.preventDefault();
      if (busy) return;
      const data = {p_correo:fields.correo.value,p_nombre:fields.nombre.value,p_perfil:fields.perfil.value,
        p_activo:fields.estado.value==='activo'};
      const group = form.querySelector('fieldset');
      busy = true;
      group.disabled = true;
      try {
        await request('/rest/v1/rpc/creative_asignar_perfil', 'POST', data);
        if (panel.isConnected) await openList('Perfil guardado.');
      } catch (error) {
        status.textContent = 'No se pudo guardar. '+error.message;
      } finally {
        busy = false;
        group.disabled = false;
      }
    };
    content.append(form,button('Volver al personal',()=>{
      if (panel.requestClose()) openList();
    }));
  }

  openList();
}
